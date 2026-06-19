// lib/constants.ts
// Single source of truth for brand data, contact info and copy.
// Update prices, copy or contact details here — every component reads from this file.

export const BRAND = {
  name: "PAWS",
  full: "PAWS Boutique Pet",
  tagline: "Boutique Pet",
  domain: "pawsboutiquepet.com",
};

export const CONTACT = {
  instagram: {
    handle: "@pawsboutiquepet",
    url: "https://instagram.com/pawsboutiquepet",
  },
  whatsapp: {
    primary: "573225703048", // 322 570 3048
    secondary: "573145353392", // 314 535 3392
    defaultMessage: "Hola, quiero información sobre las camisetas para perros.",
  },
  location: {
    city: "Rionegro",
    region: "Antioquia, Colombia",
    coverage: "Envíos a todo el Oriente Antioqueño",
  },
};

export function buildWhatsAppLink(
  phone: string = CONTACT.whatsapp.primary,
  message: string = CONTACT.whatsapp.defaultMessage
) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

// ---------------------------------------------------------------------------
// Catalog — a single capsule collection: Camiseta Selección Colombia
// ---------------------------------------------------------------------------

export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export const SIZE_GROUPS: { sizes: Size[]; price: number; label: string }[] = [
  { sizes: ["XS", "S", "M"], price: 35000, label: "XS — M" },
  { sizes: ["L", "XL", "XXL"], price: 45000, label: "L — XXL" },
];

export const ALL_SIZES: { size: Size; price: number }[] = [
  { size: "XS", price: 35000 },
  { size: "S", price: 35000 },
  { size: "M", price: 35000 },
  { size: "L", price: 45000 },
  { size: "XL", price: 45000 },
  { size: "XXL", price: 45000 },
];

export const PRODUCT = {
  slug: "camiseta-seleccion-colombia",
  name: "Camiseta Selección Colombia",
  shortName: "Camiseta Colombia",
  description:
    "Una pieza de colección, cortada y cosida pensando en la comodidad de tu perro y en el orgullo de vestir los colores de la Tricolor. Tela transpirable, acabados reforzados y un calce que acompaña cada movimiento.",
  details: [
    "Tela premium transpirable de secado rápido",
    "Costuras reforzadas de alta durabilidad",
    "Calce anatómico, sin restringir el movimiento",
    "Fácil lavado y secado",
    "Etiqueta interior con el isotipo PAWS",
  ],
  care: "Lavado a mano o en máquina con agua fría, ciclo suave. No usar blanqueador. Secar a la sombra.",
};

// ---------------------------------------------------------------------------
// Benefits
// ---------------------------------------------------------------------------

export const BENEFITS = [
  {
    title: "Material premium",
    description: "Telas seleccionadas por su suavidad, durabilidad y transpirabilidad.",
    icon: "Sparkles",
  },
  {
    title: "Comodidad real",
    description: "Patronaje pensado en la anatomía canina, sin costuras que incomoden.",
    icon: "HeartHandshake",
  },
  {
    title: "Fácil lavado",
    description: "Cuidado simple para que luzca impecable temporada tras temporada.",
    icon: "Droplets",
  },
  {
    title: "Perfecto ajuste",
    description: "Guía de tallas precisa, desarrollada y probada con razas reales.",
    icon: "Ruler",
  },
  {
    title: "Envíos rápidos",
    description: "Despachos ágiles en Rionegro y todo el Oriente Antioqueño.",
    icon: "Truck",
  },
];

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

export const TESTIMONIALS = [
  {
    name: "Camila R.",
    pet: "Mamá de Toby",
    quote:
      "La calidad se nota desde que la abres. Toby la usó en el partido de Colombia y no se quitó la camiseta toda la tarde.",
    rating: 5,
  },
  {
    name: "Andrés M.",
    pet: "Papá de Luna",
    quote:
      "Pedí la talla equivocada y me respondieron por WhatsApp en minutos para cambiarla. Atención impecable, como la prenda.",
    rating: 5,
  },
  {
    name: "Daniela P.",
    pet: "Mamá de Simón",
    quote:
      "Se ve mucho más fina en persona. El acabado y la tela no tienen nada que envidiarle a una boutique humana.",
    rating: 5,
  },
  {
    name: "Juan Felipe O.",
    pet: "Papá de Coco",
    quote:
      "Coco es talla XL y normalmente nada le queda bien. Esta camiseta le calzó perfecto, sin apretar en las patas.",
    rating: 5,
  },
  {
    name: "Valentina S.",
    pet: "Mamá de Frida",
    quote:
      "Llegó en dos días a Rionegro, perfectamente empacada. Se siente que es una marca que cuida cada detalle.",
    rating: 5,
  },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export const FAQS = [
  {
    question: "¿Cómo elijo la talla correcta para mi perro?",
    answer:
      "Mide el contorno de pecho (la parte más ancha) y la longitud desde el cuello hasta la base de la cola. Escríbenos esas dos medidas por WhatsApp y te recomendamos la talla exacta sin compromiso.",
  },
  {
    question: "¿Hacen envíos fuera de Rionegro?",
    answer:
      "Sí. Despachamos a todo el Oriente Antioqueño (La Ceja, Marinilla, El Retiro, Guarne, El Carmen de Viboral, entre otros) y coordinamos envíos nacionales por encomienda.",
  },
  {
    question: "¿Cuánto tarda mi pedido en llegar?",
    answer:
      "En Rionegro y el Oriente Antioqueño, de 1 a 2 días hábiles. A otras ciudades del país, de 2 a 4 días hábiles según la transportadora.",
  },
  {
    question: "¿Puedo cambiar la talla si no calza bien?",
    answer:
      "Por supuesto. Tienes 5 días desde que recibes tu pedido para solicitar el cambio de talla, siempre que la prenda esté en perfecto estado y sin uso.",
  },
  {
    question: "¿Cómo se lava la camiseta sin que se dañe?",
    answer:
      "Lavado a mano o en máquina con agua fría y ciclo suave, sin blanqueador. Sécala a la sombra para conservar el color y la forma por más tiempo.",
  },
  {
    question: "¿Cómo realizo el pago?",
    answer:
      "Todo el proceso se coordina por WhatsApp: te confirmamos disponibilidad, talla y método de pago (transferencia, Nequi o contraentrega en Rionegro).",
  },
];

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export const NAV_LINKS = [
  { label: "Historia", href: "#historia" },
  { label: "Colección", href: "#coleccion" },
  { label: "Galería", href: "#galeria" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Preguntas", href: "#faq" },
];

export function formatCOP(value: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}
