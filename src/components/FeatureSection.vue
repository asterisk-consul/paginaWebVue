<script setup lang="ts">
import { Workflow, LayoutDashboard, Share2, ShieldCheck } from 'lucide-vue-next';

const features = [
  { icon: Workflow, text: 'Modelado visual de flujos de trabajo' },
  { icon: LayoutDashboard, text: 'Dashboards personalizables en tiempo real' },
  { icon: Share2, text: 'Integraciones flexibles con APIs existentes' },
  { icon: ShieldCheck, text: 'Seguridad y permisos a nivel empresarial' },
];
</script>

<template>
  <section id="caracteristicas" class="py-20">
    <div class="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
      <div 
        v-motion
        :initial="{ opacity: 0, x: -50 }"
        :visible="{ opacity: 1, x: 0, transition: { duration: 600 } }"
      >
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Plataforma Intuitiva y Potente</h2>
        <p class="text-gray-400 mb-6 leading-relaxed">
          Nuestra plataforma Flow te da las herramientas para diseñar, ejecutar y monitorizar tus procesos de negocio de forma centralizada y sin complicaciones.
        </p>
        <ul class="space-y-4">
          <li v-for="feature in features" :key="feature.text" class="flex items-center gap-3">
            <component :is="feature.icon" class="w-5 h-5 text-brand-primary flex-shrink-0" />
            <span class="text-gray-300">{{ feature.text }}</span>
          </li>
        </ul>
      </div>
      <div
        v-motion
        :initial="{ opacity: 0, scale: 0.9 }"
        :visible="{ opacity: 1, scale: 1, transition: { duration: 600, delay: 200 } }"
      >
        <img src="https://images.unsplash.com/photo-1587440871875-191322ee64b0?q=80&w=2071&auto=format&fit=crop" alt="Diagrama de flujo de procesos de negocio en una interfaz moderna" class="rounded-2xl shadow-2xl shadow-brand-secondary/20 object-cover w-full h-full">
      </div>
    </div>
  </section>
</template>
