# @tsparticles/react

React component for tsParticles

## Installation

```bash
npm install @tsparticles/react @tsparticles/engine
```

or

```bash
yarn add @tsparticles/react @tsparticles/engine
```

## Usage

```tsx
import { Particles } from "@tsparticles/react";

const App = () => {
  return (
    <Particles
      id="tsparticles"
      options={{
        fpsLimit: 60,
        particles: {
          number: {
            value: 80,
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
            value: 0.5
          },
          size: {
            value: 3
          },
          line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.4,
            width: 1
          },
          move: {
            enable: true,
            speed: 6,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out",
            attract: {
              enable: false,
              rotateX: 600,
              rotateY: 1200
            }
          }
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: {
              enable: true,
              mode: "repulse"
            },
            onclick: {
              enable: true,
              mode: "push"
            },
            resize: true
          },
          modes: {
            repulse: {
              distance: 200,
              duration: 0.4
            },
            push: {
              particles_nb: 4
            }
          }
        },
        retina_detect: true
      }}
    />
  );
};

export default App;
```

## Props

| Prop name       | Type                                                                          | Description                                                                                     |
|-----------------|-------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------|
| id              | string                                                                        | The id of the canvas element. Defaults to "tsparticles".                                       |
| options         | RecursivePartial<ISourceOptions>                                              | The options for the particles.                                                                  |
| url             | string                                                                        | The URL to load the particles options from.                                                     |
| particlesLoaded | (container: Container) => void                                                | A callback function that is called when the particles are loaded.                                |
| style           | React.CSSProperties                                                           | The style for the particles container.                                                          |
| className       | string                                                                        | The class name for the particles container.                                                      |

## SSR Support

To support Server-Side Rendering (SSR), the component will not load particles on the server. It will only load particles on the client side after the component has mounted.
