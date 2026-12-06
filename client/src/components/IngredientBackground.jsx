import { useRef, useEffect, useState } from 'react';

export default function IngredientBackground() {
  const videoARef = useRef(null);
  const videoBRef = useRef(null);
  const [activeLayer, setActiveLayer] = useState('A');

  useEffect(() => {
    const vidA = videoARef.current;
    const vidB = videoBRef.current;
    if (!vidA || !vidB) return;

    const SPEED = 0.35; // Slow, hypnotic luxury drift
    const CROSSFADE_SECONDS = 1.6; // Smooth 1.6s dissolve before loop seam

    vidA.playbackRate = SPEED;
    vidB.playbackRate = SPEED;

    const handleTimeUpdateA = () => {
      if (!vidA.duration) return;
      const timeLeft = vidA.duration - vidA.currentTime;
      if (timeLeft <= CROSSFADE_SECONDS && activeLayer === 'A') {
        vidB.currentTime = 0;
        vidB.playbackRate = SPEED;
        vidB.play().catch(() => {});
        setActiveLayer('B');
      }
    };

    const handleTimeUpdateB = () => {
      if (!vidB.duration) return;
      const timeLeft = vidB.duration - vidB.currentTime;
      if (timeLeft <= CROSSFADE_SECONDS && activeLayer === 'B') {
        vidA.currentTime = 0;
        vidA.playbackRate = SPEED;
        vidA.play().catch(() => {});
        setActiveLayer('A');
      }
    };

    vidA.addEventListener('timeupdate', handleTimeUpdateA);
    vidB.addEventListener('timeupdate', handleTimeUpdateB);

    return () => {
      vidA.removeEventListener('timeupdate', handleTimeUpdateA);
      vidB.removeEventListener('timeupdate', handleTimeUpdateB);
    };
  }, [activeLayer]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#FAF3EE]"
    >
      {/* Layer A */}
      <video
        ref={videoARef}
        src="/assets/bg-infusion.mp4"
        autoPlay
        muted
        playsInline
        className={`absolute inset-0 w-full h-full object-cover scale-110 mix-blend-multiply transition-opacity duration-[1600ms] ease-in-out ${
          activeLayer === 'A' ? 'opacity-11' : 'opacity-0'
        }`}
      />

      {/* Layer B (Crossfades in smoothly before Layer A ends — zero visible loop seam) */}
      <video
        ref={videoBRef}
        src="/assets/bg-infusion.mp4"
        muted
        playsInline
        className={`absolute inset-0 w-full h-full object-cover scale-110 mix-blend-multiply transition-opacity duration-[1600ms] ease-in-out ${
          activeLayer === 'B' ? 'opacity-11' : 'opacity-0'
        }`}
      />

      {/* Soft Warm Cream Edge Vignette for Effortless Text Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAF3EE]/40 via-transparent to-[#FAF3EE]/60" />
    </div>
  );
}