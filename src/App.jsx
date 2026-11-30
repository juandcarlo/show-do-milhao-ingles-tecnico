import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import StartScreen from './components/StartScreen.jsx';
import GameScreen from './components/GameScreen.jsx';
import EndScreen from './components/EndScreen.jsx';
import RankingModal from './components/RankingModal.jsx';
import TutorialModal from './components/TutorialModal.jsx';
import Stage3D from './components/Stage3D.jsx';
import StudioSpotlight from './components/StudioSpotlight.jsx';
import {
  PERGUNTAS_PRINCIPAIS,
  PERGUNTAS_RESERVA,
  PRIZE_LADDER,
  sortearPerguntasPartida,
} from './data/questions.js';
import {
  buscarRankingTop10,
  registrarJogadorNoRanking,
  salvarResultadoPartida,
  assinarRankingTempoReal,
  obterJogadorSalvo,
  salvarJogadorLogado,
} from './lib/supabase.js';
import sound from './utils/sound.js';

const CHAVE_TUTORIAL_VISTO = 'show_milhao_tutorial_visto_v1';

export default function App() {
  const [tela, setTela] = useState('inicio');
  const [jogador, setJogador] = useState(
    () =>
      obterJogadorSalvo() || {
        nome: '',
        matricula: '',
        ehModoDemo: false,
      }
  );
  const [idSessao, setIdSessao] = useState(null);
  const [recordeAnterior, setRecordeAnterior] = useState(0);
  const [registrando, setRegistrando] = useState(false);
  const [erroRegistro, setErroRegistro] = useState('');

  const [semSom, setSemSom] = useState(false);
  const [vozAtiva, setVozAtiva] = useState(true);
  const [modalRankingAberto, setModalRankingAberto] = useState(false);
  const [tutorialAberto, setTutorialAberto] = useState(false);

  const [nivelAtual, setNivelAtual] = useState(1);
  const [questoesAtivas, setQuestoesAtivas] = useState(PERGUNTAS_PRINCIPAIS);
  const [questoesReserva, setQuestoesReserva] = useState(PERGUNTAS_RESERVA);
  const [indiceReserva, setIndiceReserva] = useState(0);
  const [foiPulada, setFoiPulada] = useState(false);

  const [ajudas, setAjudas] = useState({
    pular: true,
    cartas: true,
    universitarios: true,
  });

  const [opcoesEliminadas, setOpcoesEliminadas] = useState([]);
  const [resultadoCartas, setResultadoCartas] = useState(null);
  const [resultadoUniversitarios, setResultadoUniversitarios] = useState(null);

  const [pontuacaoFinal, setPontuacaoFinal] = useState(0);
  const [questoesRespondidas, setQuestoesRespondidas] = useState(0);
  const [statusResultado, setStatusResultado] = useState('stopped');
  const [statusSalvamento, setStatusSalvamento] = useState({
    salvo: false,
    fonte: 'local',
  });

  const [ranking, setRanking] = useState([]);
  const [fonteRanking, setFonteRanking] = useState('local');
  const [carregandoRanking, setCarregandoRanking] = useState(false);

  // Abre o tutorial interativo automaticamente na primeira visita
  useEffect(() => {
    try {
      const jaViu = localStorage.getItem(CHAVE_TUTORIAL_VISTO);
      if (!jaViu) {
        setTutorialAberto(true);
        localStorage.setItem(CHAVE_TUTORIAL_VISTO, 'true');
      }
    } catch {
      // Ignorar caso localStorage bloqueado
    }
  }, []);

  const carregarRanking = useCallback(async () => {
    setCarregandoRanking(true);
    const res = await buscarRankingTop10(10);
    setRanking(res.data || []);
    setFonteRanking(res.source);
    setCarregandoRanking(false);
  }, []);

  useEffect(() => {
    carregarRanking();
    const cancelarAssinatura = assinarRankingTempoReal(() => {
      carregarRanking();
    });
    return () => cancelarAssinatura();
  }, [carregarRanking]);

  const alternarSom = () => {
    const proximo = !semSom;
    setSemSom(proximo);
    sound.setMuted(proximo);
  };

  const alternarVoz = () => {
    const proximo = !vozAtiva;
    setVozAtiva(proximo);
    sound.setVoiceEnabled(proximo);
  };

  const abrirModalRanking = () => {
    carregarRanking();
    setModalRankingAberto(true);
  };

  const limparAjudasDaQuestao = () => {
    setOpcoesEliminadas([]);
    setResultadoCartas(null);
    setResultadoUniversitarios(null);
    setFoiPulada(false);
  };

  const iniciarNovaPartida = async (dadosJogador) => {
    setRegistrando(true);
    setErroRegistro('');

    const ehModoDemo = Boolean(dadosJogador.ehModoDemo);

    const resultadoRegistro = await registrarJogadorNoRanking({
      nomeJogador: dadosJogador.nome,
      matricula: dadosJogador.matricula,
      ehModoDemo,
    });

    if (resultadoRegistro?.error) {
      setRegistrando(false);
      setErroRegistro(resultadoRegistro.error);
      return;
    }

    if (!ehModoDemo) {
      salvarJogadorLogado(dadosJogador);
    }

    setJogador(dadosJogador);
    setIdSessao(resultadoRegistro?.data?.id || null);
    setRecordeAnterior(Number(resultadoRegistro?.recordeAnterior) || 0);
    setRegistrando(false);

    // Embaralha as perguntas e alternativas a cada nova partida
    const { principais, reservas } = sortearPerguntasPartida();
    setQuestoesAtivas(principais);
    setQuestoesReserva(reservas);
    setNivelAtual(1);
    setIndiceReserva(0);
    setAjudas({ pular: true, cartas: true, universitarios: true });
    limparAjudasDaQuestao();
    setPontuacaoFinal(0);
    setQuestoesRespondidas(0);
    setStatusSalvamento({
      salvo: false,
      fonte: resultadoRegistro?.source || 'local',
    });
    setTela('jogando');
    sound.playSelect();
  };

  const encerrarPartida = async ({ pontuacao, respondidas, status }) => {
    sound.stopSpeech();
    setPontuacaoFinal(pontuacao);
    setQuestoesRespondidas(respondidas);
    setStatusResultado(status);
    setTela('fim');

    const salvo = await salvarResultadoPartida({
      idSessao,
      nomeJogador: jogador.nome,
      matricula: jogador.matricula,
      pontuacao,
      recordeAnterior,
      ehModoDemo: Boolean(jogador.ehModoDemo),
    });

    if (salvo?.updated && pontuacao > recordeAnterior) {
      setRecordeAnterior(pontuacao);
    }

    setStatusSalvamento({
      salvo: !jogador.ehModoDemo,
      fonte: salvo.source,
    });
    await carregarRanking();
  };

  const questaoAtual =
    questoesAtivas[nivelAtual - 1] || PERGUNTAS_PRINCIPAIS[0];

  const usarAjudaPulo = () => {
    if (!ajudas.pular || nivelAtual === 10) return;
    sound.playLifeline();

    const poolReservas = questoesReserva.length > 0 ? questoesReserva : PERGUNTAS_RESERVA;
    const substituta = poolReservas[indiceReserva % poolReservas.length];

    const atualizadas = [...questoesAtivas];
    atualizadas[nivelAtual - 1] = {
      ...substituta,
      level: nivelAtual,
      prize: questaoAtual.prize,
    };

    setQuestoesAtivas(atualizadas);
    setIndiceReserva((ant) => ant + 1);
    setAjudas((ant) => ({ ...ant, pular: false }));
    setOpcoesEliminadas([]);
    setResultadoCartas(null);
    setResultadoUniversitarios(null);
    setFoiPulada(true);
  };

  const aplicarCartaEscolhida = (cartaSorteada) => {
    if (!ajudas.cartas || nivelAtual === 10) return;

    const indicesErrados = [0, 1, 2, 3].filter(
      (idx) => idx !== questaoAtual.correctAnswer
    );
    const erradosEmbaralhados = indicesErrados.sort(() => Math.random() - 0.5);
    const paraEliminar = erradosEmbaralhados.slice(0, cartaSorteada.eliminar);

    setOpcoesEliminadas(paraEliminar);
    setResultadoCartas({
      nomeCarta: cartaSorteada.nomeCarta,
      quantidadeEliminada: cartaSorteada.eliminar,
    });
    setAjudas((ant) => ({ ...ant, cartas: false }));
  };

  const usarAjudaUniversitarios = () => {
    if (!ajudas.universitarios || nivelAtual === 10) return;
    sound.playLifeline();

    const indiceCorreto = questaoAtual.correctAnswer;
    const indicesAtivos = [0, 1, 2, 3].filter(
      (idx) => !opcoesEliminadas.includes(idx)
    );

    const porcentagens = [0, 0, 0, 0];
    const fatiaCorreta = Math.floor(Math.random() * 19) + 64;
    porcentagens[indiceCorreto] = fatiaCorreta;

    let restante = 100 - fatiaCorreta;
    const outrosAtivos = indicesAtivos.filter((idx) => idx !== indiceCorreto);

    outrosAtivos.forEach((idx, pos) => {
      if (pos === outrosAtivos.length - 1) {
        porcentagens[idx] = restante;
      } else {
        const fatia = Math.floor(Math.random() * (restante + 1));
        porcentagens[idx] = fatia;
        restante -= fatia;
      }
    });

    setResultadoUniversitarios(porcentagens);
    setAjudas((ant) => ({ ...ant, universitarios: false }));
  };

  const confirmarResposta = (acertou) => {
    if (acertou) {
      if (nivelAtual === 10) {
        sound.playVictory();
      } else {
        sound.playCorrect();
      }
    } else {
      sound.playWrong();
    }
  };

  const avancarQuestao = async (acertou) => {
    const infoDegrau =
      PRIZE_LADDER.find((s) => s.level === nivelAtual) || PRIZE_LADDER[0];

    if (acertou) {
      const totalAcertos = nivelAtual;
      if (nivelAtual === 10) {
        await encerrarPartida({
          pontuacao: 1000000,
          respondidas: 10,
          status: 'millionaire',
        });
      } else {
        setQuestoesRespondidas(totalAcertos);
        setNivelAtual((ant) => ant + 1);
        limparAjudasDaQuestao();
        if (!jogador.ehModoDemo && infoDegrau.prize > recordeAnterior) {
          setRecordeAnterior(infoDegrau.prize);
          salvarResultadoPartida({
            idSessao,
            nomeJogador: jogador.nome,
            matricula: jogador.matricula,
            pontuacao: infoDegrau.prize,
            recordeAnterior,
            ehModoDemo: false,
          });
        }
      }
    } else {
      await encerrarPartida({
        pontuacao: infoDegrau.wrongPrize,
        respondidas: nivelAtual - 1,
        status: 'wrong',
      });
    }
  };

  const pararJogo = (premioParada) => {
    sound.playSelect();
    encerrarPartida({
      pontuacao: premioParada,
      respondidas: nivelAtual - 1,
      status: 'stopped',
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between text-white relative overflow-x-hidden">
      <StudioSpotlight />
      <Stage3D screen={tela} />

      <main className="relative z-10 flex-1 flex items-center w-full">
        <AnimatePresence mode="wait">
          {tela === 'inicio' && (
            <StartScreen
              key="tela-inicio"
              aoIniciarJogo={iniciarNovaPartida}
              aoAbrirModalRanking={abrirModalRanking}
              aoAbrirTutorial={() => setTutorialAberto(true)}
              registrando={registrando}
              erroExterno={erroRegistro}
              ranking={ranking}
              fonteRanking={fonteRanking}
              carregandoRanking={carregandoRanking}
              aoAtualizarRanking={carregarRanking}
              jogadorInicial={jogador}
            />
          )}

          {tela === 'jogando' && (
            <GameScreen
              key="tela-jogando"
              jogador={jogador}
              nivelAtual={nivelAtual}
              questao={questaoAtual}
              ajudas={ajudas}
              opcoesEliminadas={opcoesEliminadas}
              resultadoCartas={resultadoCartas}
              resultadoUniversitarios={resultadoUniversitarios}
              foiPulada={foiPulada}
              semSom={semSom}
              vozAtiva={vozAtiva}
              aoAlternarSom={alternarSom}
              aoAlternarVoz={alternarVoz}
              aoAbrirModalRanking={abrirModalRanking}
              aoUsarPulo={usarAjudaPulo}
              aoAplicarCartaEscolhida={aplicarCartaEscolhida}
              aoUsarUniversitarios={usarAjudaUniversitarios}
              aoConfirmarResposta={confirmarResposta}
              aoPararJogo={pararJogo}
              aoAvancarQuestao={avancarQuestao}
            />
          )}

          {tela === 'fim' && (
            <EndScreen
              key="tela-fim"
              jogador={jogador}
              pontuacaoFinal={pontuacaoFinal}
              questoesRespondidas={questoesRespondidas}
              statusResultado={statusResultado}
              statusSalvamento={statusSalvamento}
              ranking={ranking}
              fonteRanking={fonteRanking}
              carregandoRanking={carregandoRanking}
              aoAtualizarRanking={carregarRanking}
              aoAbrirModalRanking={abrirModalRanking}
              aoJogarNovamente={() => iniciarNovaPartida(jogador)}
              aoTrocarJogador={() => {
                setErroRegistro('');
                setTela('inicio');
              }}
            />
          )}
        </AnimatePresence>
      </main>

      <RankingModal
        isOpen={modalRankingAberto}
        onClose={() => setModalRankingAberto(false)}
        entries={ranking}
        source={fonteRanking}
        loading={carregandoRanking}
        onRefresh={carregarRanking}
      />

      <TutorialModal
        aberto={tutorialAberto}
        aoFechar={() => setTutorialAberto(false)}
      />
    </div>
  );
}
