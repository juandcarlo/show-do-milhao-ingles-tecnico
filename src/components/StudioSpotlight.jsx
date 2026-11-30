import React from 'react';

/**
 * Iluminação clássica de palco de auditório:
 * Holofotes quentes em dourado (#F59E0B) e vermelho/fogo (#DC2626) sobre o azul-marinho real (#071338).
 */
export default function StudioSpotlight() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Holofote central dourado vindo do topo */}
      <div
        className="animate-spotlight absolute -top-24 left-1/2 w-[140vw] sm:w-[960px] h-[420px]"
        style={{
          background:
            'radial-gradient(ellipse 55% 65% at 50% 0%, rgba(245, 158, 11, 0.22) 0%, rgba(255, 255, 255, 0.04) 45%, transparent 75%)',
        }}
      />

      {/* Feixe lateral esquerdo em azul-royal / dourado */}
      <div
        className="hidden md:block absolute -top-32 left-[15%] w-[520px] h-[480px] -rotate-12 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 40% 70% at 50% 0%, rgba(59, 130, 246, 0.16) 0%, transparent 70%)',
        }}
      />

      {/* Feixe lateral direito em vermelho/fogo */}
      <div
        className="hidden md:block absolute -top-32 right-[15%] w-[520px] h-[480px] rotate-12 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 40% 70% at 50% 0%, rgba(220, 38, 38, 0.16) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
