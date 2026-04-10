"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { WA_LINKS } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const industries = [
  {
    emoji: "🏥",
    title: "Clínicas y Consultorios",
    subtitle: "Médicos, dentistas, psicólogos, centros de salud",
    problems: [
      "Confirmación manual de citas por teléfono o WhatsApp",
      "Inasistencias sin aviso que dejan huecos en la agenda",
      "Saturación del equipo administrativo con recordatorios",
    ],
    solutions: [
      "Agendamiento automático de citas 24/7 por WhatsApp",
      "Confirmaciones y recordatorios automáticos (24h y 2h antes)",
      "Lista de espera automática cuando hay cancelaciones",
      "Seguimiento post-consulta para fidelizar pacientes",
    ],
    results: ["-40% cancelaciones", "+20% retención de pacientes", "Agenda llena sin trabajo manual"],
    product: "Bot Clínica | $500 setup + $150/mes",
    waLink: WA_LINKS.clinica,
  },
  {
    emoji: "🛍️",
    title: "Retail y Comercio",
    subtitle: "Ferreterías, minimarkets, tiendas de ropa, distribuidoras minoristas",
    problems: [
      "Consultas de precio y disponibilidad sin respuesta rápida",
      "Pérdida de ventas por atención lenta en WhatsApp",
      "Seguimiento desordenado de pedidos y clientes",
    ],
    solutions: [
      "Catálogo de productos con precios disponible 24/7",
      "Respuestas instantáneas de stock y disponibilidad",
      "Captura automática de pedidos con confirmación",
      "Notificaciones de estado del pedido al cliente",
    ],
    results: ["3x cotizaciones respondidas", "Atención 24/7 sin personal extra", "Menos ventas perdidas"],
    product: "Bot Tienda | $400 setup + $120/mes",
    waLink: WA_LINKS.tienda,
  },
  {
    emoji: "🚚",
    title: "Distribuidoras y Servicios",
    subtitle: "Distribuidoras, servicios por suscripción, negocios con cartera",
    problems: [
      "Cobranza manual que consume horas del equipo",
      "Alta mora por falta de recordatorios sistemáticos",
      "Seguimiento desordenado de clientes con deuda",
    ],
    solutions: [
      "Recordatorios automáticos de pago por WhatsApp",
      "Seguimiento escalonado (3, 7, 15 días de mora)",
      "Reporte semanal de cartera y pagos recibidos",
      "Integración con tu lista de clientes (Excel / CRM)",
    ],
    results: ["-30% mora", "Ahorro de 8h/semana en gestión manual", "Cobranza en piloto automático"],
    product: "Bot Cobranza | $350 setup + $100/mes",
    waLink: WA_LINKS.cobranza,
  },
];

export default function SolucionesPage() {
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
            Soluciones por Industria
          </motion.h1>
          <motion.p
            className="text-blue-200 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Automatización específica para los problemas reales de tu sector
          </motion.p>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl">{ind.emoji}</span>
                <div>
                  <h2 className="text-2xl font-bold" style={{ color: "#0F2D52" }}>
                    {ind.title}
                  </h2>
                  <p className="text-sm text-gray-500">{ind.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                {/* Problems */}
                <div className="rounded-2xl p-6 border border-red-100 bg-red-50">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-red-500 mb-4">
                    El problema actual
                  </h3>
                  <ul className="space-y-3">
                    {ind.problems.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-gray-700">
                        <X size={16} className="shrink-0 mt-0.5 text-red-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solutions */}
                <div className="rounded-2xl p-6 border border-green-100 bg-green-50">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-green-600 mb-4">
                    Con nuestro bot
                  </h3>
                  <ul className="space-y-3">
                    {ind.solutions.map((s) => (
                      <li key={s} className="flex items-start gap-3 text-sm text-gray-700">
                        <Check size={16} className="shrink-0 mt-0.5" style={{ color: "#F59E0B" }} />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Results + CTA */}
              <div
                className="mt-6 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                style={{ backgroundColor: "#F5F7FA" }}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    Resultados
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {ind.results.map((r) => (
                      <span
                        key={r}
                        className="text-sm font-semibold px-3 py-1 rounded-full text-white"
                        style={{ backgroundColor: "#0F2D52" }}
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-3">{ind.product}</p>
                </div>
                <a
                  href={ind.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-5 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#F59E0B", color: "#0F2D52" }}
                >
                  Diagnóstico gratuito
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 text-white text-center" style={{ backgroundColor: "#0F2D52" }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-3">¿Tu sector no está aquí?</h2>
          <p className="text-blue-200 mb-8">
            Trabajamos con todo tipo de PYME. Cuéntanos cómo opera tu negocio y te mostramos cómo podemos automatizarlo.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#F59E0B", color: "#0F2D52" }}
          >
            Cuéntanos sobre tu negocio
          </Link>
        </div>
      </section>
    </>
  );
}
