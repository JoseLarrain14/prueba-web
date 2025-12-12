'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Shield, Zap, ArrowRight } from 'lucide-react'

export default function InvestmentSection() {
  return (
    <section id="inversion" className="section-padding relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-primary-900">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-tech-grid opacity-10"></div>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl opacity-20"
        />
      </div>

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
                <TrendingUp className="w-4 h-4 text-primary-400" />
                <span className="text-sm font-medium text-primary-300">
                  Inversión Inteligente
                </span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                La verdad es que{' '}
                <span className="text-gradient-accent">una propiedad no te hará millonario</span>
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Tal vez{' '}
                <span className="text-gradient">100 sí lo harán</span>
              </h3>
            </div>

            <p className="text-xl text-gray-300 leading-relaxed">
              Cuidamos tu inversión desde el primer paso. Te acompañamos con asesoría 
              experta y proyectos con bono pie para que empieces tu patrimonio sin dejar tu estilo de vida.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {[
                { icon: Shield, text: 'Inversión segura con respaldo legal' },
                { icon: Zap, text: 'Proceso rápido y sin complicaciones' },
                { icon: TrendingUp, text: 'Rentabilidad garantizada' },
              ].map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4 text-white"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-lg">{feature.text}</span>
                  </motion.div>
                )
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.a
                href="#contacto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-accent inline-flex items-center justify-center space-x-2 group"
              >
                <span>Quiero mi asesoría gratuita</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              
              <motion.a
                href="#compra-sin-pie"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl font-semibold border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all duration-300"
              >
                Compra sin pie
              </motion.a>
            </div>
          </motion.div>

          {/* Right Content - Stats Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 space-y-6 border border-primary-500/20 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6">
                Calculadora de Inversión
              </h3>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Propiedades', value: '1', unit: '', color: 'primary' },
                  { label: 'Años', value: '5', unit: '', color: 'accent' },
                  { label: 'ROI Promedio', value: '8', unit: '%', color: 'primary' },
                  { label: 'Ganancia', value: '$2.5M', unit: '', color: 'accent' },
                ].map((stat, index) => {
                  const isAccent = stat.color === 'accent'
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className={`rounded-xl p-4 border-2 ${
                        isAccent
                          ? 'bg-accent-500/10 border-accent-500/30'
                          : 'bg-primary-500/10 border-primary-500/30'
                      } backdrop-blur-sm`}
                    >
                      <div className={`text-3xl font-bold mb-1 ${
                        isAccent ? 'text-accent-400' : 'text-primary-400'
                      }`}>
                        {stat.value}
                        <span className={`${
                          isAccent ? 'text-accent-300' : 'text-primary-300'
                        }`}>{stat.unit}</span>
                      </div>
                      <div className="text-sm text-gray-300">{stat.label}</div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Chart Visualization */}
              <div className="mt-6 p-6 bg-gray-900/50 backdrop-blur-lg rounded-xl border border-primary-500/20">
                <div className="flex items-end space-x-2 h-32">
                  {[20, 35, 45, 60, 80, 100].map((height, index) => (
                    <motion.div
                      key={index}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className={`flex-1 rounded-t-lg ${
                        index % 2 === 0
                          ? 'bg-gradient-to-t from-primary-500 to-primary-400'
                          : 'bg-gradient-to-t from-accent-500 to-accent-400'
                      } shadow-lg`}
                    />
                  ))}
                </div>
                <div className="mt-4 text-center text-sm text-gray-300">
                  Proyección de crecimiento patrimonial
                </div>
              </div>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300"
              >
                Solicitar simulación personalizada
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

