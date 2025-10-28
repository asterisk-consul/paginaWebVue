<script setup lang="ts">
import { Users, Target, Zap } from 'lucide-vue-next';
import TeamSection from '../components/TeamSection.vue';
</script>

<template>
  <div class="animate-fade-in">
    <section class="py-20 md:py-28 bg-dark-card">
      <div class="container mx-auto px-6 text-center">
        <h1 
          class="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4"
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 500 } }"
        >
          Nuestra Misión:
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">Transformar Procesos</span>
        </h1>
        <p 
          class="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto"
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: 200 } }"
        >
          Ayudamos a las empresas a digitalizar, administrar y optimizar sus operaciones para tomar decisiones más inteligentes y eficientes.
        </p>
      </div>
    </section>

    <section class="py-20">
      <div class="container mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
        <div class="border border-dark-border p-8 rounded-xl">
          <Target class="w-12 h-12 text-brand-primary mx-auto mb-4" />
          <h3 class="text-2xl font-bold text-white mb-2">Visión</h3>
          <p class="text-gray-400">Ser el socio estratégico líder en la transformación digital de procesos empresariales en Latinoamérica.</p>
        </div>
        <div class="border border-dark-border p-8 rounded-xl bg-dark-card">
          <Users class="w-12 h-12 text-brand-primary mx-auto mb-4" />
          <h3 class="text-2xl font-bold text-white mb-2">Filosofía</h3>
          <p class="text-gray-400">Creemos en la colaboración estrecha, la transparencia total y la entrega de resultados medibles.</p>
        </div>
        <div class="border border-dark-border p-8 rounded-xl">
          <Zap class="w-12 h-12 text-brand-primary mx-auto mb-4" />
          <h3 class="text-2xl font-bold text-white mb-2">Enfoque</h3>
          <p class="text-gray-400">Combinamos tecnología de vanguardia con un profundo entendimiento del negocio para crear soluciones que generan un impacto real.</p>
        </div>
      </div>
    </section>

    <TeamSection />
  </div>
</template>
