export const CAMPAIGN = {
  name: "Haz una Navidad Feliz",
  tagline: "Una pequeña ayuda puede convertirse en una gran sonrisa.",
  instagramHandle: "@_yilenis_tejos",
  instagramUrl: "https://www.instagram.com/_yilenis_tejos/",
  whatsappDisplay: "+507 6898-0331",
  whatsappNumber: "50768980331",
} as const;

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${CAMPAIGN.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const AMOUNTS = [
  { value: 1, label: "$1" },
  { value: 5, label: "$5" },
  { value: 10, label: "$10" },
  { value: 20, label: "$20" },
] as const;

export function amountMessage(amount: number | "otro") {
  if (amount === "otro") {
    return "Hola, quiero ayudar con un aporte para la campaña Haz una Navidad Feliz. ¿Me puedes indicar cómo realizar la donación?";
  }
  return `Hola, quiero ayudar con $${amount} para la campaña Haz una Navidad Feliz. ¿Me puedes indicar cómo realizar la donación?`;
}

export const PHOTOS = [
  {
    src: "/fotos/ninos-navidad.jpg",
    alt: "Niños y niñas de la comunidad con gorros de Navidad, luces y regalos, durante la celebración del año pasado.",
    caption: "La celebración del año pasado, hecha posible con pequeñas donaciones.",
    orientation: "landscape" as const,
  },
  {
    src: "/fotos/regalos-preparados.jpg",
    alt: "Regalos envueltos y paquetes de dulces preparados sobre una mesa para la Navidad de los niños.",
    caption: "Regalos y detalles preparados con el aporte de muchas personas.",
    orientation: "portrait" as const,
  },
] as const;
