import React from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

/**
 * Ilustração Vetorial 1: Baralho de Cartas Colorido
 */
function IconeBaralhoCartas({ desativado }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`w-10 h-10 sm:w-11 sm:h-11 shrink-0 transition ${desativado ? 'opacity-35 grayscale' : ''}`}
      fill="none"
    >
      {/* Carta de trás inclinada */}
      <rect
        x="8"
        y="9"
        width="20"
        height="28"
        rx="4"
        transform="rotate(-12 18 23)"
        fill="#1D4ED8"
        stroke="#FBBF24"
        strokeWidth="2"
      />
      {/* Carta da frente */}
      <rect
        x="18"
        y="9"
        width="22"
        height="30"
        rx="4"
        fill="#FFFBEB"
        stroke="#F59E0B"
        strokeWidth="2.2"
      />
      {/* Naipe de Espadas vermelho/dourado */}
      <path
        d="M29 17C26.5 20 23.5 22.5 23.5 25C23.5 26.8 24.9 28 26.5 28C27.5 28 28.3 27.5 28.8 26.8L27.8 30.5H30.2L29.2 26.8C29.7 27.5 30.5 28 31.5 28C33.1 28 34.5 26.8 34.5 25C34.5 22.5 31.5 20 29 17Z"
        fill="#DC2626"
      />
    </svg>
  );
}

/**
 * Ilustração Vetorial 2: Seta Dupla Animada (Pular)
 */
function IconePularAnimado({ desativado }) {
  return (
    <motion.svg
      viewBox="0 0 48 48"
      className={`w-10 h-10 sm:w-11 sm:h-11 shrink-0 ${desativado ? 'opacity-35 grayscale' : ''}`}
      fill="none"
      animate={desativado ? undefined : { x: [0, 3, 0] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle cx="24" cy="24" r="20" fill="#1E3A8A" stroke="#F59E0B" strokeWidth="2.2" />
      <path
        d="M14 16L23 24L14 32V16Z"
        fill="#FBBF24"
      />
      <path
        d="M25 16L34 24L25 32V16Z"
        fill="#F59E0B"
      />
      <rect x="35" y="16" width="2.8" height="16" rx="1.4" fill="#FFFFFF" />
    </motion.svg>
  );
}

/**
 * Ilustração Vetorial 3: Grupo de Estudantes com Placas (Universitários)
 */
function IconeUniversitariosPlacas({ desativado }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`w-10 h-10 sm:w-11 sm:h-11 shrink-0 ${desativado ? 'opacity-35 grayscale' : ''}`}
      fill="none"
    >
      {/* Placa esquerda */}
      <rect x="5" y="7" width="12" height="10" rx="2.5" fill="#FBBF24" stroke="#78350F" strokeWidth="1.5" />
      <path d="M9 12H13" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
      {/* Placa central */}
      <rect x="18" y="5" width="12" height="11" rx="2.5" fill="#10B981" stroke="#064E3B" strokeWidth="1.5" />
      <path d="M22 10.5H26" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      {/* Placa direita */}
      <rect x="31" y="7" width="12" height="10" rx="2.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1.5" />
      <path d="M35 12H39" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />

      {/* Cabeças dos 3 estudantes */}
      <circle cx="11" cy="25" r="4" fill="#FDE68A" />
      <circle cx="24" cy="24" r="4.5" fill="#FDE68A" />
      <circle cx="37" cy="25" r="4" fill="#FDE68A" />

      {/* Ombros coloridos */}
      <path d="M5 39C5 34.5 7.5 31.5 11 31.5C14.5 31.5 17 34.5 17 39" fill="#2563EB" />
      <path d="M31 39C31 34.5 33.5 31.5 37 31.5C40.5 31.5 43 34.5 43 39" fill="#2563EB" />
      <path d="M16.5 41C16.5 35.5 19.8 32 24 32C28.2 32 31.5 35.5 31.5 41" fill="#F59E0B" />
    </svg>
  );
}

/**
 * Ilustração Vetorial 4: Botão Octagonal Vermelho de Parar
 */
function IconePararVermelho() {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" fill="none">
      <polygon
        points="16,5 32,5 43,16 43,32 32,43 16,43 5,32 5,16"
        fill="#DC2626"
        stroke="#FCA5A5"
        strokeWidth="2.4"
      />
      <rect x="17" y="17" width="14" height="14" rx="2.5" fill="#FFFFFF" />
    </svg>
  );
}

export default function Lifelines({
  ajudas,
  perguntaFinal,
  desativado,
  aoUsarPulo,
  aoUsarCartas,
  aoUsarUniversitarios,
  aoAbrirParada,
  rotuloPremioParada,
}) {
  const bloqueado = perguntaFinal || desativado;

  const itensAjuda = [
    {
      id: 'cartas',
      titulo: 'Cartas',
      subtitulo: ajudas.cartas ? 'Elimina 1 a 3' : 'Já usada',
      disponivel: ajudas.cartas && !perguntaFinal,
      renderIcone: (inativo) => <IconeBaralhoCartas desativado={inativo} />,
      acao: aoUsarCartas,
    },
    {
      id: 'pular',
      titulo: 'Pular',
      subtitulo: ajudas.pular ? 'Trocar questão' : 'Já usado',
      disponivel: ajudas.pular && !perguntaFinal,
      renderIcone: (inativo) => <IconePularAnimado desativado={inativo} />,
      acao: aoUsarPulo,
    },
    {
      id: 'universitarios',
      titulo: 'Universitários',
      subtitulo: ajudas.universitarios ? 'Votação da turma' : 'Já usada',
      disponivel: ajudas.universitarios && !perguntaFinal,
      renderIcone: (inativo) => <IconeUniversitariosPlacas desativado={inativo} />,
      acao: aoUsarUniversitarios,
    },
  ];

  return (
    <div className="studio-card rounded-3xl p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 px-1">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
          Ajudas do Programa
        </span>

        {perguntaFinal ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-red-600/25 border border-red-400/50 text-red-200 text-[11px] font-semibold">
            <Lock className="w-3 h-3" />
            Pergunta Final: Ajudas Bloqueadas
          </span>
        ) : (
          <span className="text-[11px] text-blue-200/75 hidden sm:inline">
            Atalhos: <span className="text-amber-300 font-semibold">A-D</span> escolher •{' '}
            <span className="text-amber-300 font-semibold">Enter</span> confirmar •{' '}
            <span className="text-red-300 font-semibold">Esc</span> parar
          </span>
        )}
      </div>

      {/* Grid amplo para evitar qualquer corte de texto como "Universitá..." */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {itensAjuda.map((item) => {
          const inativo = bloqueado || !item.disponivel;

          return (
            <motion.button
              key={item.id}
              type="button"
              disabled={inativo}
              whileHover={!inativo ? { scale: 1.025, y: -2 } : {}}
              whileTap={!inativo ? { scale: 0.97 } : {}}
              onClick={item.acao}
              className={`flex flex-col items-center justify-center gap-2 p-3.5 sm:p-4 rounded-2xl border text-center transition ${
                inativo
                  ? 'bg-[#040B24]/45 border-white/10 text-blue-300/35 cursor-not-allowed'
                  : 'bg-gradient-to-b from-[#12338C]/85 to-[#081A4B]/90 hover:from-[#1A44B8]/90 hover:to-[#0C2569] border-amber-400/55 hover:border-amber-300 text-white shadow-lg'
              }`}
            >
              {item.renderIcone(inativo)}
              <div className="w-full">
                <span className="block font-bold text-xs sm:text-sm leading-tight">
                  {item.titulo}
                </span>
                <span className="block text-[11px] text-blue-200/80 mt-0.5">
                  {item.subtitulo}
                </span>
              </div>
            </motion.button>
          );
        })}

        {/* Botão Vermelho de Parar */}
        <motion.button
          type="button"
          disabled={desativado}
          whileHover={!desativado ? { scale: 1.025, y: -2 } : {}}
          whileTap={!desativado ? { scale: 0.97 } : {}}
          onClick={aoAbrirParada}
          className="flex flex-col items-center justify-center gap-2 p-3.5 sm:p-4 rounded-2xl border-2 border-red-400/75 hover:border-red-300 bg-gradient-to-b from-red-600/85 to-red-800/90 hover:from-red-500 hover:to-red-700 text-white text-center transition disabled:opacity-40 shadow-lg"
        >
          <IconePararVermelho />
          <div className="w-full">
            <span className="block font-extrabold text-xs sm:text-sm leading-tight uppercase tracking-wide">
              Parar
            </span>
            <span className="block tabular-nums text-[11px] text-red-100 mt-0.5 font-semibold">
              Levar {rotuloPremioParada}
            </span>
          </div>
        </motion.button>
      </div>
    </div>
  );
}
