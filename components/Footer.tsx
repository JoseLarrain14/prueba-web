'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react'

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Vende', href: '#vende' },
  { name: 'Compra sin pie', href: '#compra-sin-pie' },
  { name: 'Arriendo', href: '#arriendo' },
  { name: 'Planes', href: '#planes' },
  { name: 'Inversión', href: '#inversion' },
  { name: 'Testimonios', href: '#testimonios' },
  { name: 'Contacto', href: '#contacto' },
]

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/biofixionpropiedades/', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/biofixionpropiedades/', label: 'Instagram' },
  { icon: Youtube, href: 'https://www.youtube.com/@Biofixionpropiedades', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-primary-500 blur-lg opacity-30 rounded-full"></div>
                <div className="relative bg-gradient-to-br from-primary-600 to-primary-500 text-white w-14 h-14 rounded-xl flex items-center justify-center font-bold text-2xl shadow-lg">
                  B
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Biofixion</h3>
                <p className="text-sm text-gray-400">Cuidamos tu inversión</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Combinamos tecnología, seguridad, experiencia y un trato humano para brindarte 
              la mejor asesoría inmobiliaria en Chile.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-primary-500 flex items-center justify-center transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Enlaces rápidos</h4>
            <ul className="space-y-3">
              {footerLinks.slice(0, 4).map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Servicios</h4>
            <ul className="space-y-3">
              {footerLinks.slice(4).map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-6 py-8 border-t border-white/10">
          <motion.a
            href="https://www.google.com/maps/search/?api=1&query=Avenida+Tabancura+1515,+Oficina+302,+Las+Condes"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            className="flex items-start space-x-3 text-gray-400 hover:text-primary-400 transition-colors"
          >
            <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
            <span className="text-sm">
              Avenida Tabancura 1515, Oficina 302<br />
              Las Condes, Santiago
            </span>
          </motion.a>

          <motion.a
            href="https://wa.me/+5649688357"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            className="flex items-center space-x-3 text-gray-400 hover:text-primary-400 transition-colors"
          >
            <Phone className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm">+56 49 688 357</span>
          </motion.a>

          <motion.a
            href="mailto:contacto@biofixion.cl"
            whileHover={{ scale: 1.02 }}
            className="flex items-center space-x-3 text-gray-400 hover:text-primary-400 transition-colors"
          >
            <Mail className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm">contacto@biofixion.cl</span>
          </motion.a>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Biofixion · Cuidamos tu inversión · Todos los derechos reservados</p>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/+5649688357?text=¡Hola, pueden ayudarme?"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50 animate-pulse-slow"
      >
        <Phone className="w-8 h-8 text-white" />
      </motion.a>
    </footer>
  )
}

