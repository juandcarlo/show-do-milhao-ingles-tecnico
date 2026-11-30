import React, { useEffect, useState, useRef } from 'react';

const formatadorBRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});

/**
 * Contagem Progressiva de Dinheiro em Plus Jakarta Sans com tabular-nums
 * (mantendo JetBrains Mono reservada exclusivamente para blocos de código).
 */
export default function AnimatedMoney({ value = 0, duration = 650, className = '' }) {
  const [valorExibido, setValorExibido] = useState(value);
  const valorAnteriorRef = useRef(value);

  useEffect(() => {
    const inicio = valorAnteriorRef.current;
    const fim = Number(value) || 0;

    if (inicio === fim) {
      setValorExibido(fim);
      return;
    }

    let frameId = null;
    const tempoInicial = performance.now();

    const animar = (agora) => {
      const decorrido = agora - tempoInicial;
      const progresso = Math.min(decorrido / duration, 1);
      const suavizado = 1 - Math.pow(1 - progresso, 3);
      const atual = Math.round(inicio + (fim - inicio) * suavizado);

      setValorExibido(atual);

      if (progresso < 1) {
        frameId = requestAnimationFrame(animar);
      } else {
        valorAnteriorRef.current = fim;
      }
    };

    frameId = requestAnimationFrame(animar);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      valorAnteriorRef.current = fim;
    };
  }, [value, duration]);

  return (
    <span className={`font-sans tabular-nums ${className}`}>
      {formatadorBRL.format(valorExibido)}
    </span>
  );
}
