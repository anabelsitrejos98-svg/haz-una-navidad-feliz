import { useEffect } from "react";
import { X } from "lucide-react";

type LightboxProps = {
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
};

export function Lightbox({ src, alt, caption, onClose }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-pine-deep/92 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Fotografía ampliada"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
        aria-label="Cerrar"
      >
        <X size={20} />
      </button>
      <figure
        className="max-h-[90svh] max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={src}
          alt={alt}
          className="photo-frame max-h-[78svh] w-auto max-w-full rounded-lg object-contain"
        />
        {caption ? (
          <figcaption className="text-cream/80 mt-3 text-center text-sm">
            {caption}
          </figcaption>
        ) : null}
      </figure>
    </div>
  );
}
