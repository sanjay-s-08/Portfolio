import { useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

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

  // Scroll-linked parallax & depth motion for the background image
  const bgY = useTransform(smoothProgress, [0, 1], ['0%', '-14%']);
  const bgScale = useTransform(smoothProgress, [0, 0.5, 1], [1.04, 1.12, 1.18]);
  const bgOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.68, 0.54, 0.66]);

  // Secondary scroll-linked ambient light & grid drift layers
  const glowOneX = useTransform(smoothProgress, [0, 1], ['-8%', '18%']);
  const glowOneY = useTransform(smoothProgress, [0, 1], ['8%', '46%']);
  const glowTwoX = useTransform(smoothProgress, [0, 1], ['12%', '-16%']);
  const glowTwoY = useTransform(smoothProgress, [0, 1], ['65%', '22%']);
  const gridY = useTransform(smoothProgress, [0, 1], ['0px', '-96px']);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#090b0e]"
    >
      {/* Layer 1: Scroll-parallax generated architectural background */}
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
          className="absolute -inset-y-16 inset-x-0 will-change-transform"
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

      {/* Layer 2: Scroll-reactive ambient emerald & slate light planes */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            style={{ x: glowOneX, y: glowOneY }}
            className="absolute top-0 left-0 h-[34rem] w-[34rem] rounded-full bg-emerald-500/[0.11] blur-[120px] will-change-transform"
          />
          <motion.div
            style={{ x: glowTwoX, y: glowTwoY }}
            className="absolute right-0 bottom-0 h-[30rem] w-[30rem] rounded-full bg-teal-400/[0.08] blur-[130px] will-change-transform"
          />
        </>
      )}

      {/* Layer 3: Measured contrast scrims preserving >4.5:1 text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#090b0e]/92 via-[#090b0e]/74 to-[#090b0e]/48" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090b0e]/50 via-[#090b0e]/45 to-[#090b0e]/90" />

      {/* Layer 4: Drifting architectural grid overlay */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: gridY }}
        className="bg-architectural-grid absolute -inset-y-24 inset-x-0 opacity-65 will-change-transform"
      />
    </div>
  );
}
