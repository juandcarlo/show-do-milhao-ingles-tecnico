import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Cartão Interativo com Inclinação 3D suave + CardSpotlight especular no cursor
 * (inspirado no Aceternity UI CardSpotlight / 3D Card).
 * Em dispositivos touch, a rotação é automaticamente suavizada/desativada para não atrapalhar o scroll.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 3.5,
  disabled = false,
}) {
  const cardRef = useRef(null);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0, visible: false });

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const handleMouseMove = (e) => {
    if (disabled || !cardRef.current) return;
    // Ignorar efeito hover tilt em dispositivos exclusivamente touch
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    mouseX.set(Math.max(0, Math.min(1, relX / rect.width)));
    mouseY.set(Math.max(0, Math.min(1, relY / rect.height)));
    setSpotlightPos({ x: relX, y: relY, visible: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setSpotlightPos((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div style={{ perspective: '1200px' }} className="w-full min-w-0">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          disabled
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative w-full min-w-0 will-change-transform ${className}`}
      >
        {/* Feixe especular sutil seguindo o ponteiro */}
        {spotlightPos.visible && !disabled && (
          <div
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
            style={{
              background: `radial-gradient(360px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(255, 255, 255, 0.055), transparent 55%)`,
            }}
          />
        )}
        {children}
      </motion.div>
    </div>
  );
}
