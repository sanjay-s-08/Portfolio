import { type ReactNode, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface TiltSurfaceProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
}

export default function TiltSurface({
  children,
  className = '',
  maxTilt = 6,
  glareOpacity = 0.16,
}: TiltSurfaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothRotateX = useSpring(rotateX, springConfig);
  const smoothRotateY = useSpring(rotateY, springConfig);

  // Dual-tone specular surface spotlight (acidic yellow core + coastal cyan halo)
  const glareBackground = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, rgba(234, 255, 53, ${glareOpacity}), rgba(56, 189, 248, ${
    glareOpacity * 0.45
  }) 45%, transparent 72%)`;

  // Crisp edge rim illumination that follows pointer proximity
  const rimBackground = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(234, 255, 53, 0.48), rgba(56, 189, 248, 0.2) 50%, transparent 75%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType === 'touch') return;
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const clampedX = Math.max(0, Math.min(1, px));
    const clampedY = Math.max(0, Math.min(1, py));

    rotateX.set((0.5 - clampedY) * maxTilt * 2);
    rotateY.set((clampedX - 0.5) * maxTilt * 2);
    glareX.set(clampedX * 100);
    glareY.set(clampedY * 100);
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType === 'touch') return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`relative h-full shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] will-change-transform ${className}`}
      >
        {!shouldReduceMotion && (
          <>
            {/* Interactive border rim light */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-[inherit] p-px transition-opacity duration-200"
              style={{
                background: rimBackground,
                opacity: isHovered ? 1 : 0,
                WebkitMask:
                  'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />

            {/* Specular surface spotlight */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
              style={{
                background: glareBackground,
                opacity: isHovered ? 1 : 0,
              }}
            />
          </>
        )}
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}
