<script setup lang="ts">
const clients = [
  { name: 'Innovatech', logo: 'https://i.ibb.co/L6qFtjz/innovatech.png' },
  { name: 'QuantumLeap', logo: 'https://i.ibb.co/hK4g09t/quantumleap.png' },
  { name: 'DataDriven', logo: 'https://i.ibb.co/hK4g09t/quantumleap.png' },
  { name: 'FutureCorp', logo: 'https://i.ibb.co/L6qFtjz/innovatech.png' },
  { name: 'NextGen', logo: 'https://i.ibb.co/hK4g09t/quantumleap.png' },
  { name: 'Synergy AI', logo: 'https://i.ibb.co/L6qFtjz/innovatech.png' },
];
</script>

<template>
  <div class="py-16 bg-dark-bg">
    <div class="container mx-auto px-6">
      <h3 class="text-center text-gray-400 font-semibold uppercase tracking-wider mb-8">
        Con la confianza de empresas innovadoras
      </h3>
      <div 
        class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center"
        v-motion
        :initial="{ opacity: 0 }"
        :visible="{ opacity: 1, transition: { duration: 500, delay: 200 } }"
      >
        <div v-for="client in clients" :key="client.name" class="flex justify-center">
          <img :src="client.logo" :alt="client.name" class="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </div>
  </div>
</template>
