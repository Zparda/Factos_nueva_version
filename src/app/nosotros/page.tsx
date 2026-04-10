"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GlowCard } from "@/components/ui/spotlight-card";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function NosotrosPage() {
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
            Sobre Factos Solutions
          </motion.h1>
          <motion.p
            className="text-blue-200 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Dos perfiles complementarios, un solo objetivo: que tu PYME crezca con tecnología real.
          </motion.p>
        </div>
      </section>

      {/* Co-fundadores */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {/* Eveling */}
            <motion.div variants={fadeUp}>
              <GlowCard glowColor="blue" customSize className="w-full p-8">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4" style={{ backgroundColor: "#0F2D52" }}>
                EG
              </div>
              <h3 className="text-xl font-bold mb-1" style={{ color: "#0F2D52" }}>
                Eveling Gonzales
              </h3>
              <p className="text-sm font-medium mb-3" style={{ color: "#F59E0B" }}>
                Co-fundadora Estratégica
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["MBA", "Docente UTP Chimbote", "Investigadora"].map((badge) => (
                  <span
                    key={badge}
                    className="text-xs px-2 py-1 rounded-full bg-white border border-gray-200 text-gray-600"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                MBA en Gestión Empresarial especializada en PYMEs. Docente e investigadora en la Universidad Tecnológica del Perú (UTP) — Chimbote. Estudia cómo las pequeñas y medianas empresas del norte del Perú operan, sus cuellos de botella reales y cómo la tecnología puede resolverlos. En Factos Solutions diseña la estrategia y asegura que cada solución tenga sentido de negocio, no solo técnico.
              </p>
              <blockquote
                className="border-l-4 pl-4 text-sm italic text-gray-500"
                style={{ borderColor: "#F59E0B" }}
              >
                "No improvisamos — trabajamos con metodología basada en investigación sobre las PYMEs del norte del Perú."
              </blockquote>
              </GlowCard>
            </motion.div>

            {/* José Antonio */}
            <motion.div variants={fadeUp}>
              <GlowCard glowColor="orange" customSize className="w-full p-8">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4" style={{ backgroundColor: "#0F2D52" }}>
                JP
              </div>
              <h3 className="text-xl font-bold mb-1" style={{ color: "#0F2D52" }}>
                José Antonio Pozo
              </h3>
              <p className="text-sm font-medium mb-3" style={{ color: "#F59E0B" }}>
                Co-fundador Técnico-Comercial
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Ex Sodimac", "WhatsApp API", "Automatización"].map((badge) => (
                  <span
                    key={badge}
                    className="text-xs px-2 py-1 rounded-full bg-white border border-gray-200 text-gray-600"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Experiencia en gestión comercial a escala en Sodimac — entiende cómo operan las empresas por dentro, desde el punto de venta hasta la operación. Especialista en implementación de WhatsApp Business API y automatización de procesos para PYMEs. Se encarga de que lo que diseña Eveling funcione en la práctica, en 2 semanas.
              </p>
              <blockquote
                className="border-l-4 pl-4 text-sm italic text-gray-500"
                style={{ borderColor: "#F59E0B" }}
              >
                "Conocer el mundo empresarial desde adentro me ayuda a implementar soluciones que realmente se usan."
              </blockquote>
              </GlowCard>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ¿Por qué los dos importan? */}
      <section className="py-16 text-white" style={{ backgroundColor: "#0F2D52" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-2xl font-bold mb-6">¿Por qué los dos importan?</h2>
            <p className="text-blue-200 leading-relaxed text-lg">
              La mayoría de agencias tech te ofrecen tecnología. Nosotros te ofrecemos tecnología que entiende tu negocio. Eveling investiga cómo funcionan las PYMEs del norte del Perú. José Antonio las implementa. El resultado: soluciones que funcionan desde el primer día.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Misión / Visión / Valores */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="rounded-2xl p-6 border border-gray-100 shadow-sm" style={{ backgroundColor: "#F5F7FA" }}>
              <div className="text-2xl mb-3">🎯</div>
              <h3 className="font-bold mb-3" style={{ color: "#0F2D52" }}>Misión</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Democratizar la automatización por WhatsApp para las PYMEs del norte del Perú — con metodología académica y ejecución técnica probada.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="rounded-2xl p-6 border border-gray-100 shadow-sm" style={{ backgroundColor: "#F5F7FA" }}>
              <div className="text-2xl mb-3">🔭</div>
              <h3 className="font-bold mb-3" style={{ color: "#0F2D52" }}>Visión</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Ser la plataforma de referencia en automatización para PYMEs del norte del Perú — reconocidos por resultados reales y por hablar el idioma del empresario local.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="rounded-2xl p-6 border border-gray-100 shadow-sm" style={{ backgroundColor: "#F5F7FA" }}>
              <div className="text-2xl mb-3">💡</div>
              <h3 className="font-bold mb-3" style={{ color: "#0F2D52" }}>Valores</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>· Metodología basada en investigación real</li>
                <li>· Ejecución técnica comprobada</li>
                <li>· Precios claros y sin sorpresas</li>
                <li>· Compromiso local con Chimbote y el norte del Perú</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Herramientas y Formación */}
      <section className="py-16" style={{ backgroundColor: "#F5F7FA" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-500">
                Tecnologías
              </h3>
              <div className="flex flex-wrap gap-2">
                {["WhatsApp Business API", "Make (Integromat)", "n8n", "Manychat", "Airtable", "Google Workspace", "Twilio", "OpenAI API"].map((tech) => (
                  <span
                    key={tech}
                    className="text-sm px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-500">
                Formación
              </h3>
              <div className="flex flex-wrap gap-2">
                {["La Tribu Visual", "WhatsApp API Certified", "Automatización con Make", "IA para Negocios", "MBA Gestión Empresarial PYME"].map((cert) => (
                  <span
                    key={cert}
                    className="text-sm px-3 py-1.5 rounded-full text-white"
                    style={{ backgroundColor: "#0F2D52" }}
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 text-white" style={{ backgroundColor: "#0F2D52" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {[
              { stat: "100%", label: "Equipo Local Chimbote" },
              { stat: "24/7", label: "Bots siempre activos" },
              { stat: "14 días", label: "De contrato a bot en producción" },
            ].map((item) => (
              <motion.div key={item.stat} variants={fadeUp}>
                <div className="text-4xl font-bold mb-2" style={{ color: "#F59E0B" }}>
                  {item.stat}
                </div>
                <div className="text-blue-200 text-sm">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-3" style={{ color: "#0F2D52" }}>
            ¿Quieres trabajar con nosotros?
          </h2>
          <p className="text-gray-500 mb-8">
            Agenda un diagnóstico gratuito de 30 minutos y te mostramos cómo automatizar tu negocio.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-90 text-white"
            style={{ backgroundColor: "#0F2D52" }}
          >
            Agenda tu Diagnóstico Gratis
          </Link>
        </div>
      </section>
    </>
  );
}
