import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Radio } from 'lucide-react';

export default function HostBubble({ mensagem, humor = 'normal', nomeJogador = '' }) {
  const estilosEstado = {
    normal: 'border-amber-400/35 text-blue-50',
    suspense: 'border-orange-500/70 bg-gradient-to-r from-[#DC2626]/20 to-[#F59E0B]/20 text-amber-50',
    acerto: 'border-emerald-400/70 bg-emerald-950/60 text-emerald-50',
    erro: 'border-red-500/70 bg-red-950/60 text-red-100',
    milhao: 'border-amber-300/80 bg-gradient-to-r from-amber-500/20 to-red-600/20 text-amber-50',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className={`studio-card rounded-2xl px-3.5 py-3 sm:px-5 sm:py-3.5 flex items-center gap-3 transition-colors duration-300 ${
        estilosEstado[humor] || estilosEstado.normal
      }`}
    >
      <div className="relative shrink-0">
        <div
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center gold-medallion text-slate-950 ${
            humor === 'suspense' ? 'animate-pulse' : ''
          }`}
        >
          <Mic className="w-4 h-4 stroke-[2.2]" />
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-[#071338]" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-400">
            <Radio className="w-3 h-3 text-red-400" />
            Apresentador
          </span>
          {nomeJogador && (
            <span className="text-[11px] text-blue-200/75 font-medium truncate">
              {nomeJogador}
            </span>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={mensagem}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.18 }}
            className="text-xs sm:text-sm font-medium leading-snug text-white"
          >
            “{mensagem}”
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
