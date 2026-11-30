import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  User,
  Hash,
  AlertCircle,
  Trophy,
  Loader2,
  Zap,
  BookOpen,
} from 'lucide-react';
import Leaderboard from './Leaderboard.jsx';
import TiltCard from './TiltCard.jsx';

export default function StartScreen({
  aoIniciarJogo,
  aoAbrirModalRanking,
  aoAbrirTutorial,
  registrando = false,
  erroExterno = '',
  ranking,
  fonteRanking,
  carregandoRanking,
  aoAtualizarRanking,
  jogadorInicial,
}) {
  const [nomeJogador, setNomeJogador] = useState(jogadorInicial?.nome || '');
  const [matriculaJogador, setMatriculaJogador] = useState(
    jogadorInicial?.matricula && jogadorInicial.matricula !== 'SEM_MATRICULA' && jogadorInicial.matricula !== 'VIP'
      ? jogadorInicial.matricula
      : ''
  );
  const [erroLocal, setErroLocal] = useState('');

  useEffect(() => {
    if (erroExterno) {
      setErroLocal(erroExterno);
    }
  }, [erroExterno]);

  const manipularEntradaNoPalco = (e) => {
    e.preventDefault();
    if (registrando) return;

    const nomeLimpo = nomeJogador.trim();
    const matriculaLimpa = matriculaJogador.trim();

    if (nomeLimpo.length < 2) {
      setErroLocal('Informe seu Nome para entrar no jogo.');
      return;
    }

    setErroLocal('');
    aoIniciarJogo({
      nome: nomeLimpo,
      matricula: matriculaLimpa,
      ehModoDemo: false,
    });
  };

  const iniciarModoDemo = () => {
    if (registrando) return;
    setErroLocal('');
    aoIniciarJogo({
      nome: nomeJogador.trim() || 'Convidado Demo',
      matricula: 'DEMO',
      ehModoDemo: true,
    });
  };

  const erroExibido = erroLocal || erroExterno;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.985, y: -12 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative z-10 w-full max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10"
    >
      {/* Logotipo Oficial /logo-oficial.png centralizado no topo */}
      <div className="flex flex-col items-center text-center mb-7 sm:mb-10">
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative mb-4"
        >
          <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-r from-amber-500/30 via-red-600/20 to-amber-500/30 blur-2xl" />
          <img
            src="/logo-oficial.png"
            alt="Show do Milhão — Inglês Técnico"
            className="relative w-56 sm:w-72 md:w-80 h-auto object-contain mx-auto drop-shadow-[0_10px_28px_rgba(245,158,11,0.45)]"
          />
        </motion.div>

        <p className="text-xs sm:text-base text-blue-100/90 max-w-xl leading-relaxed px-2">
          Show do Milhão — <strong className="text-amber-400">Inglês Técnico</strong> • Prêmio máximo de{' '}
          <span className="text-amber-300 font-bold tabular-nums">R$ 1.000.000</span>
        </p>
      </div>

      {/* Grid Principal: Cadastro Limpo (7 col) + Ranking & Pódio (5 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-start">
        <div className="lg:col-span-7 min-w-0">
          <TiltCard maxTilt={3.0}>
            <div className="studio-card-elevated rounded-3xl p-5 sm:p-8 relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-amber-400/20">
                <div>
                  <h2 className="font-bold text-lg sm:text-xl text-white tracking-tight">
                    Identificação do Jogador
                  </h2>
                  <p className="text-xs sm:text-sm text-blue-200/80">
                    Entre com seu nome para disputar e salvar seu recorde no ranking
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={aoAbrirTutorial}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/60 text-amber-200 font-bold text-xs transition"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                    Como Jogar (Tutorial)
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={aoAbrirModalRanking}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs transition"
                  >
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    Ranking
                  </motion.button>
                </div>
              </div>

              <form onSubmit={manipularEntradaNoPalco} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-7">
                    <label
                      htmlFor="nomeJogadorInput"
                      className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-2"
                    >
                      Nome do Jogador <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="nomeJogadorInput"
                        type="text"
                        value={nomeJogador}
                        onChange={(e) => {
                          setNomeJogador(e.target.value);
                          if (erroLocal) setErroLocal('');
                        }}
                        placeholder="Ex: Gabriel Silva"
                        maxLength={50}
                        disabled={registrando}
                        className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-[#040B24]/85 border border-amber-400/35 focus:border-amber-400 focus:outline-none text-white placeholder-blue-300/40 font-medium text-sm transition"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-5">
                    <label
                      htmlFor="matriculaInput"
                      className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-2"
                    >
                      Matrícula <span className="text-blue-300/60 font-normal">(opcional)</span>
                    </label>
                    <div className="relative">
                      <Hash className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="matriculaInput"
                        type="text"
                        value={matriculaJogador}
                        onChange={(e) => {
                          setMatriculaJogador(e.target.value);
                          if (erroLocal) setErroLocal('');
                        }}
                        placeholder="Ex: 202410123"
                        maxLength={20}
                        disabled={registrando}
                        className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-[#040B24]/85 border border-amber-400/35 focus:border-amber-400 focus:outline-none text-white placeholder-blue-300/40 font-medium text-sm tabular-nums transition"
                      />
                    </div>
                  </div>
                </div>

                {erroExibido && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-red-600/25 border border-red-400/60 text-red-100 text-xs sm:text-sm font-medium"
                  >
                    <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
                    <span>{erroExibido}</span>
                  </motion.div>
                )}

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <motion.button
                    type="submit"
                    disabled={registrando}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative overflow-hidden flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-red-600 hover:from-amber-300 hover:to-red-500 text-white font-extrabold text-sm sm:text-base tracking-tight shadow-[0_12px_32px_-8px_rgba(245,158,11,0.55)] border border-yellow-200/60 flex items-center justify-center gap-2.5 transition disabled:opacity-60"
                  >
                    <span className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 animate-shimmer" />
                    {registrando ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin relative z-10" />
                        <span className="relative z-10">Verificando...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-white relative z-10" />
                        <span className="relative z-10">Jogar Agora</span>
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    disabled={registrando}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={iniciarModoDemo}
                    title="Testar rapidamente sem salvar no ranking"
                    className="py-4 px-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-blue-100 hover:text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition shrink-0"
                  >
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>Modo Demo</span>
                  </motion.button>
                </div>
              </form>
            </div>
          </TiltCard>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <TiltCard maxTilt={3.0}>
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
