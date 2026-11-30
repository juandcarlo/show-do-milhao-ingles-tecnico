import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, CheckCircle2, Coins, Shield, ChevronDown, ChevronUp } from 'lucide-react';
import { PRIZE_LADDER } from '../data/questions.js';
import AnimatedMoney from './AnimatedMoney.jsx';

export default function PrizeLadder({ currentLevel, variant = 'desktop' }) {
  const [expandidaMobile, setExpandidaMobile] = useState(false);

  const degrauAtual =
    PRIZE_LADDER.find((step) => step.level === currentLevel) || PRIZE_LADDER[0];

  const escadaInvertida = [...PRIZE_LADDER].reverse();

  if (variant === 'mobile') {
    return (
      <div className="lg:hidden studio-card rounded-2xl p-3.5 w-full">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl gold-medallion flex items-center justify-center text-slate-950 shrink-0">
              <Coins className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-semibold text-blue-200/80">
                  Nível {currentLevel}/10
                </span>
                {degrauAtual.isMilestone && (
                  <span className="px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[9px] font-bold uppercase">
                    {degrauAtual.isFinal ? 'Final' : 'Seguro'}
                  </span>
                )}
              </div>
              <AnimatedMoney
                value={degrauAtual.prize}
                className="font-extrabold text-sm text-amber-400 block leading-tight"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="text-right text-[11px] leading-tight">
              <div className="text-blue-200/80">
                Parar:{' '}
                <AnimatedMoney
                  value={degrauAtual.stopPrize}
                  className="font-bold text-amber-300"
                />
              </div>
              <div className="text-red-300/90">
                Errar:{' '}
                <AnimatedMoney
                  value={degrauAtual.wrongPrize}
                  className="font-bold text-red-300"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpandidaMobile((v) => !v)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/15 border border-amber-400/30 text-amber-300 transition"
              aria-label={expandidaMobile ? 'Recolher escada de prêmios' : 'Expandir escada de prêmios'}
            >
              {expandidaMobile ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-10 gap-1 mt-3">
          {PRIZE_LADDER.map((step) => {
            const ehAtual = step.level === currentLevel;
            const jaPassou = step.level < currentLevel;
            const ehMarco = step.isMilestone;

            return (
              <div
                key={step.level}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  ehAtual
                    ? 'bg-gradient-to-r from-amber-400 to-red-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]'
                    : jaPassou
                    ? 'bg-emerald-400'
                    : ehMarco
                    ? 'bg-amber-400/45'
                    : 'bg-white/15'
                }`}
              />
            );
          })}
        </div>

        <AnimatePresence>
          {expandidaMobile && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-1.5 pt-3 mt-3 border-t border-amber-400/20">
                {escadaInvertida.map((step) => {
                  const ehAtual = step.level === currentLevel;
                  const jaPassou = step.level < currentLevel;
                  return (
                    <div
                      key={step.level}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl text-[11px] border ${
                        ehAtual
                          ? 'bg-gradient-to-r from-amber-400 to-red-600 text-white border-yellow-200 font-bold'
                          : jaPassou
                          ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                          : 'bg-[#040B24]/60 border-white/10 text-blue-100/80'
                      }`}
                    >
                      <span className="font-semibold">Q{step.level}</span>
                      <span className="tabular-nums font-semibold">{step.label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="hidden lg:block studio-card rounded-3xl p-5 sm:p-6">
      <div className="grid grid-cols-3 gap-2 mb-5">
        <div className="rounded-2xl bg-red-950/60 border border-red-500/40 p-2.5 text-center">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-red-300 mb-0.5">
            Errar
          </span>
          <AnimatedMoney
            value={degrauAtual.wrongPrize}
            className="font-bold text-xs text-red-200"
          />
        </div>

        <div className="rounded-2xl bg-amber-500/15 border border-amber-400/45 p-2.5 text-center">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-0.5">
            Parar
          </span>
          <AnimatedMoney
            value={degrauAtual.stopPrize}
            className="font-bold text-xs text-amber-300"
          />
        </div>

        <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/45 p-2.5 text-center">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-300 mb-0.5">
            Acertar
          </span>
          <AnimatedMoney
            value={degrauAtual.prize}
            className="font-bold text-xs text-emerald-300"
          />
        </div>
      </div>

      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="font-bold text-xs uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
          <Coins className="w-4 h-4 text-amber-400" />
          Escada de Prêmios
        </h3>
        <span className="text-xs text-blue-200/75 font-semibold tabular-nums">
          {currentLevel} / 10
        </span>
      </div>

      <div className="space-y-1.5">
        {escadaInvertida.map((step) => {
          const ehAtual = step.level === currentLevel;
          const jaPassou = step.level < currentLevel;
          const ehPortoSeguro = step.isMilestone && !step.isFinal;

          return (
            <motion.div
              key={step.level}
              layout
              animate={{ scale: ehAtual ? 1.02 : 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className={`flex items-center justify-between px-3.5 py-2 rounded-2xl text-xs border transition-colors ${
                ehAtual
                  ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-red-600 text-white border-yellow-200 shadow-[0_8px_24px_-6px_rgba(245,158,11,0.5)] font-bold'
                  : jaPassou
                  ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                  : step.isMilestone
                  ? 'bg-[#0E2B7A]/60 border-amber-400/45 text-amber-300'
                  : 'bg-[#040B24]/55 border-white/10 text-blue-100/80'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 tabular-nums ${
                    ehAtual
                      ? 'bg-slate-950 text-amber-400'
                      : jaPassou
                      ? 'bg-emerald-500 text-slate-950'
                      : step.isMilestone
                      ? 'gold-medallion text-slate-950'
                      : 'bg-white/10 text-blue-200'
                  }`}
                >
                  {jaPassou ? <CheckCircle2 className="w-3.5 h-3.5" /> : step.level}
                </span>
                <span className={`tabular-nums ${ehAtual ? 'font-extrabold text-sm' : 'font-semibold'}`}>
                  {step.label}
                </span>
              </div>

              <div>
                {step.isFinal ? (
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] uppercase font-bold ${
                      ehAtual
                        ? 'bg-slate-950 text-amber-400'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    <Crown className="w-3 h-3" />
                    Final
                  </span>
                ) : ehPortoSeguro ? (
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] uppercase font-semibold ${
                      ehAtual
                        ? 'bg-slate-950 text-amber-300'
                        : 'bg-amber-500/15 text-amber-300'
                    }`}
                    title="Porto Seguro Garantido"
                  >
                    <Shield className="w-3 h-3" />
                    Seguro
                  </span>
                ) : null}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
