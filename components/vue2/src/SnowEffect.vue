<template>
  <Particles
    :options="options"
    v-bind="$attrs"
  />
</template>

<script lang="ts">
import { Component, Prop, Vue } from 'vue-property-decorator';
import Particles from './Particles.vue';
import type { RecursivePartial, ISourceOptions } from '@tsparticles/engine';

@Component({
  components: {
    Particles
  }
})
class SnowEffect extends Vue {
  @Prop({ type: Number, default: 100 })
  density!: number;

  @Prop({ type: Number, default: 2 })
  size!: number;

  @Prop({ type: Number, default: 3 })
  speed!: number;

  get options(): RecursivePartial<ISourceOptions> {
    return {
      fpsLimit: 60,
      particles: {
        number: {
          value: this.density,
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
          value: this.size,
          random: true
        },
        line_linked: {
          enable: false
        },
        move: {
          enable: true,
          speed: this.speed,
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
    };
  }
}

export default SnowEffect;
