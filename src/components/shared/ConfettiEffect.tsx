import { useCallback } from 'react';
import confetti from 'canvas-confetti';

export function useConfetti() {
  const triggerConfetti = useCallback(() => {
    const colors = ['#24d0f2', '#448cfc', '#9276ff', '#22c55e', '#f59e0b'];
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors,
      shapes: ['circle', 'square'],
      scalar: 0.9,
    });
    setTimeout(() => {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7, x: 0.3 },
        colors,
        shapes: ['circle'],
        scalar: 0.7,
      });
    }, 200);
    setTimeout(() => {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7, x: 0.7 },
        colors,
        shapes: ['circle'],
        scalar: 0.7,
      });
    }, 400);
  }, []);

  return triggerConfetti;
}
