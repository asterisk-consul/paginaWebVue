<script setup lang="ts">
import { ref } from "vue";
import { ArrowRight } from "lucide-vue-next";
import { RouterLink } from "vue-router";
import type { Post } from "../data/blogPosts";

defineProps<{ post: Post }>();

const mouseX = ref<number | null>(null);
const mouseY = ref<number | null>(null);

function handleMouseMove(event: MouseEvent) {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  mouseX.value = event.clientX - rect.left;
  mouseY.value = event.clientY - rect.top;
}

function handleMouseLeave() {
  mouseX.value = null;
  mouseY.value = null;
}

// Función para obtener color según tema actual
function getGlowColor() {
  const theme = document.documentElement.getAttribute("data-theme");
  return theme === "dark"
    ? "rgba(255,255,255,0.15)" // blanco para dark
    : "rgba(0,0,0,0.1)"; // negro para light
}
</script>

<template>
  <RouterLink
    :to="`/blog/${post.slug}`"
    class="relative block rounded-xl overflow-hidden border border-border bg-card group transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 transform hover:-translate-y-2"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <!-- Luz que sigue el mouse y cambia según tema -->
    <div
      v-if="mouseX !== null && mouseY !== null"
      class="absolute inset-0 pointer-events-none"
      :style="{
        background: `radial-gradient(circle 600px at ${mouseX}px ${mouseY}px, ${getGlowColor()}, transparent 70%)`,
      }"
    ></div>

    <!-- Imagen -->
    <img
      :src="post.imageUrl"
      :alt="post.title"
      class="w-full h-48 object-cover"
    />

    <!-- Contenido -->
    <div class="p-6 relative z-10">
      <p class="text-sm text-muted-foreground mb-2">
        {{ post.date }} &middot; {{ post.author }}
      </p>
      <h3
        class="text-2xl font-medium font-family-sans text-foreground mb-3 group-hover:text-primary transition-colors"
      >
        {{ post.title }}
      </h3>
      <p class="text-muted-foreground mb-4">{{ post.excerpt }}</p>
      <div class="inline-flex items-center gap-2 text-primary font-semibold">
        Leer más
        <ArrowRight
          class="w-4 h-4 transition-transform group-hover:translate-x-1"
        />
      </div>
    </div>
  </RouterLink>
</template>
