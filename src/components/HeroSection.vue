<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next';
</script>

<template>
  <section class="py-20 md:py-32">
    <div class="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
      <div class="text-center md:text-left">
        <h1 
          class="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4"
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 500, type: 'spring' } }"
        >
          Digitaliza y Optimiza
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">tus Procesos</span>
        </h1>
        <p 
          class="text-lg md:text-xl text-gray-400 mb-8"
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 200, type: 'spring' } }"
        >
          Transformamos tus operaciones manuales en flujos de trabajo digitales, dándote el control y los datos para tomar decisiones estratégicas.
        </p>
        <a 
          href="#servicios" 
          class="inline-flex items-center gap-2 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-8 rounded-lg text-lg hover:shadow-lg hover:shadow-brand-primary/30 transition-all duration-300 transform hover:scale-105"
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 400, type: 'spring' } }"
        >
          Descubre Cómo
          <ArrowRight class="w-5 h-5" />
        </a>
      </div>
      <div 
        class="hidden md:block"
        v-motion
        :initial="{ opacity: 0, scale: 0.8 }"
        :enter="{ opacity: 1, scale: 1, transition: { duration: 500, delay: 300 } }"
      >
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Dashboard con gráficos y analíticas de negocio" class="rounded-2xl shadow-2xl shadow-brand-secondary/20 object-cover w-full h-full">
      </div>
    </div>
  </section>
</template>
