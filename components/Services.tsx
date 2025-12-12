'use client'

import { motion } from 'framer-motion'
import { Handshake, Megaphone, Scale, ArrowRight } from 'lucide-react'

const services = [
  {
    number: '01',
    icon: Handshake,
    title: 'Especialistas en cierres',
    highlight: 'Cierres seguros, eficientes y con acompañamiento total.',
    description:
      'Un verdadero experto en bienes raíces te acompaña de principio a fin, protegiendo tus intereses y guiando cada paso del proceso. Negociamos estratégicamente para lograr el mejor precio y concretar cierres rápidos, seguros y sin estrés.',
    color: 'primary',
  },
  {
    number: '02',
    icon: Megaphone,
    title: 'Marketing digital',
    highlight: 'Estrategia digital inteligente que maximiza tu venta.',
    description:
      'Implementamos campañas digitales avanzadas con inteligencia artificial y segmentación precisa para atraer compradores reales y calificados. Potenciamos tu propiedad con staging, fotografía profesional y contenido estratégico que destaca su verdadero valor y acelera su comercialización.',
    color: 'accent',
  },
  {
    number: '03',
    icon: Scale,
    title: 'Asesoría legal',
    highlight: 'Protección jurídica completa.',
    description:
      'Contamos con un equipo especializado en procesos legales inmobiliarios que vela por la seguridad jurídica de cada operación. Revisamos, gestionamos y acompañamos todo el proceso de compraventa para que tomes decisiones con total tranquilidad y confianza. Te informamos en tiempo real cada paso de la compraventa.',
    color: 'primary',
  },
]

export default function Services() {
  return (
    <section id="vende" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Hacemos de tu venta{' '}
            <span className="text-gradient">una realidad</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Te llevamos de la mano en cada paso del proceso, sin estrés y seguro.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon
            const isAccent = service.color === 'accent'
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <div className="relative card-tech overflow-hidden">
                  {/* Background Gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${
                      isAccent
                        ? 'from-accent-50 to-transparent'
                        : 'from-primary-50 to-transparent'
                    } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  <div className="relative grid md:grid-cols-12 gap-8 items-center">
                    {/* Number */}
                    <div className="md:col-span-2">
                      <div
                        className={`text-6xl font-bold ${
                          isAccent ? 'text-accent-200' : 'text-primary-200'
                        } group-hover:scale-110 transition-transform duration-300`}
                      >
                        {service.number}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="md:col-span-2 flex justify-center">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${
                          isAccent
                            ? 'from-accent-500 to-accent-600'
                            : 'from-primary-500 to-primary-600'
                        } flex items-center justify-center shadow-lg ${
                          isAccent ? 'shadow-accent-500/30' : 'shadow-primary-500/30'
                        }`}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="md:col-span-7 space-y-3">
                      <h3 className="text-2xl font-bold text-gray-900">
                        {service.title}
                      </h3>
                      <p className="font-semibold text-gray-800">
                        {service.highlight}
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Arrow */}
                    <div className="md:col-span-1 flex justify-center">
                      <motion.div
                        whileHover={{ x: 5 }}
                        className={`${
                          isAccent ? 'text-accent-500' : 'text-primary-500'
                        }`}
                      >
                        <ArrowRight className="w-6 h-6" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

