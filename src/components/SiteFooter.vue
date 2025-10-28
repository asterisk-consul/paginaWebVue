<script setup lang="ts">
import { Rocket, Twitter, Linkedin, Github } from 'lucide-vue-next';
import { RouterLink } from 'vue-router';

const socialLinks = [
  { icon: Twitter, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Github, href: '#' },
];
const currentYear = new Date().getFullYear();

const footerLinks = {
  soluciones: [
    { text: 'Digitalización', href: '/#servicios' },
    { text: 'Plataforma Flow', href: '/#servicios' },
    { text: 'Análisis de Datos', href: '/#servicios' },
  ],
  recursos: [
    { text: 'Blog', to: '/blog' },
    { text: 'Documentación', href: '#' },
    { text: 'Casos de Éxito', href: '#' },
  ],
  empresa: [
    { text: 'Sobre Nosotros', to: '/nosotros' },
    { text: 'Carreras', href: '#' },
    { text: 'Contacto', href: '/#contacto' },
  ],
};

</script>

<template>
  <footer class="bg-dark-bg border-t border-dark-border">
    <div class="container mx-auto px-6 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div class="md:col-span-1">
          <RouterLink to="/" class="flex items-center space-x-2 mb-4">
            <Rocket class="w-8 h-8 text-brand-primary" />
            <span class="text-xl font-bold text-white">Flow AI</span>
          </RouterLink>
          <p class="text-gray-400 text-sm">Optimizando procesos, potenciando decisiones.</p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-8 md:col-span-3">
          <div>
            <h4 class="font-semibold text-white mb-4">Soluciones</h4>
            <ul class="space-y-2">
              <li v-for="link in footerLinks.soluciones" :key="link.text">
                <a :href="link.href" class="text-gray-400 hover:text-brand-primary transition-colors">{{ link.text }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-white mb-4">Recursos</h4>
            <ul class="space-y-2">
              <li v-for="link in footerLinks.recursos" :key="link.text">
                <RouterLink v-if="link.to" :to="link.to" class="text-gray-400 hover:text-brand-primary transition-colors">{{ link.text }}</RouterLink>
                <a v-else :href="link.href" class="text-gray-400 hover:text-brand-primary transition-colors">{{ link.text }}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-white mb-4">Empresa</h4>
            <ul class="space-y-2">
              <li v-for="link in footerLinks.empresa" :key="link.text">
                 <RouterLink v-if="link.to" :to="link.to" class="text-gray-400 hover:text-brand-primary transition-colors">{{ link.text }}</RouterLink>
                <a v-else :href="link.href" class="text-gray-400 hover:text-brand-primary transition-colors">{{ link.text }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="mt-12 pt-8 border-t border-dark-border flex flex-col sm:flex-row justify-between items-center">
        <p class="text-gray-400 text-sm mb-4 sm:mb-0">&copy; {{ currentYear }} Flow AI. Todos los derechos reservados.</p>
        <div class="flex space-x-4">
          <a v-for="social in socialLinks" :key="social.href" :href="social.href" class="text-gray-400 hover:text-brand-primary transition-colors duration-300">
            <component :is="social.icon" class="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
