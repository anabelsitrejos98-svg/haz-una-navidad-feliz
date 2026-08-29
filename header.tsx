import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { CAMPAIGN } from "@/lib/campaign";
import { cn } from "@/lib/utils";
import { StarMark } from "./icons";

const LINKS = [
  { href: "#causa", label: "La causa" },
  { href: "#destino", label: "Tu ayuda" },
  { href: "#donar", label: "Cómo donar" },
  { href: "#transparencia", label: "Transparencia" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        scrolled || open
          ? "bg-pine/95 text-cream shadow-[0_8px_30px_-12px_rgb(12_26_19_/_0.6)] backdrop-blur-md"
          : "bg-pine/35 text-cream backdrop-blur-[2px]",
      )}
    >
      <a
        href="#contenido"
        className="bg-gold text-pine sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:px-3 focus:py-2"
      >
        Saltar al contenido
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
          <span className="bg-gold/15 text-gold grid size-9 place-items-center rounded-full">
            <StarMark size={16} />
          </span>
          <span className="font-display truncate text-[15px] font-semibold tracking-tight sm:text-base">
            {CAMPAIGN.name}
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:bg-cream/8 rounded-full px-3.5 py-2 text-sm font-medium text-cream/80 transition-colors duration-200 hover:text-cream"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#ayudar"
            className="bg-berry hover:bg-berry-deep ml-2 inline-flex h-10 items-center rounded-full px-5 text-sm font-semibold text-white transition-colors duration-200 active:scale-[0.96]"
          >
            Quiero ayudar
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#ayudar"
            className="bg-berry hover:bg-berry-deep inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold text-white transition-colors duration-200"
          >
            Ayudar
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-cream"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="menu-movil"
          className="bg-pine text-cream border-gold/15 border-t lg:hidden"
        >
          <nav className="flex flex-col px-4 py-4" aria-label="Móvil">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="min-h-12 border-cream/8 flex items-center border-b px-2 text-base font-medium"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#ayudar"
              className="bg-berry mt-4 inline-flex min-h-12 items-center justify-center rounded-full text-base font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Quiero ayudar
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
