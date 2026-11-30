import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  X,
  ArrowRight,
  ArrowLeft,
  Coins,
  HelpCircle,
} from 'lucide-react';

const PASSOS_TUTORIAL = [
  {
    numero: 1,
    titulo: 'Escada de Prêmios e Portos Seguros',
    icone: Coins,
    descricao:
      'Responda a 10 perguntas progressivas de Inglês Técnico, começando em R$ 1.000 até chegar a R$ 1.000.000.',
    destaques: [
      'Q3 (R$ 5.000) e Q6 (R$ 50.000) são Portos Seguros: se errar depois deles, você não sai de mãos vazias.',
      'Na Pergunta do Milhão (Q10), não há ajudas e errar zera o prêmio — pense bem antes de arriscar!',
    ],
  },
  {
    numero: 2,
    titulo: 'Como usar as 3 Ajudas',
    icone: HelpCircle,
    descricao:
      'Você tem direito a usar cada ajuda uma única vez por partida (exceto na Pergunta Final de R$ 1.000.000):',
    destaques: [
      'Cartas: Escolha uma das 4 cartas na mesa para eliminar de 1 a 3 alternativas erradas.',
      'Pular: Troca a pergunta atual por uma questão reserva sem perder o nível.',
      'Universitários: Mostra a votação simulada da turma em tempo real.',
    ],
  },
  {
    numero: 3,
    titulo: 'Confirmar, Atalhos ou Parar',
    icone: ShieldCheck,
    descricao:
      'Jogue pelo mouse/toque ou usando o teclado com agilidade durante a apresentação:',
    destaques: [
      'Clique em uma alternativa (ou pressione A, B, C, D) e confirme quando o apresentador perguntar "Você está certo disso?".',
      'Prefere garantir o valor já acumulado? Clique no botão vermelho PARAR (ou tecle Esc) a qualquer momento!',
    ],
  },
];

export default function TutorialModal({ aberto, aoFechar }) {
  const [passoAtual, setPassoAtual] = useState(0);

  useEffect(() => {
    if (aberto) {
      setPassoAtual(0);
    }
  }, [aberto]);

  if (!aberto) return null;

  const passo = PASSOS_TUTORIAL[passoAtual];
  const Icone = passo.icone;
  const ehUltimo = passoAtual === PASSOS_TUTORIAL.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Como Jogar"
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="w-full max-w-lg studio-card-elevated rounded-3xl p-5 sm:p-7 relative overflow-hidden"
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-amber-400/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gold-medallion flex items-center justify-center text-slate-950 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base sm:text-lg text-white tracking-tight">
                Como Jogar (Tutorial)
              </h2>
              <p className="text-xs text-amber-300/85">
                Passo {passo.numero} de {PASSOS_TUTORIAL.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={aoFechar}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-blue-100 border border-white/10 transition"
            aria-label="Fechar Tutorial"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Indicador de Passos */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          {PASSOS_TUTORIAL.map((item, idx) => (
            <button
              key={item.numero}
              type="button"
              onClick={() => setPassoAtual(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === passoAtual
                  ? 'bg-gradient-to-r from-amber-400 to-red-500'
                  : idx < passoAtual
                  ? 'bg-emerald-400'
                  : 'bg-white/15'
              }`}
              aria-label={`Ir para passo ${item.numero}`}
            />
          ))}
        </div>

        {/* Conteúdo do Passo */}
        <AnimatePresence mode="wait">
          <motion.div
            key={passo.numero}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                <Icone className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white leading-snug">
                {passo.titulo}
              </h3>
            </div>

            <p className="text-sm text-blue-100/90 leading-relaxed">
              {passo.descricao}
            </p>

            <div className="space-y-2.5 pt-1">
              {passo.destaques.map((texto, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#040B24]/70 border border-white/10 text-xs sm:text-sm text-blue-50"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{texto}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navegação do Tutorial */}
        <div className="mt-6 pt-4 border-t border-amber-400/20 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={passoAtual === 0}
            onClick={() => setPassoAtual((p) => Math.max(0, p - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 disabled:opacity-30 text-blue-100 text-xs sm:text-sm font-semibold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Anterior
          </button>

          {ehUltimo ? (
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={aoFechar}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-red-600 text-white font-bold text-xs sm:text-sm shadow-lg"
            >
              Entendi, Vamos Jogar!
              <CheckCircle2 className="w-4 h-4" />
            </motion.button>
          ) : (
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPassoAtual((p) => Math.min(PASSOS_TUTORIAL.length - 1, p + 1))}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm"
            >
              Próximo
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
