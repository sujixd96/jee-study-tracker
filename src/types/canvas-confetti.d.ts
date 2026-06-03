declare module 'canvas-confetti' {
  interface ConfettiOptions {
    particleCount?: number;
    spread?: number;
    origin?: { x?: number; y?: number };
    colors?: string[];
    shapes?: ('circle' | 'square')[];
    scalar?: number;
    ticks?: number;
    gravity?: number;
    drift?: number;
    startVelocity?: number;
    disableForReducedMotion?: boolean;
  }
  function confetti(options?: ConfettiOptions): Promise<null>;
  export default confetti;
}
