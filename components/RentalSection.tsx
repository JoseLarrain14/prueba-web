'use client'

import { motion } from 'framer-motion'
import { Clock, Shield, Headphones, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: Clock,
    title: 'Menos de 30 días',
    description: 'Arrendamos tu propiedad en tiempo récord',
  },
  {
    icon: Shield,
    title: 'Arriendo seguro',
    description: 'Protección legal y financiera completa',
  },
  {
    icon: Headphones,
    title: 'Atención 24/7',
    description: 'Respuesta directa con tu administradora',
  },
  {
    icon: TrendingUp,
    title: 'Sin vacancia',
    description: 'Mantén tu propiedad siempre rentable',
  },
]

export default function RentalSection() {
  return (
    <section id="arriendo" className="section-padding bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-tech-grid opacity-30"></div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-dark mb-6"
              >
                <Shield className="w-4 h-4 text-primary-600" />
                <span className="text-sm font-medium text-primary-700">
                  Arriendo Profesional
                </span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Si eres propietario,{' '}
                <span className="text-gradient">arrendamos y administramos</span>{' '}
                tu propiedad
              </h2>
            </div>

            <p className="text-xl text-gray-600 leading-relaxed">
              Arrienda tu propiedad en menos de 30 días. Arriendo seguro y atención directa 
              con tu administradora 24/7, sin sorpresas.
            </p>

            <div className="p-6 glass-dark rounded-2xl border-l-4 border-primary-500">
              <p className="text-lg font-semibold text-gray-800">
                <strong className="text-primary-700">En Biofixion</strong> combinamos tecnología, 
                seguridad, experiencia y un trato humano para que nunca tengas vacancia.
              </p>
            </div>

            <motion.a
              href="#planes"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary inline-block"
            >
              Ver planes de arriendo
            </motion.a>
          </motion.div>

          {/* Right Content - Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card-tech text-center group"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-xl group-hover:shadow-primary-500/40"
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass rounded-2xl p-8"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: '1000+', label: 'Arriendos exitosos' },
              { value: '98%', label: 'Clientes satisfechos' },
              { value: '< 30', label: 'Días promedio' },
              { value: '24/7', label: 'Soporte activo' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

