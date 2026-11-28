import { useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

const BG_IMAGE_SRC = '/src/assets/images/hero_architectural_bg_1795853481085.jpg';

export default function AmbientBackdrop() {
  const [imageFailed, setImageFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  // Global cursor-tracking ambient lighting
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(30);
  const smoothPointerX = useSpring(pointerX, { stiffness: 140, damping: 28 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 140, damping: 28 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      pointerX.set((e.clientX / vw) * 100);
      pointerY.set((e.clientY / vh) * 100);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [pointerX, pointerY, shouldReduceMotion]);

  const cursorLight = useMotionTemplate`radial-gradient(720px circle at ${smoothPointerX}% ${smoothPointerY}%, rgba(34, 197, 238, 0.14), rgba(234, 255, 53, 0.05) 38%, transparent 72%)`;

  // Scroll-linked parallax & depth motion for the background image
  const bgY = useTransform(smoothProgress, [0, 1], ['0%', '-14%']);
  const bgScale = useTransform(smoothProgress, [0, 0.5, 1], [1.04, 1.12, 1.18]);
  const bgOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.34, 0.24, 0.34]);

  // Secondary scroll-linked dark coral-blue & acidic-yellow light planes
  const glowOneX = useTransform(smoothProgress, [0, 1], ['-10%', '20%']);
  const glowOneY = useTransform(smoothProgress, [0, 1], ['6%', '48%']);
  const glowTwoX = useTransform(smoothProgress, [0, 1], ['14%', '-18%']);
  const glowTwoY = useTransform(smoothProgress, [0, 1], ['68%', '18%']);
  const gridY = useTransform(smoothProgress, [0, 1], ['0px', '-96px']);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#052838]"
    >
      {/* Layer 1: Scroll-parallax architectural background tinted into dark coral blue */}
      {!imageFailed && (
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  y: bgY,
                  scale: bgScale,
                  opacity: bgOpacity,
                }
          }
          className="absolute -inset-y-16 inset-x-0 mix-blend-luminosity will-change-transform"
        >
          <img
            src={BG_IMAGE_SRC}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      )}

      {/* Layer 2: Scroll-reactive volumetric light planes */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            style={{ x: glowOneX, y: glowOneY }}
            className="absolute top-0 left-0 h-[38rem] w-[38rem] rounded-full bg-[#1982a8]/26 blur-[140px] will-change-transform"
          />
          <motion.div
            style={{ x: glowTwoX, y: glowTwoY }}
            className="absolute right-0 bottom-0 h-[34rem] w-[34rem] rounded-full bg-[#eaff35]/10 blur-[150px] will-change-transform"
          />
        </>
      )}

      {/* Layer 3: Measured dark coral-blue contrast scrims */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#031a26]/94 via-[#052838]/82 to-[#04212e]/68" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#04212f]/72 via-[#052838]/60 to-[#02151f]/94" />

      {/* Layer 4: Drifting architectural grid overlay */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: gridY }}
        className="bg-architectural-grid absolute -inset-y-24 inset-x-0 opacity-70 will-change-transform"
      />

      {/* Layer 5: Interactive cursor-tracked ambient illumination */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ background: cursorLight }}
          className="absolute inset-0 transition-opacity duration-300"
        />
      )}
    </div>
  );
}
