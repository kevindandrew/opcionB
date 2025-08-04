export function createProgramsSection() {
  const programs = [
    {
      icon: '💼',
      title: 'Preparación Profesional',
      description: 'Desarrolla habilidades técnicas y blandas para el mundo laboral moderno.',
      features: ['CV y LinkedIn', 'Entrevistas', 'Networking', 'Habilidades digitales'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: '💰',
      title: 'Educación Financiera',
      description: 'Aprende a administrar tus recursos de manera inteligente y efectiva.',
      features: ['Presupuesto personal', 'Inversiones', 'Ahorro', 'Planificación financiera'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: '🌱',
      title: 'Desarrollo Personal',
      description: 'Fortalece tu carácter y desarrolla hábitos que te lleven al éxito.',
      features: ['Liderazgo', 'Comunicación', 'Metas', 'Autoestima'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: '👨‍👩‍👧‍👦',
      title: 'Fortalecimiento Familiar',
      description: 'Construye relaciones familiares sólidas y duraderas.',
      features: ['Comunicación familiar', 'Tradiciones', 'Valores', 'Unión'],
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: '🏥',
      title: 'Bienestar y Salud',
      description: 'Cuida tu bienestar físico, mental y emocional.',
      features: ['Nutrición', 'Ejercicio', 'Salud mental', 'Prevención'],
      color: 'from-red-500 to-red-600'
    },
    {
      icon: '📚',
      title: 'Educación Continua',
      description: 'Nunca dejes de aprender y crecer intelectualmente.',
      features: ['Cursos online', 'Certificaciones', 'Idiomas', 'Habilidades técnicas'],
      color: 'from-yellow-500 to-yellow-600'
    }
  ]

  return `
    <section id="programas" class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-20">
          <div class="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium mb-6">
            <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 14l9-5-9-5-9 5 9 5z"/>
            </svg>
            Programas de Capacitación
          </div>
          <h2 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            <span class="gradient-text">Programas</span> Integrales
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ofrecemos programas especializados diseñados para cubrir todas las áreas importantes 
            de tu desarrollo personal y profesional.
          </p>
        </div>

        <!-- Filter Buttons -->
        <div class="flex flex-wrap justify-center gap-4 mb-16">
          <button class="filter-btn active px-6 py-3 rounded-full font-medium transition-all duration-300 bg-primary-500 text-white shadow-lg" data-filter="all">
            Todos los Programas
          </button>
          <button class="filter-btn px-6 py-3 rounded-full font-medium transition-all duration-300 bg-gray-100 text-gray-600 hover:bg-gray-200" data-filter="professional">
            Profesional
          </button>
          <button class="filter-btn px-6 py-3 rounded-full font-medium transition-all duration-300 bg-gray-100 text-gray-600 hover:bg-gray-200" data-filter="personal">
            Personal
          </button>
          <button class="filter-btn px-6 py-3 rounded-full font-medium transition-all duration-300 bg-gray-100 text-gray-600 hover:bg-gray-200" data-filter="family">
            Familiar
          </button>
        </div>

        <!-- Programs Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${programs.map((program, index) => `
            <div class="program-card animate-on-scroll bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden card-hover" data-category="${index < 2 ? 'professional' : index < 4 ? 'personal' : 'family'}" style="animation-delay: ${index * 0.1}s">
              <div class="p-8">
                <!-- Icon -->
                <div class="text-5xl mb-6 text-center animate-float" style="animation-delay: ${index * 0.5}s">${program.icon}</div>
                
                <!-- Content -->
                <h3 class="text-2xl font-bold text-gray-900 mb-4 text-center">${program.title}</h3>
                <p class="text-gray-600 mb-6 text-center leading-relaxed">${program.description}</p>
                
                <!-- Features -->
                <ul class="space-y-3 mb-8">
                  ${program.features.map(feature => `
                    <li class="flex items-center text-gray-700">
                      <svg class="w-5 h-5 text-primary-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                      ${feature}
                    </li>
                  `).join('')}
                </ul>
                
                <!-- CTA Button -->
                <div class="text-center">
                  <button class="w-full bg-gradient-to-r ${program.color} text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                    Más Información
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- CTA Section -->
        <div class="text-center mt-20">
          <div class="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-3xl p-8 md:p-12 text-white">
            <h3 class="text-3xl md:text-4xl font-bold mb-4">¿Listo para comenzar tu transformación?</h3>
            <p class="text-xl mb-8 opacity-90">Únete a cientos de personas que ya han mejorado su vida con nuestros programas.</p>
            <a href="#contacto" class="inline-flex items-center bg-white text-primary-600 font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              Comenzar Ahora
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  `
}