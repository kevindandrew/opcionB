export function createFooter() {
  return `
    <footer class="bg-gray-900 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Brand -->
          <div class="lg:col-span-1">
            <div class="flex items-center space-x-3 mb-6">
              <div class="bg-gradient-to-r from-primary-500 to-secondary-500 p-2 rounded-xl">
                <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-bold">AutoSuficiencia</h3>
                <p class="text-sm text-gray-400">Portal SUD</p>
              </div>
            </div>
            <p class="text-gray-400 leading-relaxed mb-6">
              Desarrollamos habilidades temporales y espirituales para una vida más independiente y próspera.
            </p>
            <div class="flex space-x-4">
              ${[
                { name: 'Facebook', icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
                { name: 'Instagram', icon: 'M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM12 16.624c-2.563 0-4.624-2.061-4.624-4.624S9.437 7.376 12 7.376s4.624 2.061 4.624 4.624S14.563 16.624 12 16.624z' },
                { name: 'YouTube', icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z' }
              ].map(social => `
                <a href="#" class="bg-gray-800 p-3 rounded-lg hover:bg-primary-600 transform hover:scale-105 transition-all duration-300">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="${social.icon}"/>
                  </svg>
                </a>
              `).join('')}
            </div>
          </div>

          <!-- Programs -->
          <div>
            <h4 class="text-lg font-bold mb-6">Programas</h4>
            <ul class="space-y-3">
              ${[
                'Preparación Profesional',
                'Educación Financiera',
                'Desarrollo Personal',
                'Fortalecimiento Familiar',
                'Bienestar y Salud',
                'Educación Continua'
              ].map(item => `
                <li><a href="#programas" class="text-gray-400 hover:text-primary-400 transition-colors duration-300">${item}</a></li>
              `).join('')}
            </ul>
          </div>

          <!-- Services -->
          <div>
            <h4 class="text-lg font-bold mb-6">Servicios</h4>
            <ul class="space-y-3">
              ${[
                'Coaching Personal',
                'Talleres Grupales',
                'Cursos Online',
                'Consultoría Empresarial',
                'Mentoring',
                'Certificaciones'
              ].map(item => `
                <li><a href="#servicios" class="text-gray-400 hover:text-primary-400 transition-colors duration-300">${item}</a></li>
              `).join('')}
            </ul>
          </div>

          <!-- Contact -->
          <div>
            <h4 class="text-lg font-bold mb-6">Contacto</h4>
            <ul class="space-y-4">
              <li class="flex items-start">
                <svg class="w-5 h-5 text-primary-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span class="text-gray-400">Av. Principal 123<br>Ciudad, País</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-primary-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <span class="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-primary-400 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <span class="text-gray-400">contacto@autosuficiencia.com</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p class="text-gray-400 text-sm">
            © 2025 AutoSuficiencia SUD. Todos los derechos reservados.
          </p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            ${[
              'Política de Privacidad',
              'Términos de Servicio',
              'Cookies'
            ].map(item => `
              <a href="#" class="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-300">${item}</a>
            `).join('')}
          </div>
        </div>
      </div>
    </footer>
  `
}