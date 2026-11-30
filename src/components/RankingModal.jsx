import React from 'react';
import { motion } from 'framer-motion';
import { X, Trophy } from 'lucide-react';
import Leaderboard from './Leaderboard.jsx';

export default function RankingModal({
  isOpen,
  onClose,
  entries = [],
  source = 'local',
  loading = false,
  onRefresh,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Ranking Top 10 Jogadores"
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="relative w-full max-w-lg studio-card-elevated rounded-3xl p-4 sm:p-6 max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-amber-400/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gold-medallion flex items-center justify-center text-slate-950 shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base sm:text-lg text-white tracking-tight">
                Top 10 Jogadores
              </h2>
              <p className="text-xs text-amber-300/85">
                Show do Milhão — Inglês Técnico
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-blue-100 border border-white/10 transition"
            title="Fechar Ranking"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <Leaderboard
          entries={entries}
          source={source}
          loading={loading}
          onRefresh={onRefresh}
        />

        <div className="mt-4 flex justify-end">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-red-600 text-white font-bold text-xs sm:text-sm tracking-tight transition"
          >
            Fechar
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
