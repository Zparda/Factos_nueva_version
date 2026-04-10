"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { WA_LINKS } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const products = [
  {
    emoji: "🏥",
    name: "Bot Clínica",
    price: "$500 setup + $150/mes",
    delivery: "2–3 semanas",
    target: "Consultorios, dentistas, médicos y centros de salud",
    desc: "Automatiza la agenda, reduce inasistencias y mejora la experiencia del paciente — sin que tu equipo esté pegado al teléfono.",
    includes: [
      "Configuración completa de WhatsApp Business API",
      "Agendamiento y confirmación de citas 24/7",
      "Recordatorios automáticos a pacientes (24h y 2h antes)",
      "Reducción de inasistencias y lista de espera automática",
      "Dashboard de seguimiento de citas",
      "Soporte mensual y ajustes incluidos",
    ],
    waLink: WA_LINKS.botClinica,
    badge: null,
  },
  {
    emoji: "🛍️",
    name: "Bot Tienda",
    price: "$400 setup + $120/mes",
    delivery: "2 semanas",
    target: "Retail, ferreterías, minimarkets y tiendas en general",
    desc: "Responde consultas de precio y stock al instante, captura pedidos y mantén a tus clientes informados — todo por WhatsApp.",
    includes: [
      "Configuración completa de WhatsApp Business API",
      "Catálogo de productos con precios por WhatsApp",
      "Respuestas automáticas de stock y disponibilidad",
      "Captura y seguimiento de pedidos",
      "Notificaciones de estado de pedido al cliente",
      "Dashboard de seguimiento y soporte mensual",
    ],
    waLink: WA_LINKS.botTienda,
    badge: null,
  },
  {
    emoji: "🚚",
    name: "Bot Cobranza",
    price: "$350 setup + $100/mes",
    delivery: "1–2 semanas",
    target: "Distribuidoras, servicios y negocios con cartera de clientes",
    desc: "Automatiza recordatorios de pago, reduce la mora y libera horas de trabajo manual de tu equipo de cobranza.",
    includes: [
      "Configuración completa de WhatsApp Business API",
      "Recordatorios automáticos de pago por WhatsApp",
      "Flujos de seguimiento escalonado (3, 7, 15 días)",
      "Reporte semanal de cartera y pagos recibidos",
      "Integración con tu lista de deudores (Excel / CRM)",
      "Dashboard de seguimiento y soporte mensual",
    ],
    waLink: WA_LINKS.botCobranza,
    badge: null,
  },
  {
    emoji: "✨",
    name: "Web con IA",
    price: "$79 único",
    delivery: "24 horas",
    target: "Cualquier PYME que necesite presencia profesional en internet",
    desc: "Tu web profesional lista en 24 horas, generada con IA y personalizada para tu negocio.",
    includes: [
      "Sitio web HTML profesional con diseño a medida",
      "Generado con IA en base a tu negocio y sector",
      "Secciones: inicio, servicios, sobre nosotros, contacto",
      "Integración de botón WhatsApp",
      "Entregado listo para publicar en 24 horas",
      "Incluida gratis al contratar cualquier bot",
    ],
    waLink: WA_LINKS.webIA,
    badge: "PUERTA DE ENTRADA",
  },
];

export default function ServiciosPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-20" style={{ backgroundColor: "#0F2D52" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Nuestros Productos
          </motion.h1>
          <motion.p
            className="text-blue-200 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Soluciones con precio fijo, entrega garantizada y soporte continuo — sin sorpresas
          </motion.p>
        </div>
      </section>

      {/* Products detail */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl">{product.emoji}</span>
                  {product.badge && (
                    <span
                      className="text-xs font-bold px-2 py-1 rounded-full"
                      style={{ backgroundColor: "#F59E0B", color: "#0F2D52" }}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-bold mb-1" style={{ color: "#0F2D52" }}>
                  {product.name}
                </h2>
                <p className="text-sm text-gray-500 mb-2">Para: {product.target}</p>
                <div className="flex gap-4 text-sm font-semibold mb-4">
                  <span style={{ color: "#0F2D52" }}>{product.price}</span>
                  <span className="text-gray-400">· ⏱ {product.delivery}</span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">{product.desc}</p>
                <a
                  href={product.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white text-sm transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#0F2D52" }}
                >
                  Me interesa este producto
                </a>
              </div>

              <div
                className={`rounded-2xl p-6 border border-gray-100 shadow-sm ${i % 2 === 1 ? "lg:order-1" : ""}`}
                style={{ backgroundColor: "#F5F7FA" }}
              >
                <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-500">
                  ¿Qué incluye?
                </h3>
                <ul className="space-y-3">
                  {product.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                      <Check size={16} className="shrink-0 mt-0.5" style={{ color: "#F59E0B" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20" style={{ backgroundColor: "#F5F7FA" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl font-bold text-center mb-12"
            style={{ color: "#0F2D52" }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Comparativa de Bots
          </motion.h2>

          <motion.div
            className="bg-white rounded-2xl overflow-hidden shadow-sm"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="p-4 text-left text-gray-500 font-medium">Característica</th>
                  <th className="p-4 text-center font-bold" style={{ color: "#0F2D52" }}>Bot Clínica</th>
                  <th className="p-4 text-center font-bold" style={{ color: "#0F2D52" }}>Bot Tienda</th>
                  <th className="p-4 text-center font-bold" style={{ color: "#0F2D52" }}>Bot Cobranza</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Configuración WhatsApp API", true, true, true],
                  ["Flujos automáticos personalizados", true, true, true],
                  ["Dashboard de seguimiento", true, true, true],
                  ["Soporte mensual incluido", true, true, true],
                  ["Agendamiento de citas", true, false, false],
                  ["Catálogo de productos", false, true, false],
                  ["Seguimiento de deudas", false, false, true],
                ].map(([label, c1, c2, c3]) => (
                  <tr key={label as string} className="border-t border-gray-100">
                    <td className="p-4 text-gray-700">{label as string}</td>
                    {[c1, c2, c3].map((val, i) => (
                      <td key={i} className="p-4 text-center">
                        {val ? (
                          <Check size={16} className="mx-auto" style={{ color: "#F59E0B" }} />
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-gray-100 bg-gray-50">
                  <td className="p-4 font-semibold text-gray-700">Setup desde</td>
                  <td className="p-4 text-center font-bold" style={{ color: "#0F2D52" }}>$500</td>
                  <td className="p-4 text-center font-bold" style={{ color: "#0F2D52" }}>$400</td>
                  <td className="p-4 text-center font-bold" style={{ color: "#0F2D52" }}>$350</td>
                </tr>
                <tr className="border-t border-gray-100 bg-gray-50">
                  <td className="p-4 font-semibold text-gray-700">Retainer mensual</td>
                  <td className="p-4 text-center font-bold" style={{ color: "#0F2D52" }}>$150</td>
                  <td className="p-4 text-center font-bold" style={{ color: "#0F2D52" }}>$120</td>
                  <td className="p-4 text-center font-bold" style={{ color: "#0F2D52" }}>$100</td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 text-white text-center" style={{ backgroundColor: "#0F2D52" }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-3">¿No sé cuál necesito?</h2>
          <p className="text-blue-200 mb-8">
            En 30 minutos de diagnóstico gratuito te decimos exactamente cuál se adapta a tu negocio — sin compromiso.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#F59E0B", color: "#0F2D52" }}
          >
            Agenda tu Diagnóstico Gratis
          </Link>
        </div>
      </section>
    </>
  );
}
