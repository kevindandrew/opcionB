export function initializeInteractions() {
  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn')
  const mobileMenu = document.getElementById('mobile-menu')
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden')
      const isOpen = !mobileMenu.classList.contains('hidden')
      
      // Animate hamburger to X
      const svg = mobileMenuBtn.querySelector('svg')
      if (isOpen) {
        svg.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>`
      } else {
        svg.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>`
      }
    })
  }

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute('href'))
      if (target) {
        const offsetTop = target.offsetTop - 80 // Account for fixed header
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        })
        
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobile-menu')
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden')
          const svg = mobileMenuBtn.querySelector('svg')
          svg.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>`
        }
      }
    })
  })

  // Active navigation highlighting
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]')
    const navLinks = document.querySelectorAll('.nav-link')
    
    let current = ''
    sections.forEach(section => {
      const sectionTop = section.offsetTop
      const sectionHeight = section.clientHeight
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id')
      }
    })

    navLinks.forEach(link => {
      link.classList.remove('text-primary-600', 'font-bold')
      link.classList.add('text-gray-700')
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.remove('text-gray-700')
        link.classList.add('text-primary-600', 'font-bold')
      }
    })
  })

  // Program filter functionality
  const filterButtons = document.querySelectorAll('.filter-btn')
  const programCards = document.querySelectorAll('.program-card')

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter
      
      // Update active button
      filterButtons.forEach(btn => {
        btn.classList.remove('active', 'bg-primary-500', 'text-white', 'shadow-lg')
        btn.classList.add('bg-gray-100', 'text-gray-600')
      })
      button.classList.add('active', 'bg-primary-500', 'text-white', 'shadow-lg')
      button.classList.remove('bg-gray-100', 'text-gray-600')
      
      // Filter cards
      programCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block'
          card.classList.add('animate-fade-in')
        } else {
          card.style.display = 'none'
        }
      })
    })
  })

  // Contact form handling
  const contactForm = document.getElementById('contact-form')
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault()
      
      const submitButton = contactForm.querySelector('button[type="submit"]')
      const loadingText = submitButton.querySelector('.loading-text')
      const originalText = loadingText.textContent
      
      // Show loading state
      submitButton.disabled = true
      loadingText.textContent = 'Enviando...'
      submitButton.classList.add('opacity-75')
      
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Show success state
      loadingText.textContent = '¡Enviado!'
      submitButton.classList.remove('opacity-75')
      submitButton.classList.add('bg-green-500')
      
      // Reset form after delay
      setTimeout(() => {
        contactForm.reset()
        submitButton.disabled = false
        loadingText.textContent = originalText
        submitButton.classList.remove('bg-green-500')
      }, 3000)
      
      // Show success message
      showNotification('¡Mensaje enviado exitosamente! Te contactaremos pronto.', 'success')
    })
  }

  // Parallax effect for hero section
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset
    const parallaxElements = document.querySelectorAll('.animate-float')
    
    parallaxElements.forEach((element, index) => {
      const speed = 0.5 + (index * 0.1)
      element.style.transform = `translateY(${scrolled * speed}px)`
    })
  })

  // Add loading animation to buttons
  document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function() {
      if (!this.disabled) {
        this.classList.add('animate-pulse')
        setTimeout(() => {
          this.classList.remove('animate-pulse')
        }, 200)
      }
    })
  })
}

// Utility function for notifications
function showNotification(message, type = 'info') {
  const notification = document.createElement('div')
  notification.className = `fixed top-20 right-4 z-50 p-4 rounded-xl shadow-lg transform translate-x-full transition-transform duration-300 ${
    type === 'success' ? 'bg-green-500 text-white' : 
    type === 'error' ? 'bg-red-500 text-white' : 
    'bg-blue-500 text-white'
  }`
  notification.textContent = message
  
  document.body.appendChild(notification)
  
  // Slide in
  setTimeout(() => {
    notification.classList.remove('translate-x-full')
  }, 100)
  
  // Slide out and remove
  setTimeout(() => {
    notification.classList.add('translate-x-full')
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 4000)
}