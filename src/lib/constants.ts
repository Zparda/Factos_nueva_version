export const WA_NUMBER = "51999999999";

export function waLink(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_LINKS = {
  general: waLink(
    "Hola Factos Solutions, me interesa automatizar mi negocio con WhatsApp. ¿Pueden hacerme un diagnóstico gratuito?"
  ),
  clinica: waLink(
    "Hola, tengo una clínica o consultorio y quiero un diagnóstico gratuito para automatizar con WhatsApp."
  ),
  tienda: waLink(
    "Hola, tengo una tienda o negocio retail y quiero un diagnóstico gratuito para automatizar con WhatsApp."
  ),
  cobranza: waLink(
    "Hola, tengo clientes con deudas y quiero automatizar mis cobranzas por WhatsApp. ¿Pueden ayudarme?"
  ),
  botClinica: waLink(
    "Hola, me interesa el Bot Clínica para automatizar citas y recordatorios por WhatsApp. ¿Pueden darme más información?"
  ),
  botTienda: waLink(
    "Hola, me interesa el Bot Tienda para automatizar mi atención y pedidos por WhatsApp. ¿Pueden darme más información?"
  ),
  botCobranza: waLink(
    "Hola, me interesa el Bot Cobranza para automatizar mis recordatorios de pago por WhatsApp. ¿Pueden darme más información?"
  ),
  webIA: waLink(
    "Hola, me interesa la Web con IA. ¿Pueden darme más información sobre cómo funciona?"
  ),
  agenda: waLink(
    "Hola Factos Solutions, quiero agendar un diagnóstico gratuito de 30 minutos. ¿Cuándo tienen disponibilidad?"
  ),
};

export const PRODUCTS = [
  {
    emoji: "🏥",
    name: "Bot Clínica",
    target: "Consultorios, dentistas, médicos y centros de salud",
    features: [
      "Agendamiento de citas 24/7 por WhatsApp",
      "Recordatorios automáticos a pacientes",
      "Confirmación y reducción de inasistencias",
    ],
    setup: "$500",
    monthly: "$150/mes",
    delivery: "2–3 semanas",
    waLink: WA_LINKS.botClinica,
    badge: null,
  },
  {
    emoji: "🛍️",
    name: "Bot Tienda",
    target: "Retail, ferreterías, minimarkets y tiendas en general",
    features: [
      "Catálogo y precios por WhatsApp",
      "Respuestas instantáneas de stock",
      "Captura y seguimiento de pedidos",
    ],
    setup: "$400",
    monthly: "$120/mes",
    delivery: "2 semanas",
    waLink: WA_LINKS.botTienda,
    badge: null,
  },
  {
    emoji: "🚚",
    name: "Bot Cobranza",
    target: "Distribuidoras, servicios y negocios con cartera de clientes",
    features: [
      "Recordatorios de pago automáticos",
      "Seguimiento de deudas por WhatsApp",
      "Reporte semanal de cartera",
    ],
    setup: "$350",
    monthly: "$100/mes",
    delivery: "1–2 semanas",
    waLink: WA_LINKS.botCobranza,
    badge: null,
  },
  {
    emoji: "✨",
    name: "Web con IA",
    target: "Cualquier PYME que necesite presencia profesional en internet",
    features: [
      "Web profesional lista en 24 horas",
      "Generada con IA a medida",
      "Incluida gratis al contratar cualquier bot",
    ],
    setup: "$79",
    monthly: null,
    delivery: "24 horas",
    waLink: WA_LINKS.webIA,
    badge: "PUERTA DE ENTRADA",
  },
];

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/servicios" },
  { label: "Por Industria", href: "/soluciones" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Agenda", href: "/agenda" },
  { label: "Contacto", href: "/contacto" },
];
