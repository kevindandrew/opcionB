export function createNavigation() {
  return `
    <nav class="fixed top-0 left-0 right-0 z-50 glass-effect shadow-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex items-center space-x-3">
            <div class="bg-gradient-to-r from-primary-500 to-secondary-500 p-2 rounded-xl">
              <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div>
              <h1 class="text-xl font-bold gradient-text">AutoSuficiencia</h1>
              <p class="text-xs text-gray-600">Portal SUD</p>
            </div>
          </div>

          <!-- Menu Desktop -->
          <div class="hidden md:flex items-center space-x-8">
            <a href="#inicio" class="nav-link text-gray-700 hover:text-primary-600 font-medium transition-colors duration-300">Inicio</a>
            <a href="#programas" class="nav-link text-gray-700 hover:text-primary-600 font-medium transition-colors duration-300">Programas</a>
            <a href="#servicios" class="nav-link text-gray-700 hover:text-primary-600 font-medium transition-colors duration-300">Servicios</a>
            <a href="#testimonios" class="nav-link text-gray-700 hover:text-primary-600 font-medium transition-colors duration-300">Testimonios</a>
            <a href="#contacto" class="btn-primary">Contacto</a>
          </div>

          <!-- Hamburger Menu -->
          <div class="md:hidden">
            <button id="mobile-menu-btn" class="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-300">
              <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Menu -->
        <div id="mobile-menu" class="md:hidden hidden bg-white rounded-xl shadow-xl mt-2 overflow-hidden">
          <div class="px-4 py-2 space-y-2">
            <a href="#inicio" class="mobile-nav-link block py-3 px-4 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-all duration-300">Inicio</a>
            <a href="#programas" class="mobile-nav-link block py-3 px-4 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-all duration-300">Programas</a>
            <a href="#servicios" class="mobile-nav-link block py-3 px-4 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-all duration-300">Servicios</a>
            <a href="#testimonios" class="mobile-nav-link block py-3 px-4 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-all duration-300">Testimonios</a>
            <a href="#contacto" class="mobile-nav-link block py-3 px-4 bg-primary-500 text-white rounded-lg transition-all duration-300 text-center font-semibold">Contacto</a>
          </div>
        </div>
      </div>
    </nav>
  `
}