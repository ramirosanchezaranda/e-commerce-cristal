'use client';
import Link from 'next/link';
import { FaEnvelope } from 'react-icons/fa';

const quickLinks = [
  { href: '/galeria', label: 'Galería' },
  { href: '/nosotros', label: 'Sobre Nosotros' },
  { href: '/servicios', label: 'Servicios' },
  { href: '/contacto', label: 'Contacto' }
];

const Footer = () => {
  return (
    <footer className="bg-white text-black py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Información de contacto */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4 font-primary">Contacto</h3>
            <div className="flex items-center space-x-2 font-secondary">
              <FaEnvelope className="text-black" />
              <span>contacto@impactocristal.com</span>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-xl font-bold mb-4 font-primary">Enlaces Rápidos</h3>
            <ul className="space-y-2 font-secondary">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-impacto-purple transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 text-center font-secondary">
          <p>&copy; {new Date().getFullYear()} Impacto Cristal. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;