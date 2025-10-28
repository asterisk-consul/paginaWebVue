<script setup lang="ts">
const stats = [
  { value: '50+', label: 'Agentes Implementados' },
  { value: '99.8%', label: 'Uptime de la Plataforma' },
  { value: '40%', label: 'Mejora en Eficiencia' },
];
</script>

<template>
  <section class="py-20 bg-dark-bg">
    <div class="container mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div 
          v-for="(stat, index) in stats" 
          :key="stat.label"
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 500, delay: index * 150 } }"
        >
          <p class="text-5xl font-extrabold text-white mb-2">
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">{{ stat.value }}</span>
          </p>
          <p class="text-gray-400">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
