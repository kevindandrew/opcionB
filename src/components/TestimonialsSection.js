export function createTestimonialsSection() {
  const testimonials = [
    {
      name: 'María González',
      role: 'Emprendedora',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'Los programas de autosuficiencia cambiaron completamente mi perspectiva financiera. Ahora tengo un negocio próspero y una estabilidad económica que nunca pensé posible.'
    },
    {
      name: 'Carlos Mendoza',
      role: 'Profesional en TI',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'El coaching personal me ayudó a desarrollar habilidades de liderazgo que transformaron mi carrera. Obtuve la promoción que buscaba hace años.'
    },
    {
      name: 'Ana Rodríguez',
      role: 'Madre de Familia',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'Los talleres de fortalecimiento familiar nos ayudaron a crear mejores vínculos. Ahora tenemos tradiciones que unen más a nuestra familia.'
    },
    {
      name: 'Roberto Silva',
      role: 'Consultor',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'La educación financiera que recibí me permitió tomar mejores decisiones de inversión. Mi patrimonio ha crecido de manera sostenible.'
    },
    {
      name: 'Patricia López',
      role: 'Estudiante',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'Los cursos online me dieron la flexibilidad que necesitaba. Pude aprender nuevas habilidades mientras estudiaba mi carrera universitaria.'
    },
    {
      name: 'Diego Martínez',
      role: 'Gerente de Ventas',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      rating: 5,
      text: 'El programa de desarrollo personal me ayudó a mejorar mis habilidades de comunicación. Mis resultados en ventas se incrementaron un 40%.'
    }
  ]

  return `
    <section id="testimonios" class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-20">
          <div class="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mb-6">
            <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Testimonios Reales
          </div>
          <h2 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Historias de <span class="gradient-text">Éxito</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Conoce las experiencias de personas reales que han transformado sus vidas 
            gracias a nuestros programas de autosuficiencia.
          </p>
        </div>

        <!-- Testimonials Carousel -->
        <div class="relative">
          <div id="testimonials-container" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            ${testimonials.map((testimonial, index) => `
              <div class="testimonial-card animate-on-scroll bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-100 p-8 card-hover" style="animation-delay: ${index * 0.1}s">
                <!-- Rating -->
                <div class="flex items-center mb-6">
                  ${Array.from({length: testimonial.rating}, () => `
                    <svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  `).join('')}
                </div>

                <!-- Quote -->
                <blockquote class="text-gray-700 text-lg leading-relaxed mb-8 italic">
                  "${testimonial.text}"
                </blockquote>

                <!-- Author -->
                <div class="flex items-center">
                  <img 
                    data-src="${testimonial.image}" 
                    alt="${testimonial.name}"
                    class="w-14 h-14 rounded-full object-cover mr-4 opacity-0 transition-opacity duration-300"
                  >
                  <div>
                    <h4 class="font-bold text-gray-900">${testimonial.name}</h4>
                    <p class="text-primary-600 text-sm">${testimonial.role}</p>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Trust Indicators -->
        <div class="mt-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-3xl p-8 md:p-12 text-white">
          <div class="grid md:grid-cols-4 gap-8 text-center">
            <div class="animate-on-scroll">
              <div class="text-4xl font-bold mb-2">500+</div>
              <div class="text-primary-100">Vidas Transformadas</div>
            </div>
            <div class="animate-on-scroll">
              <div class="text-4xl font-bold mb-2">98%</div>
              <div class="text-primary-100">Tasa de Satisfacción</div>
            </div>
            <div class="animate-on-scroll">
              <div class="text-4xl font-bold mb-2">4.9</div>
              <div class="text-primary-100">Puntuación Promedio</div>
            </div>
            <div class="animate-on-scroll">
              <div class="text-4xl font-bold mb-2">5+</div>
              <div class="text-primary-100">Años de Experiencia</div>
            </div>
          </div>
        </div>

        <!-- Video Testimonial Section -->
        <div class="mt-20 text-center">
          <h3 class="text-3xl font-bold text-gray-900 mb-8">Mira más testimonios en video</h3>
          <div class="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-16 shadow-inner">
            <div class="max-w-md mx-auto">
              <div class="bg-white rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer">
                <svg class="w-8 h-8 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <p class="text-gray-600 text-lg">Próximamente: Testimonios en video</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}