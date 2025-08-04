import './style.css'

// Componentes de la aplicación
import { createNavigation } from './src/components/Navigation.js'
import { createHeroSection } from './src/components/HeroSection.js'
import { createProgramsSection } from './src/components/ProgramsSection.js'
import { createServicesSection } from './src/components/ServicesSection.js'
import { createTestimonialsSection } from './src/components/TestimonialsSection.js'
import { createContactSection } from './src/components/ContactSection.js'
import { createFooter } from './src/components/Footer.js'
import { initializeInteractions } from './src/utils/interactions.js'

// Estructura principal de la aplicación
function createApp() {
  return `
    ${createNavigation()}
    <main class="overflow-hidden">
      ${createHeroSection()}
      ${createProgramsSection()}
      ${createServicesSection()}
      ${createTestimonialsSection()}
      ${createContactSection()}
    </main>
    ${createFooter()}
  `
}

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('#app').innerHTML = createApp()
  initializeInteractions()
})

// Lazy loading de imágenes
const observerOptions = {
  threshold: 0.1,
  rootMargin: '50px'
}

const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target
      if (img.dataset.src) {
        img.src = img.dataset.src
        img.classList.remove('opacity-0')
        img.classList.add('animate-fade-in')
        imageObserver.unobserve(img)
      }
    }
  })
}, observerOptions)

// Observar elementos para animaciones
const animationObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-slide-up')
      animationObserver.unobserve(entry.target)
    }
  })
}, observerOptions)

// Inicializar observadores después de que el DOM esté listo
setTimeout(() => {
  document.querySelectorAll('[data-src]').forEach(img => {
    imageObserver.observe(img)
  })
  
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    animationObserver.observe(el)
  })
}, 100)