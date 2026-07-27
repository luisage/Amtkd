import Image from "next/image";

function IcoArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform duration-200 group-hover:translate-x-1"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full h-[calc(100vh-4rem)] overflow-hidden bg-black">
      {/* Video de fondo */}
      <video
        className="absolute inset-0 w-full h-full object-cover object-right sm:object-center"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/video-hero.mp4" type="video/mp4" />
      </video>

      {/* Scrims para legibilidad del texto */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

      {/* Contenido — dos tercios izquierdos en desktop */}
      <div className="relative z-10 flex items-center h-full px-6 sm:px-10 lg:px-16">
        <div className="w-full lg:w-2/3 xl:w-3/5 flex flex-col items-start">
          <Image
            src="/logo-nombre.png"
            alt="AMTKD Escuela Central"
            width={624}
            height={490}
            priority
            className="animate-fade-slide-up w-full max-w-[21.6rem] sm:max-w-[27rem] lg:max-w-[32.4rem] h-auto drop-shadow-[0_0_36px_rgba(212,160,23,0.3)]"
            style={{ animationDelay: "0s" }}
          />

          <p
            className="animate-fade-slide-up mt-6 sm:mt-7 max-w-xl text-white/85 text-base sm:text-lg lg:text-xl font-medium leading-relaxed drop-shadow"
            style={{ animationDelay: "0.15s" }}
          >
            Nuestro objetivo es ayudarte a alcanzar la excelencia física y
            mental a través de la disciplina y el respeto
          </p>

          <a
            href="#info"
            className="animate-fade-slide-up group mt-8 sm:mt-10 inline-flex items-center gap-2 px-8 py-3.5 sm:py-4 rounded-full bg-[#D4A017] text-black font-bold uppercase tracking-wider text-sm sm:text-base shadow-lg shadow-[#D4A017]/20 transition-all duration-200 hover:bg-[#e0ad1a] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#D4A017]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-2 focus-visible:ring-offset-black cursor-pointer"
            style={{ animationDelay: "0.3s" }}
          >
            Nuestra escuela
            <IcoArrowRight />
          </a>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 motion-safe:animate-bounce">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white/60"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
