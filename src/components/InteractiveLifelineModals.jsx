import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Spade, Users, CheckCircle2, X, BarChart3 } from 'lucide-react';
import sound from '../utils/sound.js';

const LETRAS = ['A', 'B', 'C', 'D'];

export function ModalCartasInterativo({
  aberto,
  aoFechar,
  aoConfirmarCarta,
}) {
  const [baralhoMesa, setBaralhoMesa] = useState([]);
  const [indiceEscolhido, setIndiceEscolhido] = useState(null);

  useEffect(() => {
    if (aberto) {
      const cartasBase = [
        { id: 'c1', nomeCarta: 'Ás', eliminar: 1 },
        { id: 'c2', nomeCarta: '2', eliminar: 2 },
        { id: 'c3', nomeCarta: '3', eliminar: 3 },
        { id: 'c4', nomeCarta: '2', eliminar: 2 },
      ];
      setBaralhoMesa(cartasBase.sort(() => Math.random() - 0.5));
      setIndiceEscolhido(null);
    }
  }, [aberto]);

  if (!aberto) return null;

  const escolherCarta = (idx) => {
    if (indiceEscolhido !== null) return;
    sound.playCardFlip();
    setIndiceEscolhido(idx);
  };

  const cartaRevelada = indiceEscolhido !== null ? baralhoMesa[indiceEscolhido] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="w-full max-w-2xl studio-card-elevated rounded-3xl p-5 sm:p-8 text-center relative overflow-hidden max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-amber-400/20">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl gold-medallion flex items-center justify-center text-slate-950 shrink-0">
              <Spade className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-xl text-white tracking-tight">
                Mesa das Cartas
              </h3>
              <p className="text-xs sm:text-sm text-blue-200/80">
                {indiceEscolhido === null
                  ? 'Escolha uma carta para revelar quantas opções erradas serão removidas.'
                  : `Carta revelada: ${cartaRevelada?.nomeCarta}`}
              </p>
            </div>
          </div>

          {indiceEscolhido === null && (
            <button
              type="button"
              onClick={aoFechar}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-blue-100 border border-white/10 transition"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-5">
          {baralhoMesa.map((carta, idx) => {
            const foiEscolhida = indiceEscolhido === idx;
            const mostrarFrente = indiceEscolhido !== null;

            return (
              <motion.button
                key={carta.id}
                type="button"
                whileHover={indiceEscolhido === null ? { scale: 1.03, y: -4 } : {}}
                whileTap={indiceEscolhido === null ? { scale: 0.97 } : {}}
                onClick={() => escolherCarta(idx)}
                className="relative h-36 sm:h-44 w-full perspective-1000 focus:outline-none"
              >
                <motion.div
                  animate={{ rotateY: mostrarFrente ? 180 : 0 }}
                  transition={{ duration: 0.55, type: 'spring', stiffness: 220, damping: 22 }}
                  className="w-full h-full relative preserve-3d"
                >
                  <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-b from-[#0E2B7A] to-[#06133B] border-2 border-amber-400/60 flex flex-col items-center justify-center p-3">
                    <div className="w-10 h-10 rounded-full gold-medallion flex items-center justify-center mb-2.5 text-slate-950">
                      <Spade className="w-5 h-5 fill-current" />
                    </div>
                    <span className="font-bold text-xs uppercase tracking-wider text-amber-300">
                      Carta {idx + 1}
                    </span>
                    <span className="text-[11px] text-blue-200/70 mt-0.5">
                      Selecionar
                    </span>
                  </div>

                  <div
                    className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-2 flex flex-col items-center justify-center p-3 ${
                      foiEscolhida
                        ? 'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 border-white text-slate-950'
                        : 'bg-[#050D29] border-white/15 text-blue-200/50 opacity-50'
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                      {foiEscolhida ? 'Selecionada' : 'Outra'}
                    </span>
                    <div className="flex items-center gap-1.5 my-1.5">
                      <span className="font-extrabold text-2xl sm:text-3xl">
                        {carta.nomeCarta}
                      </span>
                      <Spade className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                    </div>
                    <span className="text-xs font-bold">
                      -{carta.eliminar} {carta.eliminar === 1 ? 'opção' : 'opções'}
                    </span>
                  </div>
                </motion.div>
              </motion.button>
            );
          })}
        </div>

        {cartaRevelada && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 pt-4 border-t border-amber-400/20 flex flex-col sm:flex-row items-center justify-between gap-3.5"
          >
            <div className="flex items-center gap-2 text-blue-100 text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />
              <span>
                A carta <strong className="text-amber-300">{cartaRevelada.nomeCarta}</strong> removerá{' '}
                <strong className="text-white">{cartaRevelada.eliminar}</strong>{' '}
                {cartaRevelada.eliminar === 1 ? 'alternativa errada' : 'alternativas erradas'}.
              </span>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => aoConfirmarCarta(cartaRevelada)}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-red-600 text-white font-bold text-sm tracking-tight transition"
            >
              Aplicar Carta
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export function ModalUniversitariosAoVivo({
  aberto,
  porcentagens = [0, 0, 0, 0],
  opcoesEliminadas = [],
  aoFechar,
}) {
  const [progressoVotacao, setProgressoVotacao] = useState(false);

  useEffect(() => {
    if (aberto) {
      setProgressoVotacao(false);
      const timer = setTimeout(() => {
        setProgressoVotacao(true);
      }, 220);
      return () => clearTimeout(timer);
    }
  }, [aberto]);

  if (!aberto) return null;

  const maiorPorcentagem = Math.max(...porcentagens);
  const indiceFavorito = porcentagens.indexOf(maiorPorcentagem);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="w-full max-w-xl studio-card-elevated rounded-3xl p-5 sm:p-8 relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-amber-400/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl gold-medallion flex items-center justify-center text-slate-950 shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-xl text-white tracking-tight">
                Consulta aos Universitários
              </h3>
              <p className="text-xs sm:text-sm text-blue-200/80">
                Votação da turma em tempo real
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={aoFechar}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-blue-100 border border-white/10 transition"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2.5 sm:gap-5 my-5 items-end h-52 px-2.5 sm:px-6 pt-5 pb-3 rounded-2xl bg-[#040B24]/70 border border-amber-400/25">
          {porcentagens.map((pct, idx) => {
            const eliminada = opcoesEliminadas.includes(idx);
            const ehFavorita = idx === indiceFavorito && !eliminada;

            return (
              <div key={LETRAS[idx]} className="flex flex-col items-center h-full justify-end">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + idx * 0.08 }}
                  className={`font-bold tabular-nums text-xs sm:text-sm mb-2 ${
                    ehFavorita ? 'text-amber-300' : 'text-blue-200'
                  }`}
                >
                  {eliminada ? '--' : `${pct}%`}
                </motion.span>

                <div className="w-full h-32 bg-white/5 rounded-xl p-1.5 flex items-end overflow-hidden border border-white/10">
                  <motion.div
                    initial={{ height: '0%' }}
                    animate={{ height: progressoVotacao && !eliminada ? `${Math.max(pct, 6)}%` : '4%' }}
                    transition={{
                      duration: 1.0,
                      delay: idx * 0.1,
                      type: 'spring',
                      stiffness: 130,
                      damping: 18,
                    }}
                    className={`w-full rounded-lg ${
                      ehFavorita
                        ? 'bg-gradient-to-t from-red-600 via-amber-500 to-yellow-300'
                        : 'bg-gradient-to-t from-blue-700 to-blue-400'
                    }`}
                  />
                </div>

                <span
                  className={`mt-2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                    ehFavorita
                      ? 'gold-medallion text-slate-950'
                      : 'bg-white/10 text-white'
                  }`}
                >
                  {LETRAS[idx]}
                </span>
              </div>
            );
          })}
        </div>

        <div className="p-3.5 rounded-2xl bg-[#040B24]/60 border border-amber-400/25 flex items-center gap-3 text-xs sm:text-sm text-blue-100 mb-5">
          <BarChart3 className="w-5 h-5 text-amber-400 shrink-0" />
          <span>
            Maioria dos votos (<strong className="tabular-nums text-amber-300">{maiorPorcentagem}%</strong>) na{' '}
            <strong className="text-white">Alternativa {LETRAS[indiceFavorito]}</strong>.
          </span>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={aoFechar}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-red-600 text-white font-bold text-sm tracking-tight transition"
        >
          Retornar à Questão
        </motion.button>
      </motion.div>
    </div>
  );
}
