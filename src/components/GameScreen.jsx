import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  XCircle,
  BookOpen,
  Trophy,
  Volume2,
  VolumeX,
  Loader2,
  Layers,
  Mic,
  MicOff,
} from 'lucide-react';
import PrizeLadder from './PrizeLadder.jsx';
import Lifelines from './Lifelines.jsx';
import HostBubble from './HostBubble.jsx';
import AnimatedMoney from './AnimatedMoney.jsx';
import TiltCard from './TiltCard.jsx';
import {
  ModalCartasInterativo,
  ModalUniversitariosAoVivo,
} from './InteractiveLifelineModals.jsx';
import { PRIZE_LADDER } from '../data/questions.js';
import { formatarMoeda } from './Leaderboard.jsx';
import sound from '../utils/sound.js';

const LETRAS_OPCOES = ['A', 'B', 'C', 'D'];

export default function GameScreen({
  jogador,
  nivelAtual,
  questao,
  ajudas,
  opcoesEliminadas,
  resultadoUniversitarios,
  foiPulada,
  semSom,
  vozAtiva,
  aoAlternarSom,
  aoAlternarVoz,
  aoAbrirModalRanking,
  aoUsarPulo,
  aoAplicarCartaEscolhida,
  aoUsarUniversitarios,
  aoConfirmarResposta,
  aoPararJogo,
  aoAvancarQuestao,
}) {
  const [opcaoSelecionada, setOpcaoSelecionada] = useState(null);
  const [confirmandoResposta, setConfirmandoResposta] = useState(false);
  const [confirmandoParada, setConfirmandoParada] = useState(false);
  const [emSuspense, setEmSuspense] = useState(false);
  const [resultadoRevelado, setResultadoRevelado] = useState(null);

  const [modalCartasAberto, setModalCartasAberto] = useState(false);
  const [modalUniversitariosAberto, setModalUniversitariosAberto] = useState(false);

  const degrauAtual =
    PRIZE_LADDER.find((s) => s.level === nivelAtual) || PRIZE_LADDER[0];

  useEffect(() => {
    setOpcaoSelecionada(null);
    setConfirmandoResposta(false);
    setConfirmandoParada(false);
    setEmSuspense(false);
    setResultadoRevelado(null);
  }, [questao.id, nivelAtual]);

  const dispararConfetes = useCallback((ehMilhao = false) => {
    try {
      confetti({
        particleCount: ehMilhao ? 150 : 75,
        spread: ehMilhao ? 100 : 75,
        origin: { y: 0.58 },
        colors: ['#F59E0B', '#FBBF24', '#DC2626', '#10B981', '#FEF08A'],
      });
    } catch {
      // Ignorar caso canvas não suportado
    }
  }, []);

  const selecionarAlternativa = useCallback(
    (indice) => {
      if (resultadoRevelado || emSuspense || opcoesEliminadas.includes(indice)) return;
      sound.playSelect();
      setOpcaoSelecionada(indice);
      setConfirmandoResposta(true);
      setConfirmandoParada(false);
    },
    [resultadoRevelado, emSuspense, opcoesEliminadas]
  );

  const travarRespostaComSuspense = useCallback(() => {
    if (opcaoSelecionada === null || resultadoRevelado || emSuspense) return;
    setConfirmandoResposta(false);
    setEmSuspense(true);
    sound.playDrumrollSuspense();

    setTimeout(() => {
      const acertou = opcaoSelecionada === questao.correctAnswer;
      setEmSuspense(false);
      setResultadoRevelado({
        acertou,
        indiceEscolhido: opcaoSelecionada,
      });
      aoConfirmarResposta(acertou);

      if (acertou) {
        if (nivelAtual === 10) {
          dispararConfetes(true);
        } else if (degrauAtual.isMilestone) {
          dispararConfetes(false);
        }
      }
    }, 1200);
  }, [
    opcaoSelecionada,
    resultadoRevelado,
    emSuspense,
    questao.correctAnswer,
    aoConfirmarResposta,
    nivelAtual,
    degrauAtual.isMilestone,
    dispararConfetes,
  ]);

  const prosseguirAposExplicacao = useCallback(() => {
    if (!resultadoRevelado) return;
    const acertou = resultadoRevelado.acertou;
    setOpcaoSelecionada(null);
    setConfirmandoResposta(false);
    setResultadoRevelado(null);
    aoAvancarQuestao(acertou);
  }, [resultadoRevelado, aoAvancarQuestao]);

  useEffect(() => {
    const manipularTeclado = (e) => {
      if (modalCartasAberto || modalUniversitariosAberto) {
        if (e.key === 'Escape') {
          setModalCartasAberto(false);
          setModalUniversitariosAberto(false);
        }
        return;
      }

      const tecla = e.key.toUpperCase();

      if (!resultadoRevelado && !emSuspense) {
        if (tecla === 'A' || tecla === '1') selecionarAlternativa(0);
        if (tecla === 'B' || tecla === '2') selecionarAlternativa(1);
        if (tecla === 'C' || tecla === '3') selecionarAlternativa(2);
        if (tecla === 'D' || tecla === '4') selecionarAlternativa(3);

        if (e.key === 'Enter' && confirmandoResposta && opcaoSelecionada !== null) {
          e.preventDefault();
          travarRespostaComSuspense();
        }

        if (e.key === 'Escape') {
          e.preventDefault();
          setConfirmandoParada((ant) => !ant);
          setConfirmandoResposta(false);
        }
      } else if (resultadoRevelado && e.key === 'Enter') {
        e.preventDefault();
        prosseguirAposExplicacao();
      }
    };

    window.addEventListener('keydown', manipularTeclado);
    return () => window.removeEventListener('keydown', manipularTeclado);
  }, [
    modalCartasAberto,
    modalUniversitariosAberto,
    resultadoRevelado,
    emSuspense,
    confirmandoResposta,
    opcaoSelecionada,
    selecionarAlternativa,
    travarRespostaComSuspense,
    prosseguirAposExplicacao,
  ]);

  const CURIOSIDADES_PALCO = useMemo(
    () => [
      'Dica de ouro: em programação, listas em Python sempre começam no índice zero!',
      'Curiosidade rápida: palavras como fast e hard são invariáveis e nunca ganham -ly!',
      'Fique atento: em sites falamos dot (.com), mas em decimais falamos point (3.14)!',
      'A Professora Danielle Santos está de olho nessa jogada! Mostra o que você aprendeu!',
      'A responsabilidade está aumentando! Leia com calma e lembre dos tempos verbais!',
      'Quem sabe faz ao vivo! Se bater a dúvida, lembre que você ainda tem ajudas!',
    ],
    []
  );

  // Bordões clássicos + comentários e curiosidades no meio do jogo
  const falaApresentador = useMemo(() => {
    if (emSuspense) {
      return {
        humor: 'suspense',
        evento: 'confirmando',
        texto: `Atenção, ${jogador.nome}... Vamos conferir a letra ${LETRAS_OPCOES[opcaoSelecionada]}!`,
      };
    }
    if (resultadoRevelado) {
      if (resultadoRevelado.acertou) {
        if (nivelAtual === 10) {
          return {
            humor: 'milhao',
            evento: 'milhao',
            texto: `Certa resposta! Ma ôe! ${jogador.nome}, você acaba de ganhar um milhão de reais!`,
          };
        }
        if (degrauAtual.isMilestone) {
          return {
            humor: 'acerto',
            evento: 'porto_seguro',
            texto: `Certa resposta! Ma ôe! Porto Seguro de ${degrauAtual.label} garantido!`,
          };
        }
        return {
          humor: 'acerto',
          evento: 'acerto',
          texto: `Certa resposta! Ma ôe! Vamos para a próxima pergunta!`,
        };
      }
      return {
        humor: 'erro',
        evento: 'erro',
        texto: `Que pena, você errou! Veja a explicação abaixo para não esquecer mais.`,
      };
    }
    if (confirmandoParada) {
      return {
        humor: 'suspense',
        evento: 'parar',
        texto: `Vai parar ou vai continuar? Parando agora você leva ${formatarMoeda(degrauAtual.stopPrize)}!`,
      };
    }
    if (confirmandoResposta && opcaoSelecionada !== null) {
      return {
        humor: 'suspense',
        evento: 'suspense',
        texto: `Você está certo disso? Posso perguntar na letra ${LETRAS_OPCOES[opcaoSelecionada]}?`,
      };
    }
    if (foiPulada) {
      return {
        humor: 'normal',
        evento: 'pular',
        texto: `Pulou a pergunta! Aí vai uma nova questão valendo ${degrauAtual.label}!`,
      };
    }
    if (nivelAtual === 1) {
      return {
        humor: 'normal',
        evento: 'abertura',
        texto: `Quem quer dinheiro?! Valendo ${degrauAtual.label}, aí vai a primeira pergunta!`,
      };
    }
    if (nivelAtual === 10) {
      return {
        humor: 'milhao',
        evento: 'pergunta_milhao',
        texto: `É agora ou nunca! Chegou a pergunta de R$ 1.000.000, sem ajudas! Vai encarar?`,
      };
    }
    // Nos níveis pares (2, 4, 6, 8), solta um comentário / curiosidade antes da leitura da pergunta!
    if (nivelAtual % 2 === 0) {
      const curiosidade = CURIOSIDADES_PALCO[(nivelAtual / 2 - 1) % CURIOSIDADES_PALCO.length];
      return {
        humor: 'normal',
        evento: 'comentario',
        texto: `${curiosidade} (Valendo ${degrauAtual.label})`,
      };
    }
    return {
      humor: 'normal',
      evento: 'proxima',
      texto: `Quem quer dinheiro?! Valendo ${degrauAtual.label}, atenção na pergunta número ${nivelAtual}!`,
    };
  }, [
    emSuspense,
    resultadoRevelado,
    confirmandoParada,
    confirmandoResposta,
    opcaoSelecionada,
    foiPulada,
    nivelAtual,
    degrauAtual,
    jogador.nome,
    CURIOSIDADES_PALCO,
  ]);

  // Narra via banco expandido de MP3 (boas-vindas com nome + bordão/curiosidade + leitura da pergunta)
  useEffect(() => {
    sound.speakHost(
      falaApresentador.texto,
      falaApresentador.humor,
      falaApresentador.evento,
      questao.id,
      questao.question,
      falaApresentador.evento === 'abertura' ? jogador.nome : null
    );
  }, [
    falaApresentador.texto,
    falaApresentador.humor,
    falaApresentador.evento,
    questao.id,
    questao.question,
    jogador.nome,
    vozAtiva,
    semSom,
  ]);

  // Limpa narração ao sair da tela do jogo
  useEffect(() => {
    return () => sound.stopSpeech();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.985, y: -10 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative z-10 w-full max-w-6xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6"
    >
      {/* Cabeçalho Compacto com /logo-oficial.png + Jogador + Controles de Voz e Som */}
      <div className="studio-card rounded-2xl sm:rounded-3xl px-3.5 py-2.5 sm:px-5 sm:py-3 mb-3 sm:mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/logo-oficial.png"
            alt="Show do Milhão"
            className="w-20 sm:w-28 h-auto object-contain shrink-0 drop-shadow-[0_4px_12px_rgba(245,158,11,0.35)]"
          />
          <div className="h-7 w-px bg-amber-400/25 hidden sm:block shrink-0" />
          <div className="min-w-0">
            <span className="font-bold text-xs sm:text-sm text-white block truncate">
              {jogador.nome}
            </span>
            <p className="text-[11px] text-amber-300/85 truncate">
              Pergunta {nivelAtual} de 10
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="hidden md:flex px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-amber-500/20 to-red-600/15 border border-amber-400/50 items-center gap-2">
            <span className="w-5 h-5 rounded-full gold-medallion flex items-center justify-center font-bold text-[11px] text-slate-950">
              $
            </span>
            <AnimatedMoney
              value={degrauAtual.prize}
              className="font-bold text-sm text-amber-300"
            />
          </div>

          {/* Botão Ligar/Desligar Voz do Apresentador */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={aoAlternarVoz}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-semibold transition ${
              vozAtiva && !semSom
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                : 'bg-white/10 border-white/15 text-blue-200/70'
            }`}
            title={vozAtiva ? 'Desligar Voz do Apresentador' : 'Ligar Voz do Apresentador'}
          >
            {vozAtiva && !semSom ? (
              <Mic className="w-4 h-4 text-amber-400" />
            ) : (
              <MicOff className="w-4 h-4 text-red-400" />
            )}
            <span className="hidden sm:inline">
              {vozAtiva && !semSom ? 'Voz On' : 'Voz Off'}
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={aoAbrirModalRanking}
            className="p-2 sm:p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-amber-400/35 text-amber-300 transition"
            title="Ver Ranking"
          >
            <Trophy className="w-4 h-4" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={aoAlternarSom}
            className="p-2 sm:p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-amber-400/35 text-amber-200 transition"
            title={semSom ? 'Ativar Efeitos Sonoros' : 'Silenciar Áudio'}
          >
            {semSom ? (
              <VolumeX className="w-4 h-4 text-red-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-amber-300" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Escada de Prêmios Compacta no Topo para Mobile */}
      <div className="mb-3 sm:mb-4 lg:hidden">
        <PrizeLadder currentLevel={nivelAtual} variant="mobile" />
      </div>

      {/* Balão do Apresentador */}
      <div className="mb-4 sm:mb-5">
        <HostBubble
          mensagem={falaApresentador.texto}
          humor={falaApresentador.humor}
          nomeJogador={jogador.nome}
        />
      </div>

      {/* Layout Limpo: Pergunta + 4 Alternativas + Ajudas (8 col) | Escada de Prêmios (4 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        <div className="lg:col-span-8 min-w-0 space-y-4 sm:space-y-5">
          {/* Card Limpo da Pergunta em Inglês */}
          <AnimatePresence mode="wait">
            <motion.div
              key={questao.id}
              initial={{ opacity: 0, scale: 0.985, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.985, y: -8 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <TiltCard maxTilt={2.5}>
                <div className="studio-card-elevated rounded-3xl p-5 sm:p-8 relative overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-[11px] sm:text-xs font-bold">
                      <Layers className="w-3.5 h-3.5 shrink-0" />
                      <span>{questao.category}</span>
                    </span>

                    {foiPulada && (
                      <span className="px-2.5 py-0.5 rounded-full bg-red-600/25 border border-red-400/50 text-red-200 text-[11px] font-bold">
                        Questão Reserva
                      </span>
                    )}
                  </div>

                  <h2 className="font-bold text-lg sm:text-2xl text-white leading-snug tracking-tight">
                    {questao.question}
                  </h2>
                </div>
              </TiltCard>
            </motion.div>
          </AnimatePresence>

          {/* 4 Alternativas Limpas (A, B, C, D) */}
          <motion.div
            key={`opcoes-${questao.id}`}
            initial="oculto"
            animate="visivel"
            variants={{
              oculto: { opacity: 0 },
              visivel: {
                opacity: 1,
                transition: { staggerChildren: 0.07 },
              },
            }}
            className="space-y-2.5 sm:space-y-3"
          >
            {questao.options.map((textoOpcao, idx) => {
              const eliminada = opcoesEliminadas.includes(idx);
              const selecionada = opcaoSelecionada === idx;
              const opcaoCorreta = idx === questao.correctAnswer;
              const textoLimpo = textoOpcao.replace(/^[A-D]\)\s*/, '');

              let estiloPilula =
                'bg-gradient-to-r from-[#0E2B7A] to-[#081A4B] hover:from-[#163B9E] hover:to-[#0C2569] border-2 border-amber-400/80 hover:border-amber-300 text-white shadow-[0_8px_22px_-6px_rgba(0,0,0,0.75)]';
              let estiloMedalhao = 'gold-medallion text-slate-950';

              if (eliminada) {
                estiloPilula =
                  'bg-[#050D29]/50 border border-white/10 text-blue-300/30 line-through cursor-not-allowed opacity-40';
                estiloMedalhao = 'bg-white/10 text-blue-300/30';
              } else if (emSuspense && selecionada) {
                estiloPilula =
                  'bg-gradient-to-r from-orange-500 via-red-600 to-amber-500 border-2 border-yellow-200 text-white shadow-[0_0_28px_rgba(220,38,38,0.65)] animate-pulse';
                estiloMedalhao = 'bg-slate-950 text-amber-400';
              } else if (resultadoRevelado) {
                if (opcaoCorreta) {
                  estiloPilula =
                    'bg-gradient-to-r from-emerald-600 to-emerald-500 border-2 border-emerald-200 text-white shadow-[0_0_26px_rgba(16,185,129,0.55)]';
                  estiloMedalhao = 'bg-white text-emerald-700';
                } else if (selecionada && !resultadoRevelado.acertou) {
                  estiloPilula =
                    'bg-gradient-to-r from-red-700 to-red-600 border-2 border-red-200 text-white shadow-[0_0_26px_rgba(220,38,38,0.55)]';
                  estiloMedalhao = 'bg-white text-red-700';
                }
              } else if (selecionada) {
                estiloPilula =
                  'bg-gradient-to-r from-orange-500 via-red-600 to-amber-500 border-2 border-yellow-200 text-white shadow-[0_0_24px_rgba(245,158,11,0.55)] animate-pulse';
                estiloMedalhao = 'bg-slate-950 text-amber-400';
              }

              return (
                <motion.button
                  key={idx}
                  type="button"
                  disabled={eliminada || Boolean(resultadoRevelado) || emSuspense}
                  variants={{
                    oculto: { opacity: 0, x: -12 },
                    visivel: {
                      opacity: 1,
                      x: 0,
                      transition: { type: 'spring', stiffness: 280, damping: 24 },
                    },
                  }}
                  whileHover={
                    !eliminada && !resultadoRevelado && !emSuspense
                      ? { scale: 1.015, x: 4 }
                      : {}
                  }
                  whileTap={
                    !eliminada && !resultadoRevelado && !emSuspense
                      ? { scale: 0.98 }
                      : {}
                  }
                  onClick={() => selecionarAlternativa(idx)}
                  className={`w-full text-left px-3.5 py-3 sm:px-5 sm:py-3.5 rounded-full transition-colors flex items-center justify-between gap-3 sm:gap-4 ${estiloPilula}`}
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    <span
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full font-extrabold text-sm sm:text-base flex items-center justify-center shrink-0 transition ${estiloMedalhao}`}
                    >
                      {LETRAS_OPCOES[idx]}
                    </span>
                    <span className="font-bold text-[13px] sm:text-base leading-snug break-words">
                      {textoLimpo}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 pr-1">
                    {resultadoUniversitarios && !eliminada && (
                      <span className="px-2.5 py-0.5 rounded-full tabular-nums font-bold text-[11px] sm:text-xs bg-black/45 border border-amber-400/50 text-amber-300">
                        {resultadoUniversitarios[idx]}%
                      </span>
                    )}

                    {emSuspense && selecionada && (
                      <Loader2 className="w-5 h-5 animate-spin text-white shrink-0" />
                    )}
                    {resultadoRevelado && opcaoCorreta && (
                      <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
                    )}
                    {resultadoRevelado && selecionada && !opcaoCorreta && (
                      <XCircle className="w-5 h-5 text-white shrink-0" />
                    )}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Barra de Confirmação */}
          <AnimatePresence>
            {confirmandoResposta && !resultadoRevelado && !emSuspense && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="studio-card-elevated border-orange-500/70 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3.5"
              >
                <div className="text-center sm:text-left">
                  <h4 className="font-extrabold text-sm sm:text-base text-amber-300 tracking-tight">
                    Você está certo disso? Posso perguntar?
                  </h4>
                  <p className="text-xs text-blue-100/80">
                    Alternativa <strong className="text-white">{LETRAS_OPCOES[opcaoSelecionada]}</strong> selecionada
                  </p>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setConfirmandoResposta(false);
                      setOpcaoSelecionada(null);
                    }}
                    className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 text-blue-100 border border-white/15 font-semibold text-xs uppercase"
                  >
                    Alterar
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={travarRespostaComSuspense}
                    className="flex-1 sm:flex-initial px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-red-600 text-white font-extrabold text-xs sm:text-sm tracking-tight shadow-lg border border-yellow-200/50"
                  >
                    Confirmar Resposta
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Confirmação de Parada */}
          <AnimatePresence>
            {confirmandoParada && !resultadoRevelado && !emSuspense && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="studio-card-elevated border-red-500/60 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3.5"
              >
                <div className="text-center sm:text-left">
                  <h4 className="font-bold text-sm sm:text-base text-amber-300 tracking-tight">
                    Parar agora e garantir{' '}
                    <span className="tabular-nums">{formatarMoeda(degrauAtual.stopPrize)}</span>?
                  </h4>
                  <p className="text-xs text-blue-100/80">
                    Em caso de erro, o prêmio cai para{' '}
                    <span className="tabular-nums text-white font-semibold">
                      {formatarMoeda(degrauAtual.wrongPrize)}
                    </span>
                    .
                  </p>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setConfirmandoParada(false)}
                    className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 text-blue-100 border border-white/15 font-semibold text-xs uppercase"
                  >
                    Continuar
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => aoPararJogo(degrauAtual.stopPrize)}
                    className="flex-1 sm:flex-initial px-5 py-2.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider"
                  >
                    Confirmar Parada
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Card Didático Pós-Resposta */}
          <AnimatePresence>
            {resultadoRevelado && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className={`studio-card-elevated rounded-3xl p-5 sm:p-6 ${
                  resultadoRevelado.acertou
                    ? 'border-emerald-400/70'
                    : 'border-red-400/70'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 pb-4 mb-4 border-b border-white/15">
                  <div className="flex items-center gap-3">
                    {resultadoRevelado.acertou ? (
                      <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-7 h-7 text-red-400 shrink-0" />
                    )}
                    <div>
                      <h4 className="font-bold text-base sm:text-lg text-white tracking-tight">
                        {resultadoRevelado.acertou
                          ? nivelAtual === 10
                            ? 'Vitória Máxima: R$ 1.000.000'
                            : `Certa resposta — ${degrauAtual.label} garantidos`
                          : 'Resposta Incorreta'}
                      </h4>
                      <span className="text-xs text-blue-200/80">
                        Pressione Enter para continuar
                      </span>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={prosseguirAposExplicacao}
                    className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-red-600 text-white font-extrabold text-xs sm:text-sm tracking-tight shrink-0 border border-yellow-200/50 transition"
                  >
                    {resultadoRevelado.acertou
                      ? nivelAtual === 10
                        ? 'Receber Prêmio →'
                        : 'Próxima Pergunta →'
                      : 'Ver Resultado Final →'}
                  </motion.button>
                </div>

                <div className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed">
                  <BookOpen className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-amber-300 uppercase tracking-wider text-[11px] block mb-1">
                      Explicação Gramatical
                    </span>
                    <p className="text-blue-50">{questao.explanation}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Painel de Ajudas Redesenhado */}
          <Lifelines
            ajudas={ajudas}
            perguntaFinal={nivelAtual === 10}
            desativado={Boolean(resultadoRevelado) || emSuspense}
            aoUsarPulo={aoUsarPulo}
            aoUsarCartas={() => {
              sound.playLifeline();
              sound.speakHost('Escolha uma carta na mesa!', 'normal', 'cartas');
              setModalCartasAberto(true);
            }}
            aoUsarUniversitarios={() => {
              aoUsarUniversitarios();
              sound.speakHost('Vamos consultar os universitários!', 'normal', 'universitarios');
              setModalUniversitariosAberto(true);
            }}
            aoAbrirParada={() => {
              setConfirmandoParada(true);
              setConfirmandoResposta(false);
            }}
            rotuloPremioParada={formatarMoeda(degrauAtual.stopPrize)}
          />
        </div>

        {/* Escada de Prêmios à Direita */}
        <div className="lg:col-span-4 min-w-0">
          <PrizeLadder currentLevel={nivelAtual} variant="desktop" />
        </div>
      </div>

      <ModalCartasInterativo
        aberto={modalCartasAberto}
        aoFechar={() => setModalCartasAberto(false)}
        aoConfirmarCarta={(carta) => {
          aoAplicarCartaEscolhida(carta);
          setModalCartasAberto(false);
        }}
      />

      <ModalUniversitariosAoVivo
        aberto={modalUniversitariosAberto}
        porcentagens={resultadoUniversitarios || [25, 25, 25, 25]}
        opcoesEliminadas={opcoesEliminadas}
        aoFechar={() => setModalUniversitariosAberto(false)}
      />
    </motion.div>
  );
}
