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
  intensity?: number;
  colors?: string[];
  explosionSize?: number;
}>();

const options = computed<RecursivePartial<ISourceOptions>>(() => ({
  fpsLimit: 60,
  particles: {
    number: {
      value: 0
    },
    color: {
      value: props.colors || ["#ff0000", "#ff7f00", "#ffff00", "#00ff00", "#0000ff", "#4b0082", "#8b00ff"]
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.5,
      random: true
    },
    size: {
      value: props.explosionSize || 50,
      random: true
    },
    line_linked: {
      enable: false
    },
    move: {
      enable: true,
      speed: 10,
      direction: "none",
      random: false,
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
        enable: true,
        mode: "push"
      },
      resize: true
    },
    modes: {
      push: {
        particles_nb: props.intensity || 5,
        delay: {
          value: 0.1
        },
        random: false
      }
    }
  },
  retina_detect: true
}));
</script>
