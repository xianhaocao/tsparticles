import React from "react";
import Particles from "./Particles";
import type { ParticlesProps } from "./Particles";
import type { RecursivePartial, ISourceOptions } from "@tsparticles/engine";

interface FireworksEffectProps extends Omit<ParticlesProps, "options" | "url"> {
  intensity?: number;
  colors?: string[];
  explosionSize?: number;
}

const FireworksEffect: React.FC<FireworksEffectProps> = ({ 
  intensity = 5, 
  colors = ["#ff0000", "#ff7f00", "#ffff00", "#00ff00", "#0000ff", "#4b0082", "#8b00ff"], 
  explosionSize = 50, 
  ...props 
}) => {
  const options: RecursivePartial<ISourceOptions> = {
    fpsLimit: 60,
    particles: {
      number: {
        value: 0
      },
      color: {
        value: colors
      },
      shape: {
        type: "circle"
      },
      opacity: {
        value: 0.5,
        value: { min: 0.1, max: 0.5 }
      },
      size: {
        value: 2,
        value: { min: 1, max: 3 }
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
          enable: true,
          mode: "push"
        },
        resize: true
      },
      modes: {
        push: {
          particlesNb: intensity,
          delay: {
            value: 0.1
          },
          random: false
        }
      }
    },
    retina_detect: true
  };

  return <Particles options={options} {...props} />;
};

export default FireworksEffect;
