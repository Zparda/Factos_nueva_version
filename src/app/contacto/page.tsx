"use client";

import { motion } from "framer-motion";
import { WA_LINKS } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function ContactoPage() {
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
            Contáctanos
          </motion.h1>
          <motion.p
            className="text-blue-200 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Agenda tu diagnóstico gratuito de 30 minutos — sin compromiso
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.h2
                variants={fadeUp}
                className="text-2xl font-bold mb-2"
                style={{ color: "#0F2D52" }}
              >
                Déjanos tus datos
              </motion.h2>
              <motion.p variants={fadeUp} className="text-gray-500 text-sm mb-6">
                Te contactamos en menos de 24 horas.
              </motion.p>

              <motion.form
                variants={stagger}
                onSubmit={(e) => e.preventDefault()}
                className="space-y-4"
              >
                <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
                      style={{ "--tw-ring-color": "#0F2D52" } as React.CSSProperties}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
                    <input
                      type="text"
                      placeholder="Nombre de tu negocio"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                  <input
                    type="tel"
                    placeholder="+51 999 999 999"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
                  />
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sector</label>
                  <select className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 bg-white text-gray-700">
                    <option value="">Selecciona tu sector</option>
                    <option value="clinica">Clínica / Consultorio</option>
                    <option value="tienda">Tienda / Retail</option>
                    <option value="distribuidora">Distribuidora / Cobranza</option>
                    <option value="otro">Otro</option>
                  </select>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">¿Qué necesitas automatizar?</label>
                  <textarea
                    rows={4}
                    placeholder="Cuéntanos sobre tu negocio y qué proceso quieres automatizar..."
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 resize-none"
                  />
                </motion.div>

                <motion.button
                  variants={fadeUp}
                  type="submit"
                  className="w-full py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-90 text-white"
                  style={{ backgroundColor: "#0F2D52" }}
                >
                  Solicitar diagnóstico gratuito
                </motion.button>
              </motion.form>
            </motion.div>

            {/* WhatsApp direct */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="space-y-4"
            >
              <motion.h2
                variants={fadeUp}
                className="text-2xl font-bold mb-2"
                style={{ color: "#0F2D52" }}
              >
                O escríbenos directo por WhatsApp
              </motion.h2>
              <motion.p variants={fadeUp} className="text-gray-500 text-sm mb-6">
                Selecciona tu sector y te enviamos el mensaje listo.
              </motion.p>

              {[
                {
                  emoji: "🏥",
                  label: "Soy clínica / consultorio",
                  desc: "Quiero automatizar citas y recordatorios",
                  href: WA_LINKS.clinica,
                },
                {
                  emoji: "🛍️",
                  label: "Tengo una tienda",
                  desc: "Quiero automatizar atención y pedidos",
                  href: WA_LINKS.tienda,
                },
                {
                  emoji: "🚚",
                  label: "Necesito cobrar mejor",
                  desc: "Quiero automatizar mi cobranza",
                  href: WA_LINKS.cobranza,
                },
                {
                  emoji: "✨",
                  label: "Quiero una Web con IA",
                  desc: "Web profesional lista en 24 horas",
                  href: WA_LINKS.webIA,
                },
              ].map((btn) => (
                <motion.a
                  key={btn.label}
                  variants={fadeUp}
                  href={btn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                  style={{ backgroundColor: "#F5F7FA" }}
                >
                  <span className="text-3xl">{btn.emoji}</span>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#0F2D52" }}>
                      {btn.label}
                    </div>
                    <div className="text-xs text-gray-500">{btn.desc}</div>
                  </div>
                  <svg
                    className="ml-auto text-green-500"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width="24"
                    height="24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
