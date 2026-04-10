"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FullscreenCalendar, CalendarEvent } from "@/components/ui/fullscreen-calendar";
import { WA_LINKS, waLink } from "@/lib/constants";
import { addDays, setHours, setMinutes } from "date-fns";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Horarios disponibles de lunes a viernes
const AVAILABLE_SLOTS = [
  "09:00 am", "10:00 am", "11:00 am",
  "03:00 pm", "04:00 pm", "05:00 pm",
];

// Eventos de ejemplo (disponibilidad)
function buildAvailableEvents(): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  const today = new Date();
  // Generar disponibilidad para los próximos 30 días (L-V)
  for (let i = 1; i <= 30; i++) {
    const day = addDays(today, i);
    const dow = day.getDay(); // 0 = dom, 6 = sab
    if (dow === 0 || dow === 6) continue;
    events.push({
      id: `available-${i}`,
      date: day,
      title: "Disponible",
      color: "green",
    });
  }
  return events;
}

const AVAILABLE_EVENTS = buildAvailableEvents();

export default function AgendaPage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [meetingType, setMeetingType] = useState<"meet" | "visita">("meet");

  function buildWhatsAppMessage() {
    if (!selectedDate || !selectedSlot) return WA_LINKS.general;
    const dateStr = selectedDate.toLocaleDateString("es-PE", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const typeStr = meetingType === "meet" ? "reunión de Google Meet" : "visita presencial";
    return waLink(
      `Hola Factos Solutions, quiero agendar una ${typeStr} el ${dateStr} a las ${selectedSlot}. ¿Está disponible ese horario?`
    );
  }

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
            Agenda tu Diagnóstico Gratuito
          </motion.h1>
          <motion.p
            className="text-blue-200 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Elige el día y horario que mejor te convenga. Te contactamos por WhatsApp para confirmar.
          </motion.p>
        </div>
      </section>

      {/* Tipo de reunión */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">
              ¿Cómo prefieres reunirte?
            </h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setMeetingType("meet")}
                className="flex items-center gap-2 px-5 py-3 rounded-xl border-2 text-sm font-semibold transition-all"
                style={
                  meetingType === "meet"
                    ? { borderColor: "#0F2D52", backgroundColor: "#0F2D52", color: "white" }
                    : { borderColor: "#e5e7eb", color: "#374151" }
                }
              >
                🎥 Google Meet (remota)
              </button>
              <button
                onClick={() => setMeetingType("visita")}
                className="flex items-center gap-2 px-5 py-3 rounded-xl border-2 text-sm font-semibold transition-all"
                style={
                  meetingType === "visita"
                    ? { borderColor: "#0F2D52", backgroundColor: "#0F2D52", color: "white" }
                    : { borderColor: "#e5e7eb", color: "#374151" }
                }
              >
                🏢 Visita presencial (Chimbote)
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Calendario */}
      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-6">
              Selecciona el día
            </h2>
            <div className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden" style={{ minHeight: 480 }}>
              <FullscreenCalendar
                events={AVAILABLE_EVENTS}
                onDayClick={(date) => {
                  const dow = date.getDay();
                  if (dow === 0 || dow === 6) return; // no weekends
                  if (date < new Date()) return; // no past dates
                  setSelectedDate(date);
                  setSelectedSlot(null);
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Horario */}
      {selectedDate && (
        <section className="py-10" style={{ backgroundColor: "#F5F7FA" }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">
                Elige el horario —{" "}
                {selectedDate.toLocaleDateString("es-PE", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </h2>
              <div className="flex flex-wrap gap-3 mb-8">
                {AVAILABLE_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className="px-5 py-3 rounded-xl border-2 text-sm font-semibold transition-all"
                    style={
                      selectedSlot === slot
                        ? { borderColor: "#F59E0B", backgroundColor: "#F59E0B", color: "white" }
                        : { borderColor: "#e5e7eb", color: "#374151", backgroundColor: "white" }
                    }
                  >
                    {slot}
                  </button>
                ))}
              </div>

              {selectedSlot && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-2xl border border-gray-200 bg-white"
                >
                  <h3 className="font-bold text-lg mb-2" style={{ color: "#0F2D52" }}>
                    Resumen de tu cita
                  </h3>
                  <ul className="text-sm text-gray-600 space-y-1 mb-6">
                    <li>
                      📅{" "}
                      {selectedDate.toLocaleDateString("es-PE", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </li>
                    <li>🕐 {selectedSlot}</li>
                    <li>
                      {meetingType === "meet"
                        ? "🎥 Google Meet (te enviamos el link)"
                        : "🏢 Visita presencial en Chimbote"}
                    </li>
                    <li>⏱ Duración: 30 minutos</li>
                    <li>💰 Gratis, sin compromiso</li>
                  </ul>
                  <a
                    href={buildWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "#25D366" }}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Confirmar por WhatsApp
                  </a>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Info adicional */}
      <section className="py-16 text-white" style={{ backgroundColor: "#0F2D52" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: "⏱", title: "30 minutos", desc: "Diagnóstico enfocado, sin perder tu tiempo" },
              { icon: "💰", title: "100% gratis", desc: "Sin costo, sin compromisos ocultos" },
              { icon: "📋", title: "Plan de acción", desc: "Te llevas un plan concreto para tu negocio" },
            ].map((item) => (
              <div key={item.title}>
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="font-bold text-lg mb-1" style={{ color: "#F59E0B" }}>
                  {item.title}
                </div>
                <div className="text-blue-200 text-sm">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
