import React from "react";
import Particles from "./Particles";
import type { ParticlesProps } from "./Particles";
import type { RecursivePartial, ISourceOptions } from "@tsparticles/engine";

interface SnowEffectProps extends Omit<ParticlesProps, "options" | "url"> {
  density?: number;
  size?: number;
  speed?: number;
}

const SnowEffect: React.FC<SnowEffectProps> = ({ density = 100, size = 2, speed = 3, ...props }) => {
  const options: RecursivePartial<ISourceOptions> = {
    fpsLimit: 60,
    particles: {
      number: {
        value: density,
        density: {
          enable: true,
          enable: true,
          value: 800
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
        value: { min: 0.1, max: 0.5 }
      },
      size: {
        value: size,
        value: { min: 1, max: 3 }
      },
      line_linked: {
        enable: false
      },
      move: {
        enable: true,
        speed,
        direction: "bottom",
        random: true,
        straight: false,
        outModes: "out",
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

      }
    },
    retina_detect: true
  };

  return <Particles options={options} {...props} />;
};

export default SnowEffect;
