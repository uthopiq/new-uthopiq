/** Fondo de toda la web: luz en dos esquinas, planos biselados, hilos y grano. */
export function Fondo() {
  return (
    <>
      <div aria-hidden="true" className="fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden bg-fondo">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_0%_0%,#12171b_0%,transparent_70%),radial-gradient(65%_55%_at_100%_100%,#12171b_0%,transparent_70%)]" />
        <svg
          viewBox="0 0 600 504"
          className="absolute top-0 left-0 h-auto w-[clamp(15rem,40vw,42rem)]"
          fill="none"
        >
          <path d="M0 0H420L0 352Z" fill="url(#plano-a)" />
          <path d="M0 0H255L0 214Z" fill="url(#plano-b)" />
          <path d="M0 352L420 0" stroke="url(#arista-a)" />
          <path d="M0 214L255 0" stroke="url(#arista-b)" />
          <path d="M0 504L600 0" stroke="url(#arista-a)" opacity=".28" />
        </svg>
        <svg
          viewBox="0 0 600 504"
          className="absolute right-0 bottom-0 h-auto w-[clamp(16rem,46vw,48rem)]"
          fill="none"
        >
          <path d="M600 504H130L600 110Z" fill="url(#plano-c)" />
          <path d="M600 504H330L600 278Z" fill="url(#plano-d)" />
          <path d="M130 504L600 110" stroke="url(#arista-c)" />
          <path d="M330 504L600 278" stroke="url(#arista-d)" />
          <path d="M0 504L600 0" stroke="url(#arista-c)" opacity=".25" />
        </svg>
        <span className="absolute top-[64%] left-[-20%] h-px w-[90vmax] origin-left rotate-[-40deg] bg-[linear-gradient(90deg,transparent,#a7aeb9_45%,transparent)] opacity-20" />
        <span className="absolute top-[118%] left-[38%] h-px w-[90vmax] origin-left rotate-[-40deg] bg-[linear-gradient(90deg,transparent,#d0d4dd_55%,transparent)] opacity-20" />
        <div className="absolute inset-0 bg-[url(/grano.png)] opacity-[0.03]" />
      </div>
      <DefinicionesSvg />
    </>
  );
}

/** Degradados compartidos por todas las ilustraciones en línea. */
function DefinicionesSvg() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="plano-a" x1="0" y1="0" x2="230" y2="190" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0b0e12" stopOpacity=".2" />
          <stop offset="1" stopColor="#1d232a" stopOpacity=".75" />
        </linearGradient>
        <linearGradient id="plano-b" x1="0" y1="0" x2="140" y2="118" gradientUnits="userSpaceOnUse">
          <stop stopColor="#12171b" />
          <stop offset="1" stopColor="#2b323b" />
        </linearGradient>
        <linearGradient id="plano-c" x1="600" y1="504" x2="365" y2="307" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0b0e12" stopOpacity=".2" />
          <stop offset="1" stopColor="#1b2128" stopOpacity=".8" />
        </linearGradient>
        <linearGradient id="plano-d" x1="600" y1="504" x2="465" y2="391" gradientUnits="userSpaceOnUse">
          <stop stopColor="#12171b" />
          <stop offset="1" stopColor="#2c333c" />
        </linearGradient>
        <linearGradient id="arista-a" x1="0" y1="352" x2="420" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity=".05" />
          <stop offset=".62" stopColor="#fff" stopOpacity=".75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="arista-b" x1="0" y1="214" x2="255" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity=".6" />
          <stop offset=".7" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="arista-c" x1="130" y1="504" x2="600" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity="0" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity=".06" />
        </linearGradient>
        <linearGradient id="arista-d" x1="330" y1="504" x2="600" y2="278" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#fff" stopOpacity=".65" />
        </linearGradient>
        <linearGradient id="plata" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset=".45" stopColor="#b9bfca" />
          <stop offset=".7" stopColor="#e6e9ee" />
          <stop offset="1" stopColor="#8a919e" />
        </linearGradient>
        <linearGradient id="hoja-metal" x1="0" y1="496" x2="1200" y2="2" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5d6571" />
          <stop offset=".3" stopColor="#c5cad4" />
          <stop offset=".52" stopColor="#ffffff" />
          <stop offset=".7" stopColor="#9aa1ad" />
          <stop offset="1" stopColor="#f2f4f7" />
        </linearGradient>
        <linearGradient id="grafito" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#1b2027" />
          <stop offset="1" stopColor="#0a0d11" />
        </linearGradient>
      </defs>
    </svg>
  );
}
