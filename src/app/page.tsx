"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PRODUCTS, WA_LINKS } from "@/lib/constants";
import { FloatingPathsBg } from "@/components/ui/background-paths";
import { GradientBackground } from "@/components/ui/gradient-background";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Home() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-20 lg:py-28"
        style={{ backgroundColor: "#0F2D52" }}
      >
        <div className="absolute inset-0 opacity-20">
          <FloatingPathsBg />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="max-w-3xl"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.span
              variants={fadeUp}
              className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{ backgroundColor: "#F59E0B", color: "#0F2D52" }}
            >
              Especialistas en WhatsApp para PYMEs — Norte del Perú
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
            >
              Tu negocio siempre activo en WhatsApp,{" "}
              <span style={{ color: "#F59E0B" }}>
                sin que tú estés pegado al celular
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-blue-200 text-lg mb-8 leading-relaxed"
            >
              Automatizamos la atención, ventas y cobranza de tu PYME por
              WhatsApp — listo en 2 semanas, sin conocimientos técnicos.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-6">
              <a
                href="#productos"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-colors"
                style={{ backgroundColor: "#F59E0B", color: "#0F2D52" }}
              >
                Ver mis opciones
              </a>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-[#0F2D52] transition-colors"
              >
                Diagnóstico Gratuito
              </Link>
            </motion.div>

            <motion.p variants={fadeUp} className="text-blue-300 text-sm">
              Sin contratos largos · Soporte local en Chimbote · Resultados en 14 días
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── TRUST BAR ─────────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
            {[
              { icon: "⚡", text: "Listo en 14 días" },
              { icon: "📍", text: "Soporte local Chimbote" },
              { icon: "✅", text: "Sin contratos anuales" },
              { icon: "💬", text: "WhatsApp Business API" },
              { icon: "🎓", text: "Fundado por MBA investigadora + especialista en automatización" },
            ].map((badge) => (
              <div key={badge.text} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <span>{badge.icon}</span>
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTOS ─────────────────────────────────────────── */}
      <section id="productos" className="py-20" style={{ backgroundColor: "#F5F7FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-3xl font-bold mb-3" style={{ color: "#0F2D52" }}>
              Nuestros Productos
            </h2>
            <p className="text-gray-500">Precios fijos y visibles — sin sorpresas</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {PRODUCTS.map((product) => (
              <motion.div
                key={product.name}
                variants={fadeUp}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col"
              >
                {product.badge && (
                  <span
                    className="text-xs font-bold px-2 py-1 rounded-full mb-3 self-start"
                    style={{ backgroundColor: "#F59E0B", color: "#0F2D52" }}
                  >
                    {product.badge}
                  </span>
                )}
                <div className="text-3xl mb-2">{product.emoji}</div>
                <h3 className="font-bold text-lg mb-1" style={{ color: "#0F2D52" }}>
                  {product.name}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{product.target}</p>

                <ul className="space-y-2 mb-6 flex-1">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check size={16} className="shrink-0 mt-0.5" style={{ color: "#F59E0B" }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="border-t border-gray-100 pt-4 mb-4">
                  <div className="font-bold text-2xl" style={{ color: "#0F2D52" }}>
                    {product.setup}
                  </div>
                  {product.monthly && (
                    <div className="text-sm text-gray-500">+ {product.monthly}</div>
                  )}
                  <div className="text-xs text-gray-400 mt-1">⏱ {product.delivery}</div>
                </div>

                <a
                  href={product.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center py-2.5 px-4 rounded-lg text-sm font-semibold text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: "#0F2D52" }}
                >
                  Me interesa
                </a>
              </motion.div>
            ))}
          </motion.div>

          <p className="text-center text-sm text-gray-500 mt-6">
            🎁 Promoción de lanzamiento: <strong>Web incluida sin costo</strong> al contratar cualquier bot
          </p>
        </div>
      </section>

      {/* ── CÓMO FUNCIONA ──────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl font-bold text-center mb-12"
            style={{ color: "#0F2D52" }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Cómo Funciona
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {[
              {
                step: "01",
                title: "Diagnóstico gratuito",
                desc: "30 minutos para entender tu negocio y recomendarte la mejor solución.",
              },
              {
                step: "02",
                title: "Configuramos tu bot",
                desc: "Diseñamos los flujos y configuramos WhatsApp API en 2 semanas.",
              },
              {
                step: "03",
                title: "Lanzamiento",
                desc: "Capacitamos a tu equipo y activamos tu bot. Ves resultados desde el día 1.",
              },
              {
                step: "04",
                title: "Soporte continuo",
                desc: "Te acompañamos cada mes con ajustes y mejoras incluidas.",
              },
            ].map((item) => (
              <motion.div key={item.step} variants={fadeUp} className="text-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg text-white mx-auto mb-4"
                  style={{ backgroundColor: "#F59E0B" }}
                >
                  {item.step}
                </div>
                <h3 className="font-bold mb-2" style={{ color: "#0F2D52" }}>
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TABLA COMPARATIVA ─────────────────────────────────── */}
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
            WhatsApp API vs WhatsApp Normal
          </motion.h2>

          <motion.div
            className="rounded-2xl overflow-hidden shadow-sm"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            {/* Header */}
            <div className="grid grid-cols-3">
              <div className="bg-gray-100 p-4 text-center font-bold text-sm text-gray-700">WhatsApp Normal ❌</div>
              <div className="bg-gray-200 p-4 text-center font-bold text-sm text-gray-700">WhatsApp Business ❌</div>
              <div className="p-4 text-center font-bold text-sm text-white" style={{ backgroundColor: "#0F2D52" }}>WhatsApp API ✅</div>
            </div>
            {[
              ["Solo 1 persona a la vez", "Perfil empresa + catálogo", "Automatización 24/7 real"],
              ["Sin automatización", "Respuestas rápidas manuales", "Varios agentes simultáneos"],
              ["Riesgo de bloqueo al enviar masivos", "Aún limitado en automatización", "Sin riesgo de bloqueo"],
              ["No escala con el negocio", "Sin multiagente", "Escalable con tu negocio"],
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-3">
                <div className="bg-white p-4 text-sm text-gray-600 text-center border-t border-gray-100">{row[0]}</div>
                <div className="bg-gray-50 p-4 text-sm text-gray-600 text-center border-t border-gray-100">{row[1]}</div>
                <div className="p-4 text-sm text-blue-100 text-center border-t" style={{ backgroundColor: "#0F2D52", borderColor: "#1a3d6b" }}>{row[2]}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── RESULTADOS POR INDUSTRIA ──────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl font-bold text-center mb-12"
            style={{ color: "#0F2D52" }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Resultados por Industria
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {[
              {
                emoji: "🏥",
                title: "Clínicas",
                metrics: ["-40% cancelaciones", "+20% retención de pacientes", "Agenda llena sin trabajo manual"],
              },
              {
                emoji: "🛍️",
                title: "Tiendas",
                metrics: ["3x cotizaciones respondidas", "Atención 24/7 sin personal extra", "Menos consultas sin respuesta"],
              },
              {
                emoji: "🚚",
                title: "Distribuidoras",
                metrics: ["-30% mora", "Ahorro de 8h/semana en gestión manual", "Seguimiento automático de deudas"],
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="rounded-2xl p-6 border border-gray-100 shadow-sm"
                style={{ backgroundColor: "#F5F7FA" }}
              >
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="font-bold text-lg mb-4" style={{ color: "#0F2D52" }}>
                  {item.title}
                </h3>
                <ul className="space-y-2">
                  {item.metrics.map((m) => (
                    <li key={m} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check size={16} className="shrink-0 mt-0.5" style={{ color: "#F59E0B" }} />
                      {m}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link
              href="/soluciones"
              className="inline-flex items-center gap-2 font-semibold transition-colors hover:opacity-80"
              style={{ color: "#0F2D52" }}
            >
              Ver soluciones por industria →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "#F5F7FA" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl font-bold text-center mb-10"
            style={{ color: "#0F2D52" }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Preguntas Frecuentes
          </motion.h2>

          <Accordion multiple={false} className="space-y-3">
            {[
              {
                q: "¿Cuánto tiempo toma implementar un bot?",
                a: "Bot Cobranza: 1–2 semanas. Bot Tienda: 2 semanas. Bot Clínica: 2–3 semanas. Web con IA: 24 horas.",
              },
              {
                q: "¿Necesito conocimientos técnicos?",
                a: "No. Nosotros nos encargamos de toda la configuración. Tú solo usas WhatsApp como siempre — la automatización trabaja sola detrás.",
              },
              {
                q: "¿Qué diferencia tiene WhatsApp API del WhatsApp Business que ya uso?",
                a: "WhatsApp Business normal tiene respuestas rápidas manuales pero no puede automatizarse de verdad. La API permite bots reales, múltiples agentes, y no tiene riesgo de bloqueo al enviar mensajes automatizados.",
              },
              {
                q: "¿Cuánto cuesta realmente?",
                a: "Los precios son fijos y visibles: Bot Clínica $500 setup + $150/mes, Bot Tienda $400 + $120/mes, Bot Cobranza $350 + $100/mes, Web con IA $79 único. Sin sorpresas.",
              },
              {
                q: "¿Hay contrato largo?",
                a: "No. El retainer es mensual, sin contrato de permanencia. Si en algún mes no necesitas el soporte, puedes pausar.",
              },
              {
                q: "¿Qué pasa con la Web con IA si luego quiero un bot?",
                a: "Si contratas cualquier bot, la web se incluye sin costo adicional. Es nuestra promoción de lanzamiento.",
              },
            ].map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-white rounded-xl border border-gray-100 px-5"
              >
                <AccordionTrigger className="text-left font-semibold text-sm py-4" style={{ color: "#0F2D52" }}>
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 text-sm pb-4 leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── CTA FINAL ─────────────────────────────────────────── */}
      <GradientBackground
        gradients={[
          "linear-gradient(135deg, #0F2D52 0%, #0a4a7a 100%)",
          "linear-gradient(135deg, #0a3d6b 0%, #133a5e 60%, #1a5276 100%)",
          "linear-gradient(135deg, #0F2D52 0%, #0d3b6e 50%, #0a2a4a 100%)",
          "linear-gradient(135deg, #0a2a4a 0%, #0F2D52 100%)",
        ]}
        animationDuration={10}
        overlay
        overlayOpacity={0.1}
        className="text-white"
      >
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-4">
              ¿Listo para poner tu negocio en piloto automático?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-blue-200 mb-10">
              Elige tu sector y empezamos con un diagnóstico gratuito de 30 minutos
            </motion.p>

            <motion.div
              variants={stagger}
              className="flex flex-col sm:flex-row justify-center gap-4 mb-10"
            >
              {[
                { label: "Soy clínica / consultorio", href: WA_LINKS.clinica },
                { label: "Tengo una tienda", href: WA_LINKS.tienda },
                { label: "Necesito cobrar mejor", href: WA_LINKS.cobranza },
              ].map((btn) => (
                <motion.a
                  key={btn.label}
                  variants={fadeUp}
                  href={btn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#F59E0B", color: "#0F2D52" }}
                >
                  {btn.label}
                </motion.a>
              ))}
            </motion.div>

            <motion.form
              variants={fadeUp}
              onSubmit={(e) => e.preventDefault()}
              className="bg-white/10 rounded-2xl p-6 max-w-lg mx-auto text-left"
            >
              <h3 className="font-bold mb-4 text-white text-center">O déjanos tus datos</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full px-4 py-2.5 rounded-lg bg-white/20 text-white placeholder-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                  type="text"
                  placeholder="Tu empresa"
                  className="w-full px-4 py-2.5 rounded-lg bg-white/20 text-white placeholder-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
              <input
                type="tel"
                placeholder="Tu WhatsApp"
                className="w-full px-4 py-2.5 rounded-lg bg-white/20 text-white placeholder-blue-200 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#F59E0B", color: "#0F2D52" }}
              >
                Solicitar diagnóstico gratuito
              </button>
            </motion.form>
          </motion.div>
        </div>
      </section>
      </GradientBackground>
    </>
  );
}
