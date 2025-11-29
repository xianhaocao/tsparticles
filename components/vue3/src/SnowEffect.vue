<template>
  <Particles
    :options="options"
    v-bind="$attrs"
  />
</template>

<script setup lang="ts">
import { defineProps, computed } from 'vue';
import Particles from './Particles.vue';
import type { RecursivePartial, ISourceOptions } from '@tsparticles/engine';

const props = defineProps<{
  density?: number;
  size?: number;
  speed?: number;
}>();

const options = computed<RecursivePartial<ISourceOptions>>(() => ({
  fpsLimit: 60,
  particles: {
    number: {
      value: props.density || 100,
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: {
      value: "#ffffff"
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.8,
      random: true
    },
    size: {
      value: props.size || 2,
      random: true
    },
    line_linked: {
      enable: false
    },
    move: {
      enable: true,
      speed: props.speed || 3,
      direction: "bottom",
      random: true,
      straight: false,
      out_mode: "out",
      bounce: false,
      attract: {
        enable: false
      }
    }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: false
      },
      onclick: {
        enable: false
      },
      resize: true
    }
  },
  retina_detect: true
}));
</script>
