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
class FireworksEffect extends Vue {
  @Prop({ type: Number, default: 5 })
  intensity!: number;

  @Prop({ type: Array, default: () => ["#ff0000", "#ff7f00", "#ffff00", "#00ff00", "#0000ff", "#4b0082", "#8b00ff"] })
  colors!: string[];

  @Prop({ type: Number, default: 50 })
  explosionSize!: number;

  get options(): RecursivePartial<ISourceOptions> {
    return {
      fpsLimit: 60,
      particles: {
        number: {
          value: 0
        },
        color: {
          value: this.colors
        },
        shape: {
          type: "circle"
        },
        opacity: {
          value: 0.5,
          random: true
        },
        size: {
          value: this.explosionSize,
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
            particles_nb: this.intensity,
            delay: {
              value: 0.1
            },
            random: false
          }
        }
      },
      retina_detect: true
    };
  }
}

export default FireworksEffect;
