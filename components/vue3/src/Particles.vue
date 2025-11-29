<template>
  <div
    ref="container"
    :id="id || 'tsparticles'"
    :style="{ position: 'relative', width: '100%', height: '100%', ...style }"
    :class="className"
  ></div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch, computed, onDeactivated, onActivated } from 'vue';
import { tsParticles } from '@tsparticles/engine';
import type { Container, ISourceOptions, RecursivePartial } from '@tsparticles/engine';

const props = defineProps<{
  id?: string;
  options?: RecursivePartial<ISourceOptions>;
  url?: string;
  particlesLoaded?: (container: Container) => void;
  style?: Record<string, string | number>;
  className?: string;
}>();

const container = ref<HTMLElement | null>(null);
const particlesContainer = ref<Container | null>(null);

// Initialize particles on mount
const initParticles = async () => {
  if (!container.value) return;

  try {
    const id = props.id || 'tsparticles';

    // Destroy existing particles if they exist
    if (particlesContainer.value) {
      await particlesContainer.value.destroy();
      particlesContainer.value = null;
    }

    // Load particles based on props
    if (props.options) {
      particlesContainer.value = await tsParticles.load(id, props.options, container.value);
    } else if (props.url) {
      particlesContainer.value = await tsParticles.load(id, props.url, container.value);
    }

    // Call callback when particles are loaded
    if (particlesContainer.value && props.particlesLoaded) {
      props.particlesLoaded(particlesContainer.value);
    }
  } catch (error) {
    console.error('Error loading particles:', error);
  }
};

// Reload particles when options or url change
watch([() => props.options, () => props.url], initParticles, { deep: true });

// Handle component lifecycle
onMounted(initParticles);
onUnmounted(() => {
  if (particlesContainer.value) {
    particlesContainer.value.destroy();
    particlesContainer.value = null;
  }
});
onDeactivated(() => {
  if (particlesContainer.value) {
    particlesContainer.value.pause();
  }
});
onActivated(() => {
  if (particlesContainer.value) {
    particlesContainer.value.play();
  }
});
</script>

<style scoped>
/* Add any necessary styles here */
</style>
