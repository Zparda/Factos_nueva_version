import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0F2D52" }} className="text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4 inline-block bg-white rounded-lg px-3 py-2">
              <Image
                src="/logo.png"
                alt="Factos Solutions"
                width={140}
                height={42}
                className="h-9 w-auto"
              />
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              Especialistas en automatización por WhatsApp para PYMEs del norte del Perú — atención, ventas y cobranza en piloto automático.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-blue-200">
              Navegación
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Inicio", href: "/" },
                { label: "Productos", href: "/servicios" },
                { label: "Por Industria", href: "/soluciones" },
                { label: "Nosotros", href: "/nosotros" },
                { label: "Contacto", href: "/contacto" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-blue-200 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-blue-200">
              Productos
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Bot para Clínicas", href: "/servicios" },
                { label: "Bot para Tiendas", href: "/servicios" },
                { label: "Bot de Cobranza", href: "/servicios" },
                { label: "Web Profesional con IA", href: "/servicios" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-blue-200 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-blue-200">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-blue-200 text-sm">
                <MapPin size={16} className="shrink-0 mt-0.5" />
                Chimbote, Ancash, Perú
              </li>
              <li className="flex items-center gap-2 text-blue-200 text-sm">
                <Phone size={16} className="shrink-0" />
                +51 999 999 999
              </li>
              <li className="flex items-center gap-2 text-blue-200 text-sm">
                <Mail size={16} className="shrink-0" />
                hola@factossolutions.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-10 pt-6 text-center text-blue-300 text-sm">
          © {new Date().getFullYear()} Factos Solutions. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
