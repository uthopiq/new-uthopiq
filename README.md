# Web de Uthopiq

Hecha con Next.js. Necesita [Node.js](https://nodejs.org) 20.9 o superior.

## Abrirla en tu ordenador

```bash
npm install        # solo la primera vez
npm run dev        # para trabajar: http://localhost:3000
```

Para verla como la verán tus clientes: `npm run build` y luego `npm start`.

## Email del formulario

1. Copia `.env.example` con el nombre `.env.local`.
2. Rellena los datos SMTP. Ese archivo no se sube nunca a internet ni a GitHub.
3. Para y vuelve a arrancar la web.

Si el email falla, el visitante llega igual al calendario de Cal.com.

## Dónde se cambia cada cosa

| Qué | Dónde |
| --- | --- |
| Teléfono, email, redes, calendario y **datos legales** | `src/config/sitio.ts` |
| Textos de inicio y preguntas frecuentes | `src/content/inicio.ts` |
| Servicios, y su problema y solución en inicio | `src/content/servicios.ts` |
| Proyectos (el primero de cada servicio sale en inicio) | `src/content/proyectos.ts` |
| Auditoría gratis | `src/content/auditoria.ts` |
| Sobre nosotros | `src/content/nosotros.ts` |
| Artículos del blog (un archivo por artículo) | `src/content/blog/` |
| Direcciones antiguas que llevan a las nuevas | `src/config/redirecciones.ts` |

## Imágenes y vídeos

Copia los archivos con estos nombres y vuelve a compilar. No hay que tocar código.

| Qué | Archivo | Medidas |
| --- | --- | --- |
| Logo de texto | `public/uthopiq_texto.png` (fondo transparente) | 1155 × 190 |
| Emblema (también genera los iconos) | `public/uthopiq_logo.png` (fondo transparente) | 435 × 190 |
| Vídeo de portada | `public/videos/portada.mp4` y `portada.webp` | 1080 × 1920 |
| Capturas de un proyecto | `public/proyectos/{proyecto}/1.webp`, `2.webp`… | 1600 × 1000 |
| Foto del equipo | `public/equipo.webp` | 1600 × 900 |
| Vídeos verticales | `public/videos/{nombre}.mp4` y `{nombre}.webp` | 1080 × 1920 |

Los vídeos verticales necesitan además su título en `src/content/videos.ts`.

## Escribir un artículo

Copia un archivo de `src/content/blog/`, cámbiale el nombre (será su dirección) y edita
los datos de arriba y el texto. La portada se dibuja sola; para usar una foto, añade
`foto: "/blog/mi-foto.webp"` a los datos y deja la imagen en `public/blog/`.

## Publicar en Hostinger

1. Rellena los datos legales en `src/config/sitio.ts` y revisa los textos legales.
2. En hPanel, abre la web y conecta este repositorio de GitHub, rama `main`.
3. Ajustes: Next.js, Node.js 24, npm, comando `build`, salida `.next` y carpeta raíz del repositorio.
4. En **Variables de entorno**, copia las de `.env.example` con tus datos y vuelve a desplegar.
   `build` usa Webpack (`next build --webpack`) porque Hostinger bloquea las conexiones locales que Turbopack necesita. `workerThreads` no lo evita: Next.js lo desactiva desde Node.js 24.13.1.

Desde entonces, cada subida a `main` actualiza la web publicada.

## Comprobaciones

`npm run tipos`, `npm run lint`, `npm run limpieza` (código sin usar) y `npm audit`.
`npm run estudio` solo hace falta si se cambian las luces de la hoja 3D o la versión de Three.js.
