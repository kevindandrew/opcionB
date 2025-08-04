export function createContactSection() {
  return `
    <section id="contacto" class="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-20">
          <div class="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
            <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            Contáctanos
          </div>
          <h2 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Comienza tu <span class="gradient-text">Transformación</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            ¿Estás listo para dar el primer paso hacia una vida más autosuficiente? 
            Contáctanos y descubre cómo podemos ayudarte.
          </p>
        </div>

        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div class="animate-on-scroll">
            <div class="bg-white rounded-3xl shadow-xl p-8">
              <h3 class="text-2xl font-bold text-gray-900 mb-6">Envíanos un mensaje</h3>
              
              <form id="contact-form" class="space-y-6">
                <div class="grid md:grid-cols-2 gap-6">
                  <div>
                    <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      name="firstName"
                      required
                      class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="Tu nombre"
                    >
                  </div>
                  <div>
                    <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">Apellido</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      name="lastName"
                      required
                      class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="Tu apellido"
                    >
                  </div>
                </div>

                <div class="grid md:grid-cols-2 gap-6">
                  <div>
                    <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      required
                      class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="tu@email.com"
                    >
                  </div>
                  <div>
                    <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone"
                      class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="+1 (555) 123-4567"
                    >
                  </div>
                </div>

                <div>
                  <label for="program" class="block text-sm font-medium text-gray-700 mb-2">Programa de Interés</label>
                  <select 
                    id="program" 
                    name="program"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Selecciona un programa</option>
                    <option value="preparacion-profesional">Preparación Profesional</option>
                    <option value="educacion-financiera">Educación Financiera</option>
                    <option value="desarrollo-personal">Desarrollo Personal</option>
                    <option value="fortalecimiento-familiar">Fortalecimiento Familiar</option>
                    <option value="bienestar-salud">Bienestar y Salud</option>
                    <option value="educacion-continua">Educación Continua</option>
                  </select>
                </div>

                <div>
                  <label for="message" class="block text-sm font-medium text-gray-700 mb-2">Mensaje</label>
                  <textarea 
                    id="message" 
                    name="message"
                    rows="5"
                    required
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  class="w-full btn-primary"
                >
                  <span class="loading-text">Enviar Mensaje</span>
                  <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                  </svg>
                </button>
              </form>
            </div>
          </div>

          <!-- Contact Info & Map -->
          <div class="animate-on-scroll space-y-8">
            <!-- Contact Cards -->
            <div class="grid gap-6">
              ${[
                {
                  icon: '📍',
                  title: 'Dirección',
                  info: 'Av. Principal 123, Ciudad, País',
                  subinfo: 'Edificio AutoSuficiencia, Piso 2'
                },
                {
                  icon: '📞',
                  title: 'Teléfono',
                  info: '+1 (555) 123-4567',
                  subinfo: 'Lun - Vie: 9:00 AM - 6:00 PM'
                },
                {
                  icon: '📧',
                  title: 'Email',
                  info: 'contacto@autosuficiencia.com',
                  subinfo: 'Respuesta en 24 horas'
                },
                {
                  icon: '💬',
                  title: 'WhatsApp',
                  info: '+1 (555) 987-6543',
                  subinfo: 'Consultas rápidas'
                }
              ].map((contact, index) => `
                <div class="bg-white rounded-2xl shadow-lg p-6 card-hover" style="animation-delay: ${index * 0.1}s">
                  <div class="flex items-start">
                    <div class="text-3xl mr-4">${contact.icon}</div>
                    <div>
                      <h4 class="font-bold text-gray-900 mb-1">${contact.title}</h4>
                      <p class="text-primary-600 font-semibold">${contact.info}</p>
                      <p class="text-gray-500 text-sm">${contact.subinfo}</p>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            <!-- Map Placeholder -->
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div class="bg-gradient-to-br from-primary-100 to-secondary-100 h-64 flex items-center justify-center">
                <div class="text-center">
                  <div class="text-4xl mb-4">🗺️</div>
                  <p class="text-gray-600 font-medium">Mapa Interactivo</p>
                  <p class="text-gray-500 text-sm">Encuentra nuestra ubicación</p>
                </div>
              </div>
            </div>

            <!-- Social Media -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <h4 class="font-bold text-gray-900 mb-4">Síguenos en redes sociales</h4>
              <div class="flex space-x-4">
                ${[
                  { name: 'Facebook', color: 'bg-blue-600', icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
                  { name: 'Instagram', color: 'bg-pink-600', icon: 'M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM12 16.624c-2.563 0-4.624-2.061-4.624-4.624S9.437 7.376 12 7.376s4.624 2.061 4.624 4.624S14.563 16.624 12 16.624z' },
                  { name: 'YouTube', color: 'bg-red-600', icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z' }
                ].map(social => `
                  <a href="#" class="${social.color} p-3 rounded-xl text-white hover:opacity-90 transform hover:scale-105 transition-all duration-300">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="${social.icon}"/>
                    </svg>
                  </a>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}