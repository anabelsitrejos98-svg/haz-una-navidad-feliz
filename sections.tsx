import { useState } from "react";
import {
  Gift,
  Heart,
  Lightbulb,
  Candy,
  Sparkles as SparklesIcon,
  ShieldCheck,
  Camera,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AMOUNTS,
  CAMPAIGN,
  PHOTOS,
  amountMessage,
  whatsappUrl,
} from "@/lib/campaign";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { OrnamentDivider, SectionEyebrow } from "./decor";
import { Lightbox } from "./lightbox";

export function MessageSection() {
  return (
    <section id="causa" className="paper-grain relative bg-cream px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <SectionEyebrow>La causa</SectionEyebrow>
        <h2 className="font-display text-ink text-3xl font-semibold tracking-tight sm:text-4xl">
          Esta Navidad queremos regalar algo más que juguetes
        </h2>
        <OrnamentDivider />
        <div className="text-muted mt-6 space-y-5 text-left text-[17px] leading-relaxed sm:text-lg">
          <p>
            Queremos regalar sonrisas, ilusión y momentos que los niños puedan
            recordar con cariño.
          </p>
          <p>
            Con esta iniciativa buscamos reunir la ayuda necesaria para
            preparar una Navidad especial para muchos niños de nuestro pueblo,
            llevando luces, regalos y un momento lleno de alegría para ellos.
          </p>
          <p>
            No importa cuánto puedas aportar. Puede ser $1, $5, $10 o la
            cantidad que nazca de tu corazón. Lo importante es ser parte de
            esta causa.
          </p>
        </div>
        <p className="font-display text-pine mt-10 text-xl italic sm:text-2xl">
          Una pequeña ayuda puede convertirse en una gran sonrisa.
        </p>
      </div>
    </section>
  );
}

export function GallerySection() {
  const [active, setActive] = useState<(typeof PHOTOS)[number] | null>(null);

  return (
    <section id="recuerdos" className="bg-pine px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionEyebrow>El año pasado</SectionEyebrow>
        <h2 className="font-display text-cream mx-auto max-w-2xl text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          Lo que pudimos hacer con pequeñas donaciones
        </h2>
        <p className="text-cream/70 mx-auto mt-4 max-w-xl text-center text-base leading-relaxed">
          Estas fotografías son 100% reales. Muestran la Navidad que preparamos
          el año pasado para los niños de nuestra comunidad.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PHOTOS.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActive(photo)}
              className="group relative overflow-hidden rounded-[28px] text-left shadow-photo focus-visible:outline-offset-4"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className={cn(
                  "photo-frame aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                  i === 0 ? "object-[center_38%]" : "object-[center_20%]",
                )}
                loading="lazy"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-pine-deep/90 to-transparent p-5 pt-16">
                <span className="text-cream/95 block text-sm leading-snug">
                  {photo.caption}
                </span>
                <span className="text-gold-soft mt-1 inline-flex items-center gap-1 text-xs">
                  Ver más grande
                  <ArrowUpRight size={12} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      {active ? (
        <Lightbox
          src={active.src}
          alt={active.alt}
          caption={active.caption}
          onClose={() => setActive(null)}
        />
      ) : null}
    </section>
  );
}

const DESTINOS = [
  {
    icon: Lightbulb,
    title: "Luces y decoración navideña",
    text: "Para vestir el espacio y crear un ambiente de fiesta que los niños recuerden.",
  },
  {
    icon: Gift,
    title: "Regalos para los niños",
    text: "Un detalle para cada niño, pensado con cariño y según lo que se pueda reunir.",
  },
  {
    icon: Candy,
    title: "Dulces y pequeños detalles",
    text: "Golosinas y sorpresas que hacen que la tarde se sienta realmente especial.",
  },
  {
    icon: SparklesIcon,
    title: "Materiales para la actividad",
    text: "Todo lo necesario para organizar el momento: desde la preparación hasta el día de la celebración.",
  },
  {
    icon: Heart,
    title: "Otros gastos de la celebración",
    text: "Costos directamente relacionados con hacer posible esta Navidad para los niños.",
  },
];

export function DestinoSection() {
  return (
    <section id="destino" className="bg-ivory px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionEyebrow>Transparencia del destino</SectionEyebrow>
        <h2 className="font-display text-ink mx-auto max-w-2xl text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          ¿A dónde va tu ayuda?
        </h2>
        <p className="text-muted mx-auto mt-4 max-w-xl text-center text-base leading-relaxed">
          Tu aporte ayudará a cubrir lo necesario para esta Navidad. Nada se
          destina a otra causa.
        </p>

        <ul className="mt-12 flex flex-wrap justify-center gap-4">
          {DESTINOS.map((item) => (
            <li
              key={item.title}
              className="w-full rounded-2xl bg-cream p-6 shadow-soft sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
            >
              <span className="bg-pine/8 text-pine mb-4 grid size-11 place-items-center rounded-xl">
                <item.icon size={20} strokeWidth={1.75} />
              </span>
              <h3 className="font-display text-ink text-lg font-semibold">
                {item.title}
              </h3>
              <p className="text-muted mt-2 text-sm leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ul>

        <p className="border-gold/30 text-pine mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed bg-paper/60 px-5 py-4 text-center text-sm leading-relaxed">
          Cada aporte será utilizado con el propósito de hacer posible esta
          actividad navideña y llevar alegría a los niños.
        </p>
      </div>
    </section>
  );
}

export function AyudarSection() {
  return (
    <section id="ayudar" className="bg-cream px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <SectionEyebrow>Tú también puedes ayudar</SectionEyebrow>
        <h2 className="font-display text-ink text-3xl font-semibold tracking-tight sm:text-4xl">
          Cualquier cantidad nace del corazón
        </h2>
        <p className="text-muted mx-auto mt-4 max-w-xl text-base leading-relaxed">
          Estos montos son solo ejemplos. No hay un mínimo. Elige el que se
          sienta bien, o escribe con otro monto. Al tocar uno se abre WhatsApp
          para hablar con la persona encargada — no se procesa ningún pago en
          esta página.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {AMOUNTS.map((amount) => (
            <a
              key={amount.value}
              href={whatsappUrl(amountMessage(amount.value))}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-ivory px-3 py-6 shadow-soft transition-[box-shadow,transform] duration-200 hover:shadow-lift active:scale-[0.96]"
            >
              <span className="font-display text-pine block text-3xl font-semibold tracking-tight">
                {amount.label}
              </span>
              <span className="text-muted mt-1 block text-xs">ejemplo</span>
            </a>
          ))}
          <a
            href={whatsappUrl(amountMessage("otro"))}
            target="_blank"
            rel="noopener noreferrer"
            className="group col-span-2 rounded-2xl bg-pine px-3 py-5 text-cream shadow-soft transition-[box-shadow,transform] duration-200 hover:shadow-lift active:scale-[0.96] sm:col-span-4"
          >
            <span className="font-display block text-xl font-semibold tracking-tight">
              Otro monto
            </span>
            <span className="text-gold-soft mt-1 block text-xs">
              el que nazca de tu corazón
            </span>
          </a>
        </div>

        <div className="mt-12 rounded-[28px] bg-pine px-6 py-10 text-cream sm:px-10">
          <p className="font-display text-2xl font-semibold">
            ¿Quieres ayudar con esta causa?
          </p>
          <p className="text-cream/75 mx-auto mt-3 max-w-lg text-sm leading-relaxed sm:text-base">
            Para obtener información sobre cómo realizar tu donación, puedes
            comunicarte directamente con la persona encargada de hacer posible
            esta Navidad.
          </p>
          <ContactButtons className="mt-7" />
        </div>
      </div>
    </section>
  );
}

export function DonarSection() {
  return (
    <section id="donar" className="bg-ivory px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <SectionEyebrow>Paso a paso</SectionEyebrow>
        <h2 className="font-display text-ink text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          ¿Cómo puedo donar?
        </h2>
        <p className="text-muted mt-5 text-center text-[17px] leading-relaxed">
          Actualmente, para realizar una donación o conocer la información sobre
          cómo aportar, puedes escribirnos directamente por Instagram o
          WhatsApp. De esta manera podremos brindarte la información necesaria y
          resolver cualquier pregunta antes de realizar tu aporte.
        </p>

        <ol className="mt-10 space-y-4">
          {[
            "Escríbenos por WhatsApp o Instagram. Cuéntanos que quieres ayudar.",
            "La persona encargada te indicará cómo realizar el aporte y resolverá tus preguntas.",
            "Cuando estés lista o listo, haces tu donación de forma directa — con la información que te den, no desde esta página.",
          ].map((step, i) => (
            <li
              key={step}
              className="flex gap-4 rounded-2xl bg-cream p-5 shadow-soft"
            >
              <span className="font-display text-berry bg-paper grid size-10 shrink-0 place-items-center rounded-full text-lg font-semibold">
                {i + 1}
              </span>
              <p className="text-ink/90 pt-1.5 text-[15px] leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <ContactCard
            kind="whatsapp"
            label="WhatsApp"
            value={CAMPAIGN.whatsappDisplay}
            href={whatsappUrl(
              "Hola, quiero información para donar a Haz una Navidad Feliz.",
            )}
          />
          <ContactCard
            kind="instagram"
            label="Instagram"
            value={CAMPAIGN.instagramHandle}
            href={CAMPAIGN.instagramUrl}
          />
        </div>

        <p className="text-muted mt-8 text-center text-sm leading-relaxed">
          El número de Yappy o la información necesaria para realizar la
          donación será proporcionada directamente por la persona encargada de
          organizar la actividad.
        </p>
      </div>
    </section>
  );
}

export function CadaAporteSection() {
  return (
    <section
      id="cada-aporte"
      className="relative overflow-hidden bg-pine px-5 py-24 text-center sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgb(201 162 74 / 0.18), transparent 55%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl">
        <SectionEyebrow>Cada aporte cuenta</SectionEyebrow>
        <h2 className="font-display text-cream text-3xl font-semibold tracking-tight sm:text-5xl">
          No necesitas tener mucho para ayudar.
        </h2>
        <p className="text-cream/75 mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
          A veces pensamos que nuestra ayuda es demasiado pequeña para hacer una
          diferencia. Pero cuando muchas personas aportan un poquito, ese
          poquito puede convertirse en regalos, luces, alegría y sonrisas para
          muchos niños.
        </p>
        <blockquote className="font-display text-gold-soft mx-auto mt-12 max-w-xl text-2xl leading-snug italic sm:text-3xl">
          “Quizás para ti sea $1. Para un niño puede convertirse en una
          sonrisa.”
        </blockquote>
      </div>
    </section>
  );
}

export function ActividadSection() {
  return (
    <section id="actividad" className="bg-cream px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <SectionEyebrow>La actividad</SectionEyebrow>
        <h2 className="font-display text-ink text-3xl font-semibold tracking-tight sm:text-4xl">
          Así queremos vivir esta Navidad
        </h2>
        <p className="text-muted mt-5 text-[17px] leading-relaxed">
          Aquí iremos compartiendo actualizaciones sobre el proyecto y, cuando
          sea apropiado, fotografías de la preparación y de la actividad.
          Siempre respetando la privacidad y la seguridad de los niños.
        </p>

        <div className="mt-10 rounded-[28px] border border-dashed border-mist bg-ivory px-6 py-12">
          <span className="bg-pine/8 text-pine mx-auto mb-4 grid size-14 place-items-center rounded-2xl">
            <Camera size={26} strokeWidth={1.6} />
          </span>
          <p className="font-display text-ink text-xl font-semibold">
            Próximamente: fotos y novedades de este año
          </p>
          <p className="text-muted mx-auto mt-3 max-w-md text-sm leading-relaxed">
            Cuando avancemos con las compras, la decoración y el día de la
            celebración, publicaremos aquí lo que se pueda compartir con
            respeto y cuidado.
          </p>
        </div>
      </div>
    </section>
  );
}

export function TransparenciaSection() {
  return (
    <section id="transparencia" className="bg-ivory px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <SectionEyebrow>Confianza</SectionEyebrow>
        <h2 className="font-display text-ink text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          Queremos hacerlo con transparencia
        </h2>
        <div className="mt-8 rounded-[28px] bg-cream p-7 shadow-soft sm:p-10">
          <span className="bg-pine/8 text-pine mb-5 grid size-12 place-items-center rounded-xl">
            <ShieldCheck size={22} strokeWidth={1.75} />
          </span>
          <p className="text-muted text-[17px] leading-relaxed">
            Esta campaña nace del deseo de ayudar y compartir un poco de
            alegría durante la Navidad. No es una fundación ni una empresa: es
            una iniciativa solidaria organizada por personas que quieren ayudar
            a los niños de su comunidad.
          </p>
          <p className="text-muted mt-4 text-[17px] leading-relaxed">
            Queremos que las personas que decidan colaborar sepan para qué se
            solicita su ayuda y puedan comunicarse directamente con la persona
            encargada si tienen alguna pregunta.
          </p>
          <p className="text-muted mt-4 text-[17px] leading-relaxed">
            Posteriormente se podrán publicar actualizaciones sobre el avance
            de la campaña, las compras realizadas y la preparación de la
            actividad.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-pine-deep text-cream px-5 pt-16 pb-40 sm:pb-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-display text-2xl font-semibold sm:text-3xl">
          Gracias por considerar ser parte de esta Navidad.
        </p>
        <p className="text-gold-soft font-display mt-4 text-lg italic">
          Una pequeña ayuda puede hacer una gran diferencia.
        </p>
        <ContactButtons className="mt-8" />
        <p className="text-cream/45 mt-12 text-xs leading-relaxed">
          Iniciativa solidaria independiente. {CAMPAIGN.name}. Un pueblo de
          Panamá.
        </p>
      </div>
    </footer>
  );
}

export function MobileDock() {
  return (
    <div className="border-cream/10 bg-pine/95 fixed inset-x-0 bottom-0 z-40 border-t p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={whatsappUrl(
            "Hola, quiero ayudar con la campaña Haz una Navidad Feliz.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-berry inline-flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold text-white"
        >
          <WhatsAppIcon size={16} />
          WhatsApp
        </a>
        <a
          href={CAMPAIGN.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-cream/20 bg-cream/10 text-sm font-semibold text-cream"
        >
          <InstagramIcon size={16} />
          Instagram
        </a>
      </div>
    </div>
  );
}

function ContactButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <a
        href={whatsappUrl(
          "Hola, quiero ayudar con la campaña Haz una Navidad Feliz. ¿Me puedes indicar cómo realizar la donación?",
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-berry hover:bg-berry-deep inline-flex h-12 w-full max-w-xs items-center justify-center gap-2.5 rounded-full px-6 text-sm font-semibold text-white transition-colors duration-200 active:scale-[0.96] sm:w-auto"
      >
        <WhatsAppIcon size={18} />
        WhatsApp {CAMPAIGN.whatsappDisplay}
      </a>
      <a
        href={CAMPAIGN.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 w-full max-w-xs items-center justify-center gap-2.5 rounded-full border border-cream/25 bg-cream/10 px-6 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-cream/16 active:scale-[0.96] sm:w-auto"
      >
        <InstagramIcon size={18} />
        {CAMPAIGN.instagramHandle}
      </a>
    </div>
  );
}

function ContactCard({
  kind,
  label,
  value,
  href,
}: {
  kind: "whatsapp" | "instagram";
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 rounded-2xl bg-cream p-5 shadow-soft transition-[box-shadow] duration-200 hover:shadow-lift"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-pine text-cream">
        {kind === "whatsapp" ? (
          <WhatsAppIcon size={20} />
        ) : (
          <InstagramIcon size={20} />
        )}
      </span>
      <span className="min-w-0 text-left">
        <span className="text-muted block text-xs font-semibold tracking-wide uppercase">
          {label}
        </span>
        <span className="text-ink block truncate font-semibold">{value}</span>
      </span>
      <ArrowUpRight className="text-muted ml-auto size-4 shrink-0" />
    </a>
  );
}
