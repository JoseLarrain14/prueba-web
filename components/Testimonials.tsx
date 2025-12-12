'use client'

import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'José Di Ruggiero',
    location: 'Antofagasta',
    text: 'Me asesoraron en todo el proceso. Biofixion es mucho más cercano que las grandes plataformas.',
    rating: 5,
    image: '/testimonial-1.jpg',
  },
  {
    name: 'Martin Larochelle',
    location: 'Quebec',
    text: 'Recibir mis arriendos puntualmente es un alivio porque vivo viajando, siempre me mantienen informado',
    rating: 5,
    image: '/testimonial-2.jpg',
  },
  {
    name: 'Viviana Tobar',
    location: 'Santiago de Chile',
    text: 'Arrendaron mis dos departamentos en 15 días, se encargaron de todo, y lo mejor es que te atienden muy bien',
    rating: 5,
    image: '/testimonial-3.jpg',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonios" className="section-padding bg-gradient-to-b from-white to-primary-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Lo que opinan{' '}
            <span className="text-gradient">nuestros clientes</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative h-full">
                {/* Quote Icon */}
                <div className="absolute -top-4 -left-4 z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center shadow-lg">
                    <Quote className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="card-tech h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-accent-500 fill-current"
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-700 leading-relaxed mb-6 flex-grow text-lg">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center space-x-4 pt-6 border-t border-gray-100">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

