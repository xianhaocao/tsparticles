import { ParticlesInteractorBase } from '../../Utils/ParticlesInteractorBase.js';
import { circleBounce, circleBounceDataFromParticle } from '../../../Utils/Utils.js';
import type { Container } from '../../Container.js';
import type { IDelta } from '../../Interfaces/IDelta.js';
import type { Particle } from '../../Particle.js';

/**
 * Particles collisions interaction manager
 */
export class CollisionsInteractor extends ParticlesInteractorBase {
    protected readonly container: Container;

    /**
     * The collisions interaction manager constructor
     * @param container - the parent container
     */
    constructor(container: Container) {
        super(container);
    }

    /**
     * Before interaction clear
     * @param particle - the particle to clear
     * @param delta - this variable contains the delta between the current frame and the previous frame
     */
    clear(particle: Particle, delta: IDelta): void {
        // Not needed for collisions
    }

    /**
     * Initializes the interactivity manager
     */
    init(): void {
        // Not needed for collisions
    }

    /**
     * Interaction handler
     * @param particle - the particle responsible for interactions
     * @param delta - this variable contains the delta between the current frame and the previous frame
     */
    interact(particle: Particle, delta: IDelta): void {
        const container = this.container;
        const particles = container.particles.array;
        const particleBounceData = circleBounceDataFromParticle(particle);

        // Check collisions with all other particles
        for (const otherParticle of particles) {
            if (particle === otherParticle) continue;

            const otherBounceData = circleBounceDataFromParticle(otherParticle);
            
            // Calculate distance between particles
            const dx = particle.position.x - otherParticle.position.x;
            const dy = particle.position.y - otherParticle.position.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const minDistance = particle.getRadius() + otherParticle.getRadius();

            // Check if particles are colliding
            if (distance < minDistance) {
                // Calculate bounce
                circleBounce(particleBounceData, otherBounceData);
            }
        }
    }

    /**
     * Interaction enable check
     * @param particle - the particle responsible for interactions
     * @returns true or false, checking if the options enable this interaction manager
     */
    isEnabled(particle: Particle): boolean {
        return particle.options.collisions.enable;
    }

    /**
     * Before interaction reset
     * @param particle - the particle to be reset
     */
    reset(particle: Particle): void {
        // Not needed for collisions
    }
}
