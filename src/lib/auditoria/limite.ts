import "server-only";

/**
 * Límite de envíos por IP, guardado en la memoria del servidor.
 *
 * Limitaciones:
 * - Cada servidor lleva su propia cuenta y se pierde al reiniciar. Con varios
 *   servidores (o funciones serverless) el límite real es más alto.
 * - La IP llega en una cabecera que solo es fiable si la escribe el proxy del
 *   alojamiento. Si la web se expone sin proxy, se puede falsificar.
 *
 * Para compartir la cuenta entre servidores, cambia solo `permitirEnvio` por una
 * consulta a Redis o similar.
 */
const VENTANA_MS = 10 * 60 * 1000;
const MAXIMO = 5;
const MAXIMO_IPS = 5000;

const envios = new Map<string, number[]>();

export function permitirEnvio(ip: string, ahora = Date.now()): boolean {
  const recientes = (envios.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);
  if (recientes.length >= MAXIMO) {
    envios.set(ip, recientes);
    return false;
  }
  // Se vuelve a insertar para que las IP más antiguas queden al principio.
  envios.delete(ip);
  envios.set(ip, [...recientes, ahora]);
  if (envios.size > MAXIMO_IPS) {
    const masAntigua = envios.keys().next().value;
    if (masAntigua !== undefined) envios.delete(masAntigua);
  }
  return true;
}

export function ipDe(cabeceras: Headers): string {
  // El último valor de la lista lo añade el proxy más cercano; los anteriores los puede inventar el visitante.
  const cadena = cabeceras.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  return cabeceras.get("x-real-ip")?.trim() || cadena || "desconocida";
}
