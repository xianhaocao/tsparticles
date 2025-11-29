import React, { useEffect, useRef, useState, useCallback, memo } from "react";
import { tsParticles } from "@tsparticles/engine";
import type { Container, ISourceOptions, RecursivePartial, SingleOrMultiple } from "@tsparticles/engine";

interface ParticlesProps {
  id?: string;
  options?: SingleOrMultiple<RecursivePartial<ISourceOptions>>;
  url?: SingleOrMultiple<string>;
  particlesLoaded?: (container: Container) => void;
  style?: React.CSSProperties;
  className?: string;
}

const Particles = memo((props: ParticlesProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesContainerRef = useRef<Container | null>(null);
  const [isClient, setIsClient] = useState(false);

  // Initialize particles only on client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Load or reload particles when props change
  useEffect(() => {
    if (!isClient || !containerRef.current) return;

    const initParticles = async () => {
      try {
        const id = props.id || "tsparticles";
        const container = containerRef.current;

        // Destroy existing particles if they exist
        if (particlesContainerRef.current) {
          await particlesContainerRef.current.destroy();
          particlesContainerRef.current = null;
        }

        // Load particles based on props
        if (props.options || props.url) {
          particlesContainerRef.current = await tsParticles.load({
            id,
            element: container as HTMLElement,
            options: props.options,
            url: props.url
          });
        }

        // Call callback when particles are loaded
        if (particlesContainerRef.current && props.particlesLoaded) {
          props.particlesLoaded(particlesContainerRef.current);
        }
      } catch (error) {
        console.error("Error loading particles:", error);
      }
    };

    initParticles();

    // Cleanup on unmount or props change
    return () => {
      if (particlesContainerRef.current) {
        particlesContainerRef.current.destroy();
        particlesContainerRef.current = null;
      }
    };
  }, [isClient, props.id, props.options, props.url, props.particlesLoaded]);

  return (
    <div
      ref={containerRef}
      id={props.id || "tsparticles"}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        ...props.style,
      }}
      className={props.className}
    />
  );
});

export default Particles;
export { ParticlesProps };
