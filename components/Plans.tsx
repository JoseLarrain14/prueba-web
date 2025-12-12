'use client'

import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'

const plans = [
  {
    name: 'Plan Colocación',
    price: '50%',
    period: '+ IVA del primer mes de arriendo (pago único)',
    features: [
      'Publicaciones máxima exposición',
      'Diagnóstico y estudio de mercado',
      'Fotografías y videos profesionales',
      'Selección y evaluación rigurosa de arrendatarios',
      'Visitas guiadas',
      'Asesoría y contrato digital',
      'Asesoría legal completa',
      'Informe de entrega',
      'Gestión de adecuación de la propiedad',
    ],
    popular: false,
    color: 'primary',
  },
  {
    name: 'Plan Cuídame',
    price: '7%',
    period: '+ IVA del valor mensual de arriendo',
    features: [
      'Todos los servicios del Plan Colocación',
      'Gestión de cobranza y pago mensual',
      'Reporte mensual detallado',
      'Atención a requerimientos del arrendatario',
      'Supervisión administrativa y asesoría legal',
      'Gestión de mantenciones equipos eléctricos cada 6 meses',
      'Informe de inspección cada 6 meses',
      'Actualización anual del contrato',
    ],
    popular: true,
    color: 'accent',
  },
  {
    name: 'Plan Plus Seguro',
    price: '8,7%',
    period: '+ IVA del valor mensual de arriendo',
    features: [
      'Todos los servicios del Plan Cuídame',
      'Seguro de pago de arriendo por 6 meses',
      'Apoyo legal especializado en desalojo',
      'Envío a Dicom y cobro judicial',
      'Atención preferente y personalizada',
      'Reporte mensual detallado premium',
      'Representación ante conflictos legales',
      'Coordinación y seguimiento de reparaciones',
    ],
    popular: false,
    color: 'primary',
  },
]

export default function Plans() {
  return (
    <section id="planes" className="section-padding bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-tech-grid opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Escoge tu plan de{' '}
            <span className="text-gradient">administración y arriendo</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Arrienda tu propiedad en menos de 30 días con arriendo seguro y atención 24/7
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => {
            const isAccent = plan.color === 'accent'
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-gradient-to-r from-accent-500 to-accent-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-2 shadow-lg">
                      <Star className="w-4 h-4 fill-current" />
                      <span>Más Popular</span>
                    </div>
                  </div>
                )}

                <div
                  className={`h-full rounded-3xl p-8 transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-br from-accent-50 to-white border-2 border-accent-200 shadow-2xl scale-105'
                      : 'bg-white border-2 border-gray-200 hover:border-primary-200 shadow-xl hover:shadow-2xl'
                  }`}
                >
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {plan.name}
                    </h3>
                    <div className="mb-2">
                      <span
                        className={`text-5xl font-bold ${
                          isAccent ? 'text-gradient-accent' : 'text-gradient'
                        }`}
                      >
                        {plan.price}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{plan.period}</p>
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: featureIndex * 0.05 }}
                        className="flex items-start space-x-3"
                      >
                        <div
                          className={`flex-shrink-0 w-6 h-6 rounded-full ${
                            isAccent
                              ? 'bg-accent-100 text-accent-600'
                              : 'bg-primary-100 text-primary-600'
                          } flex items-center justify-center`}
                        >
                          <Check className="w-4 h-4" />
                        </div>
                        <span className="text-gray-700 text-sm leading-relaxed">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.a
                    href="#contacto"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`block text-center py-4 rounded-xl font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'btn-accent'
                        : 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg'
                    }`}
                  >
                    Contratar ahora
                  </motion.a>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-gray-600 mb-6">
            <strong className="text-gray-900">En Biofixion</strong> combinamos tecnología, 
            seguridad, experiencia y un trato humano para que nunca tengas vacancia.
          </p>
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-block"
          >
            Quiero arrendar ahora
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

