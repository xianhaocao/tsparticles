<template>
  <div
    ref="container"
    :id="id || 'tsparticles'"
    :style="{ position: 'relative', width: '100%', height: '100%', ...style }"
    :class="className"
  ></div>
</template>

<script lang="ts">
import { Component, Prop, Vue, Watch, Ref, Emit } from 'vue-property-decorator';
import { tsParticles } from '@tsparticles/engine';
import type { Container, ISourceOptions, RecursivePartial } from '@tsparticles/engine';

@Component
class Particles extends Vue {
  @Prop({ type: String, default: 'tsparticles' })
  id!: string;

  @Prop({ type: Object })
  options?: RecursivePartial<ISourceOptions>;

  @Prop({ type: String })
  url?: string;

  @Prop({ type: Object })
  style?: Record<string, string | number>;

  @Prop({ type: String })
  className?: string;

  @Ref() container!: HTMLElement;
  particlesContainer: Container | null = null;

  mounted() {
    this.initParticles();
  }

  destroyed() {
    if (this.particlesContainer) {
      this.particlesContainer.destroy();
      this.particlesContainer = null;
    }
  }

  deactivated() {
    if (this.particlesContainer) {
      this.particlesContainer.pause();
    }
  }

  activated() {
    if (this.particlesContainer) {
      this.particlesContainer.play();
    }
  }

  @Watch('options', { deep: true })
  @Watch('url')
  async onConfigChange() {
    await this.initParticles();
  }

  async initParticles() {
    if (!this.container) return;

    try {
      // Destroy existing particles if they exist
      if (this.particlesContainer) {
        await this.particlesContainer.destroy();
        this.particlesContainer = null;
      }

      // Load particles based on props
      if (this.options) {
        this.particlesContainer = await tsParticles.load(this.id, this.options, this.container);
      } else if (this.url) {
        this.particlesContainer = await tsParticles.load(this.id, this.url, this.container);
      }

      // Emit event when particles are loaded
      if (this.particlesContainer) {
        this.$emit('particlesLoaded', this.particlesContainer);
      }
    } catch (error) {
      console.error('Error loading particles:', error);
    }
  }
}

export default Particles;
</script>

<style scoped>
/* Add any necessary styles here */
</style>
