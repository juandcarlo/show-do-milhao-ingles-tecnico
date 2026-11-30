import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Trophy,
  RotateCcw,
  UserCheck,
  Crown,
  Octagon,
  XCircle,
  CheckCircle2,
} from 'lucide-react';
import Leaderboard from './Leaderboard.jsx';
import AnimatedMoney from './AnimatedMoney.jsx';
import TiltCard from './TiltCard.jsx';

export default function EndScreen({
  jogador,
  pontuacaoFinal,
  questoesRespondidas,
  statusResultado,
  statusSalvamento,
  ranking,
  fonteRanking,
  carregandoRanking,
  aoAtualizarRanking,
  aoAbrirModalRanking,
  aoJogarNovamente,
  aoTrocarJogador,
}) {
  const ehMilionario = statusResultado === 'millionaire';
  const parou = statusResultado === 'stopped';

  useEffect(() => {
    if (ehMilionario || pontuacaoFinal >= 50000) {
      try {
        confetti({
          particleCount: ehMilionario ? 150 : 75,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#FBBF24', '#DC2626', '#10B981'],
        });
      } catch {
        // Ignorar caso canvas não suportado
      }
    }
  }, [ehMilionario, pontuacaoFinal]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.985, y: -12 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative z-10 w-full max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-start">
        <div className="lg:col-span-7 min-w-0">
          <TiltCard maxTilt={3}>
            <div className="studio-card-elevated rounded-3xl p-5 sm:p-10 text-center">
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="w-16 h-16 sm:w-[72px] sm:h-[72px] mx-auto mb-4 sm:mb-5 rounded-2xl gold-medallion flex items-center justify-center text-slate-950"
              >
                {ehMilionario ? (
                  <Crown className="w-8 h-8 sm:w-9 sm:h-9" />
                ) : parou ? (
                  <Octagon className="w-7 h-7 sm:w-8 sm:h-8" />
                ) : (
                  <Trophy className="w-7 h-7 sm:w-8 sm:h-8" />
                )}
              </motion.div>

              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider border mb-3 ${
                  ehMilionario
                    ? 'bg-amber-500/20 border-amber-300 text-amber-200'
                    : parou
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                    : 'bg-red-600/25 border-red-400/50 text-red-200'
                }`}
              >
                {ehMilionario ? (
                  <>
                    <Crown className="w-3.5 h-3.5" />
                    Campeão
                  </>
                ) : parou ? (
                  <>
                    <Octagon className="w-3.5 h-3.5" />
                    Parada Estratégica
                  </>
                ) : (
                  <>
                    <XCircle className="w-3.5 h-3.5" />
                    Fim de Partida
                  </>
                )}
              </span>

              <h2 className="font-bold text-2xl sm:text-4xl text-white tracking-tight">
                {ehMilionario
                  ? 'Parabéns, Novo Milionário'
                  : parou
                  ? 'Prêmio Garantido'
                  : 'Partida Encerrada'}
              </h2>

              <p className="mt-1.5 text-xs sm:text-sm text-blue-200/85">
                Participante: <strong className="text-white">{jogador.nome}</strong>
                {jogador.matricula && jogador.matricula !== 'VIP' && (
                  <span> • {jogador.matricula}</span>
                )}
              </p>

              <div className="my-6 p-5 sm:p-8 rounded-2xl bg-[#040B24]/75 border border-amber-400/40">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
                  Premiação Conquistada
                </span>
                <AnimatedMoney
                  value={pontuacaoFinal}
                  duration={1000}
                  className="font-extrabold text-3xl sm:text-5xl text-amber-400"
                />
                <p className="mt-2.5 text-xs text-blue-200/80 tabular-nums">
                  Acertos acumulados:{' '}
                  <span className="text-white font-semibold">
                    {questoesRespondidas}/10
                  </span>
                </p>
              </div>

              {statusSalvamento?.salvo && (
                <div className="mb-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Resultado salvo no{' '}
                    {statusSalvamento.fonte === 'supabase' ? 'Supabase Ao Vivo' : 'Ranking'}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={aoJogarNovamente}
                  className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-400 to-red-600 text-white font-bold text-xs sm:text-sm tracking-tight flex items-center justify-center gap-2 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  Jogar Novamente
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={aoAbrirModalRanking}
                  className="py-3.5 px-4 rounded-2xl bg-white/10 hover:bg-white/15 text-amber-300 border border-amber-400/35 font-bold text-xs sm:text-sm tracking-tight flex items-center justify-center gap-2 transition"
                >
                  <Trophy className="w-4 h-4 text-amber-400" />
                  Ver Ranking
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={aoTrocarJogador}
                  className="py-3.5 px-4 rounded-2xl bg-white/10 hover:bg-white/15 text-blue-100 border border-white/15 font-bold text-xs sm:text-sm tracking-tight flex items-center justify-center gap-2 transition"
                >
                  <UserCheck className="w-4 h-4 text-amber-300" />
                  Trocar Jogador
                </motion.button>
              </div>
            </div>
          </TiltCard>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <TiltCard maxTilt={3}>
            <Leaderboard
              entries={ranking}
              source={fonteRanking}
              loading={carregandoRanking}
              onRefresh={aoAtualizarRanking}
            />
          </TiltCard>
        </div>
      </div>
    </motion.div>
  );
}
