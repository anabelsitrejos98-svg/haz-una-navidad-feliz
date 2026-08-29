import { ChevronDown } from "lucide-react";
import { CAMPAIGN, whatsappUrl } from "@/lib/campaign";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { ChristmasLights, Sparkles } from "./decor";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      <img
        src="/fotos/ninos-navidad.jpg"
        alt=""
        className="absolute inset-0 size-full object-cover object-[center_42%]"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(12_26_19_/_0.35)_0%,rgb(12_26_19_/_0.25)_32%,rgb(12_26_19_/_0.72)_68%,rgb(12_26_19_/_0.94)_100%)]"
        aria-hidden="true"
      />
      <Sparkles />
      <div className="pointer-events-none absolute inset-x-0 top-24 z-10 hidden sm:block">
        <ChristmasLights count={20} />
      </div>

      <div className="hero-enter relative z-10 mx-auto w-full max-w-4xl px-5 pb-24 pt-36 text-center sm:pb-28 sm:pt-40">
        <p className="text-gold-soft mb-5 text-[11px] font-semibold tracking-[0.28em] uppercase sm:text-xs">
          Iniciativa solidaria · Un pueblo de Panamá
        </p>
        <h1 className="font-display text-cream text-[2.6rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl md:text-7xl">
          Haz una Navidad Feliz
        </h1>
        <p className="font-display text-gold-soft mx-auto mt-5 max-w-xl text-xl italic sm:text-2xl">
          {CAMPAIGN.tagline}
        </p>
        <p className="text-cream/80 mx-auto mt-6 max-w-lg text-sm leading-relaxed sm:text-base">
          Una campaña de personas de la comunidad que quieren llevar luces,
          regalos y sonrisas a los niños de nuestro pueblo.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappUrl(
              "Hola, quiero ayudar con la campaña Haz una Navidad Feliz. ¿Me puedes indicar cómo realizar la donación?",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-berry hover:bg-berry-deep inline-flex h-12 w-full max-w-xs items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgb(156_45_45_/_0.8)] transition-colors duration-200 active:scale-[0.96] sm:w-auto"
          >
            <WhatsAppIcon size={18} />
            Escribir por WhatsApp
          </a>
          <a
            href={CAMPAIGN.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full max-w-xs items-center justify-center gap-2.5 rounded-full border border-cream/25 bg-cream/10 px-6 text-[15px] font-semibold text-cream backdrop-blur-sm transition-colors duration-200 hover:bg-cream/16 active:scale-[0.96] sm:w-auto"
          >
            <InstagramIcon size={18} />
            Instagram
          </a>
        </div>
      </div>

      <a
        href="#causa"
        className="text-cream/70 hover:text-cream absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs tracking-wide sm:bottom-6 sm:flex"
      >
        <span>Conoce la causa</span>
        <ChevronDown className="size-5 animate-bounce" />
      </a>
    </section>
  );
}
