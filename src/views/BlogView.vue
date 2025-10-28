<script setup lang="ts">
import BlogPostPreview from "../components/BlogPostPreview.vue";
import { posts } from "../data/blogPosts";
import { watch } from "vue";
import { useTheme } from "../composables/useTheme";

const { theme } = useTheme();

// Función para aplicar color del gradiente según tema
const updateGradientColor = () => {
  const root = document.documentElement;
  if (theme.value === "dark") {
    root.style.setProperty("--gradient-color", "rgba(50,200,200,0.15)"); // azul/verde para dark
  } else {
    root.style.setProperty("--gradient-color", "#f3e8dc"); // hueso para light
  }
};

// Aplicar gradiente inicial
updateGradientColor();

// Escuchar cambios de tema en tiempo real
watch(theme, () => {
  updateGradientColor();
});
</script>

<template>
  <div
    class="absolute inset-0 pointer-events-none"
    :style="{
      background:
        'radial-gradient(circle 1200px at 70% 30%, var(--gradient-color), transparent 70%)',
      zIndex: -100,
    }"
  ></div>
  <div class="bg-dark-bg px-10 md:px-15">
    <section class="bg-dark-bg text-white py-10">
      <div class="container mx-auto px-6">
        <h1
          class="font-family-tight font-semibold text-6xl md:text-8xl leading-[1.03] tracking-tighter text-balance"
        >
          Impulsamos tu transformación digital con diseño, estrategia y
          tecnología.
        </h1>

        <p
          class="mt-6 text-lg md:text-xl font-['Inter'] font-medium text-gray-400 max-w-2xl"
        >
          Somos una consultora digital que acompaña a empresas y startups en su
          evolución, combinando creatividad, datos y automatización.
        </p>
      </div>
    </section>

    <section class="pb-10 md:pb-20">
      <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <BlogPostPreview
            v-for="(post, index) in posts"
            :key="post.id"
            :post="post"
            v-motion
            :initial="{ opacity: 0, y: 50 }"
            :visible="{
              opacity: 1,
              y: 0,
              transition: { duration: 500, delay: index * 100 },
            }"
          />
        </div>
      </div>
    </section>
  </div>
</template>
