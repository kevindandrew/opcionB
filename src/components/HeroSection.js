export function createHeroSection() {
  return `
    <section id="inicio" class="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0 bg-gradient-to-br from-primary-500 via-secondary-500 to-primary-600"></div>
        <svg class="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1" fill="currentColor" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="animate-fade-in">
          <!-- Badge -->
          <div class="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium mb-8">
            <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Portal Oficial de Desarrollo Personal
          </div>

          <!-- Title -->
          <h1 class="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight">
            <span class="gradient-text">AutoSuficiencia</span>
            <br>
            <span class="text-gray-700">para la Vida</span>
          </h1>

          <!-- Subtitle -->
          <p class="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Desarrolla habilidades temporales y espirituales que te ayudarán a ser más independiente, 
            resiliente y preparado para los desafíos de la vida.
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a href="#programas" class="btn-primary w-full sm:w-auto">
              Explorar Programas
              <svg class="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>
            <a href="#servicios" class="btn-secondary w-full sm:w-auto">
              Ver Servicios
            </a>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div class="animate-on-scroll text-center">
              <div class="text-3xl md:text-4xl font-bold gradient-text mb-2">500+</div>
              <div class="text-gray-600 text-sm md:text-base">Personas Capacitadas</div>
            </div>
            <div class="animate-on-scroll text-center">
              <div class="text-3xl md:text-4xl font-bold gradient-text mb-2">15+</div>
              <div class="text-gray-600 text-sm md:text-base">Programas Activos</div>
            </div>
            <div class="animate-on-scroll text-center">
              <div class="text-3xl md:text-4xl font-bold gradient-text mb-2">98%</div>
              <div class="text-gray-600 text-sm md:text-base">Satisfacción</div>
            </div>
            <div class="animate-on-scroll text-center">
              <div class="text-3xl md:text-4xl font-bold gradient-text mb-2">5+</div>
              <div class="text-gray-600 text-sm md:text-base">Años de Experiencia</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Floating Elements -->
      <div class="absolute top-20 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-60 animate-float"></div>
      <div class="absolute bottom-20 right-10 w-16 h-16 bg-secondary-200 rounded-full opacity-60 animate-float" style="animation-delay: -3s;"></div>
      <div class="absolute top-1/2 left-1/4 w-12 h-12 bg-primary-300 rounded-full opacity-40 animate-float" style="animation-delay: -1.5s;"></div>
      
      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg class="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  `
}