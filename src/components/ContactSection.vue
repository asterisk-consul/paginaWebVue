<script setup lang="ts">
import { ref } from 'vue';
import { supabase } from '../lib/supabaseClient';

const name = ref('');
const email = ref('');
const message = ref('');
const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle');
const errorMessage = ref('');

const handleSubmit = async () => {
  if (!name.value || !email.value || !message.value) {
    status.value = 'error';
    errorMessage.value = 'Por favor, completa todos los campos.';
    return;
  }

  if (!supabase) {
    status.value = 'error';
    errorMessage.value = "La conexión con la base de datos no está configurada. Por favor, añade las credenciales en el archivo .env.";
    console.error('El cliente de Supabase no está inicializado.');
    return;
  }

  status.value = 'sending';
  errorMessage.value = '';

  try {
    const { error } = await supabase
      .from('contacts')
      .insert([{ name: name.value, email: email.value, message: message.value }]);

    if (error) {
      throw error;
    }

    status.value = 'success';
    setTimeout(() => {
      name.value = '';
      email.value = '';
      message.value = '';
      status.value = 'idle';
    }, 3000);

  } catch (error: any) {
    status.value = 'error';
    if (error.message.includes("relation \"public.contacts\" does not exist")) {
        errorMessage.value = "La configuración del formulario está casi lista. Pide al administrador que cree la tabla 'contacts' en Supabase.";
    } else if (error.message.includes("fetch failed") || error.message.includes("Bad URL")) {
        errorMessage.value = "La conexión con la base de datos no está configurada. Por favor, añade las credenciales en el archivo .env.";
    } 
    else {
        errorMessage.value = 'Hubo un problema al enviar tu mensaje. Inténtalo de nuevo.';
    }
    console.error('Error submitting form:', error);
  }
};
</script>

<template>
  <section id="contacto" class="py-20 bg-dark-card">
    <div class="container mx-auto px-6">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">¿Listo para Transformar tu Negocio?</h2>
        <p class="text-lg text-gray-400 max-w-2xl mx-auto">Hablemos de cómo podemos ayudarte. Completa el formulario o contáctanos directamente por WhatsApp.</p>
      </div>
      <div class="max-w-2xl mx-auto">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-300 mb-2">Nombre</label>
            <input type="text" id="name" v-model="name" required class="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:ring-brand-primary focus:border-brand-primary transition">
          </div>
          <div>
            <label for="email" class="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <input type="email" id="email" v-model="email" required class="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:ring-brand-primary focus:border-brand-primary transition">
          </div>
          <div>
            <label for="message" class="block text-sm font-medium text-gray-300 mb-2">¿En qué podemos ayudarte?</label>
            <textarea id="message" v-model="message" rows="4" required class="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:ring-brand-primary focus:border-brand-primary transition"></textarea>
          </div>
          <div class="text-center">
            <button type="submit" :disabled="status === 'sending'" class="bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-8 rounded-lg text-lg hover:shadow-lg hover:shadow-brand-primary/30 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
              <span v-if="status === 'idle'">Enviar Consulta</span>
              <span v-if="status === 'sending'">Enviando...</span>
              <span v-if="status === 'success'">¡Enviado! Gracias</span>
              <span v-if="status === 'error'">Reintentar Envío</span>
            </button>
            <p v-if="status === 'error' && errorMessage" class="text-red-400 mt-4">{{ errorMessage }}</p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
