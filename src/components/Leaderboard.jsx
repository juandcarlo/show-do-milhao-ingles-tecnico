import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Crown, Medal, Database, HardDrive, RefreshCw } from 'lucide-react';
import AnimatedMoney from './AnimatedMoney.jsx';

export function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(valor || 0);
}

export const formatCurrency = formatarMoeda;

export default function Leaderboard({ entries = [], source = 'local', loading = false, onRefresh }) {
  const top3 = entries.slice(0, 3);
  const restantes = entries.slice(3, 10);

  const ordemPodio = [
    top3[1] ? { ...top3[1], posicao: 2, rotulo: '2º Prata' } : null,
    top3[0] ? { ...top3[0], posicao: 1, rotulo: '1º Ouro' } : null,
    top3[2] ? { ...top3[2], posicao: 3, rotulo: '3º Bronze' } : null,
  ].filter(Boolean);

  return (
    <div className="studio-card rounded-3xl p-4 sm:p-6 w-full min-w-0">
      <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-amber-400/20">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl gold-medallion flex items-center justify-center text-slate-950 shrink-0">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-base sm:text-lg text-white tracking-tight truncate">
              Ranking &amp; Pódio
            </h3>
            <p className="text-[11px] sm:text-xs text-blue-200/75 truncate">
              Melhores pontuações da turma
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold border ${
              source === 'supabase'
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                : 'bg-amber-500/15 text-amber-300 border-amber-400/40'
            }`}
          >
            {source === 'supabase' ? (
              <>
                <Database className="w-3 h-3" />
                Ao Vivo
              </>
            ) : (
              <>
                <HardDrive className="w-3 h-3" />
                Local
              </>
            )}
          </span>

          {onRefresh && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={onRefresh}
              disabled={loading}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-amber-300 border border-amber-400/30 transition"
              title="Atualizar Ranking"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-amber-400' : ''}`} />
            </motion.button>
          )}
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="text-center py-10 text-blue-200/75 text-sm">
          Nenhum participante registrado até o momento.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 items-end mb-5 pt-4">
            {ordemPodio.map((jogador) => {
              const ehOuro = jogador.posicao === 1;
              const ehPrata = jogador.posicao === 2;

              return (
                <motion.div
                  key={jogador.id || `${jogador.player_name}-${jogador.posicao}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: jogador.posicao * 0.06, type: 'spring', stiffness: 260 }}
                  className={`relative rounded-2xl px-2 py-3 sm:p-3.5 text-center border flex flex-col items-center justify-between min-w-0 ${
                    ehOuro
                      ? 'bg-gradient-to-b from-amber-500/25 to-[#040B24]/80 border-amber-400/70 min-h-[142px] sm:min-h-[156px]'
                      : ehPrata
                      ? 'bg-[#0E2B7A]/45 border-blue-300/35 min-h-[122px] sm:min-h-[134px]'
                      : 'bg-red-900/25 border-orange-400/35 min-h-[114px] sm:min-h-[124px]'
                  }`}
                >
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center -mt-6 mb-1 shadow-md ${
                      ehOuro
                        ? 'gold-medallion text-slate-950'
                        : ehPrata
                        ? 'bg-gradient-to-b from-slate-100 to-slate-400 text-slate-950'
                        : 'bg-gradient-to-b from-amber-600 to-orange-800 text-white'
                    }`}
                  >
                    {ehOuro ? <Crown className="w-4 h-4" /> : <Medal className="w-4 h-4" />}
                  </div>

                  <span
                    className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-full whitespace-nowrap ${
                      ehOuro
                        ? 'bg-amber-400/20 text-amber-300'
                        : ehPrata
                        ? 'bg-white/15 text-blue-100'
                        : 'bg-orange-500/20 text-orange-300'
                    }`}
                  >
                    {jogador.rotulo}
                  </span>

                  <div className="w-full min-w-0 my-1">
                    <p className="font-semibold text-[11px] sm:text-sm text-white truncate">
                      {jogador.player_name}
                    </p>
                    {jogador.matricula && jogador.matricula !== 'VIP' && (
                      <p className="text-[9px] sm:text-[10px] text-blue-200/70 truncate">
                        {jogador.matricula}
                      </p>
                    )}
                  </div>

                  <AnimatedMoney
                    value={jogador.score}
                    className={`font-extrabold text-[11px] sm:text-sm whitespace-nowrap ${
                      ehOuro ? 'text-amber-300' : 'text-white'
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>

          {restantes.length > 0 && (
            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
              {restantes.map((item, idx) => {
                const colocacao = idx + 4;
                return (
                  <motion.div
                    key={item.id || `${item.player_name}-${colocacao}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.04 }}
                    className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#040B24]/60 hover:bg-[#0E2B7A]/50 border border-white/10 transition"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-6 h-6 rounded-lg bg-white/10 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
                        {colocacao}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-xs sm:text-sm text-white truncate">
                          {item.player_name}
                        </p>
                        {item.matricula && item.matricula !== 'VIP' && (
                          <p className="text-[10px] text-blue-200/65 truncate">
                            {item.matricula}
                          </p>
                        )}
                      </div>
                    </div>

                    <AnimatedMoney
                      value={item.score}
                      className="font-bold text-xs sm:text-sm text-amber-400 shrink-0"
                    />
                  </motion.div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
