export function createServicesSection() {
  const services = [
    {
      icon: '🎯',
      title: 'Coaching Personal',
      description: 'Sesiones individualizadas para alcanzar tus metas específicas.',
      price: 'Desde $50/sesión',
      features: ['1 hora por sesión', 'Plan personalizado', 'Seguimiento continuo', 'Material de apoyo']
    },
    {
      icon: '👥',
      title: 'Talleres Grupales',
      description: 'Aprende en comunidad con personas que comparten tus objetivos.',
      price: 'Desde $25/persona',
      features: ['Grupos pequeños', 'Actividades interactivas', 'Networking', 'Certificado de participación']
    },
    {
      icon: '💻',
      title: 'Cursos Online',
      description: 'Flexibilidad total para aprender a tu propio ritmo.',
      price: 'Desde $99/curso',
      features: ['Acceso 24/7', 'Videos HD', 'Ejercicios prácticos', 'Soporte del instructor']
    },
    {
      icon: '📈',
      title: 'Consultoría Empresarial',
      description: 'Programas de autosuficiencia para organizaciones y empresas.',
      price: 'Consulta personalizada',
      features: ['Análisis organizacional', 'Programas a medida', 'Capacitación interna', 'Resultados medibles']
    }
  ]

  return `
    <section id="servicios" class="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-20">
          <div class="inline-flex items-center px-4 py-2 bg-secondary-100 text-secondary-800 rounded-full text-sm font-medium mb-6">
            <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 13.1c-.1 0-.3.1-.4.2l-1 1 2.1 2.1c.2.2.2.6 0 .8l-1 1c-.2.2-.6.2-.8 0l-2.1-2.1-1 1c-.2.2-.6.2-.8 0L5.1 6.2C5 6.1 5 5.9 5.1 5.8l1-1c.2-.2.6-.2.8 0l2.1 2.1 1-1c.1-.1.3-.2.4-.2.1 0 .3.1.4.2l9.9 9.9c.1.1.2.3.2.4 0 .1-.1.3-.2.4l-9.9 9.9"/>
            </svg>
            Nuestros Servicios
          </div>
          <h2 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Servicios <span class="gradient-text">Premium</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ofrecemos diferentes modalidades de servicio para adaptarnos a tus necesidades, 
            horarios y presupuesto.
          </p>
        </div>

        <!-- Services Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          ${services.map((service, index) => `
            <div class="service-card animate-on-scroll bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden card-hover" style="animation-delay: ${index * 0.15}s">
              <div class="p-8">
                <!-- Icon & Title -->
                <div class="flex items-center mb-6">
                  <div class="text-4xl mr-4 animate-pulse-soft">${service.icon}</div>
                  <div>
                    <h3 class="text-2xl font-bold text-gray-900">${service.title}</h3>
                    <p class="text-primary-600 font-semibold">${service.price}</p>
                  </div>
                </div>
                
                <!-- Description -->
                <p class="text-gray-600 mb-6 leading-relaxed">${service.description}</p>
                
                <!-- Features -->
                <ul class="space-y-3 mb-8">
                  ${service.features.map(feature => `
                    <li class="flex items-center text-gray-700">
                      <svg class="w-5 h-5 text-secondary-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                      ${feature}
                    </li>
                  `).join('')}
                </ul>
                
                <!-- CTA Button -->
                <button class="w-full bg-gradient-to-r from-secondary-500 to-secondary-600 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                  Solicitar Información
                </button>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Process Section -->
        <div class="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <div class="text-center mb-12">
            <h3 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestro <span class="gradient-text">Proceso</span>
            </h3>
            <p class="text-xl text-gray-600">Un enfoque estructurado para tu éxito</p>
          </div>
          
          <div class="grid md:grid-cols-4 gap-8">
            ${[
              { step: '01', title: 'Evaluación', desc: 'Analizamos tu situación actual' },
              { step: '02', title: 'Planificación', desc: 'Diseñamos tu ruta personalizada' },
              { step: '03', title: 'Implementación', desc: 'Ejecutamos el plan paso a paso' },
              { step: '04', title: 'Seguimiento', desc: 'Monitoreamos tu progreso' }
            ].map((item, index) => `
              <div class="text-center animate-on-scroll" style="animation-delay: ${index * 0.2}s">
                <div class="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  ${item.step}
                </div>
                <h4 class="text-xl font-bold text-gray-900 mb-2">${item.title}</h4>
                <p class="text-gray-600">${item.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `
}