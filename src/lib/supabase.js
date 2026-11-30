import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.SUPABASE_URL ||
  'https://ugutkqphycnolalidbka.supabase.co'
).trim();

const supabaseKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_MseS3EfyONv-OXbI2mKKRA_FD7aRbqr'
).trim();

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseKey &&
    supabaseUrl.startsWith('https://') &&
    !supabaseUrl.includes('seu-projeto.supabase.co') &&
    !supabaseUrl.includes('SEU-PROJECT-ID.supabase.co')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    })
  : null;

const LOCAL_STORAGE_KEY = 'tech_millionaire_leaderboard_pt_v2';
const PLAYER_SESSION_KEY = 'tech_millionaire_usuario_logado';

const PONTUACOES_INICIAIS = [
  {
    id: 'demo-1',
    player_name: 'Ada Lovelace',
    matricula: '202410001',
    score: 500000,
    created_at: new Date(Date.now() - 3600 * 1000 * 5).toISOString(),
  },
  {
    id: 'demo-2',
    player_name: 'Alan Turing',
    matricula: '202410042',
    score: 250000,
    created_at: new Date(Date.now() - 3600 * 1000 * 3).toISOString(),
  },
  {
    id: 'demo-3',
    player_name: 'Grace Hopper',
    matricula: '202410088',
    score: 50000,
    created_at: new Date(Date.now() - 3600 * 1000 * 1).toISOString(),
  },
];

const canalSincronizacaoLocal =
  typeof window !== 'undefined' && 'BroadcastChannel' in window
    ? new BroadcastChannel('show_do_milhao_realtime_sync')
    : null;

export function obterJogadorSalvo() {
  try {
    const raw = localStorage.getItem(PLAYER_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function salvarJogadorLogado(jogador) {
  try {
    if (!jogador) {
      localStorage.removeItem(PLAYER_SESSION_KEY);
      return;
    }
    localStorage.setItem(PLAYER_SESSION_KEY, JSON.stringify(jogador));
  } catch {
    // Ignorar erros de storage privado
  }
}

function obterRankingLocal() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(PONTUACOES_INICIAIS));
      return PONTUACOES_INICIAIS;
    }
    return JSON.parse(raw);
  } catch {
    return PONTUACOES_INICIAIS;
  }
}

function atualizarRankingLocal(registro) {
  try {
    const atual = obterRankingLocal();
    const idxExistente = atual.findIndex(
      (item) =>
        item.id === registro.id ||
        item.player_name.toLowerCase() === registro.player_name.toLowerCase()
    );
    let atualizado;
    if (idxExistente >= 0) {
      atualizado = [...atual];
      const recordeAtual = Number(atualizado[idxExistente].score) || 0;
      const novoScore = Number(registro.score) || 0;
      atualizado[idxExistente] = {
        ...atualizado[idxExistente],
        ...registro,
        score: Math.max(recordeAtual, novoScore),
      };
    } else {
      atualizado = [registro, ...atual];
    }
    atualizado = atualizado
      .sort((a, b) => b.score - a.score || new Date(a.created_at) - new Date(b.created_at))
      .slice(0, 50);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(atualizado));

    if (canalSincronizacaoLocal) {
      canalSincronizacaoLocal.postMessage({ tipo: 'RANKING_ATUALIZADO' });
    }
    return registro;
  } catch {
    return registro;
  }
}

function normalizarMatricula(matricula) {
  const m = (matricula || '').trim();
  return m || 'SEM_MATRICULA';
}

/**
 * 1. Registro único de jogador no Ranking (Supabase + fallback local)
 * - Não cria linha duplicada a cada partida
 * - Impede que outra pessoa use um nome que já está no ranking ('Este nome já está cadastrado no ranking!')
 * - Se for o mesmo jogador (mesmo Nome + Matrícula), retorna o registro existente e seu recorde anterior
 */
export async function registrarJogadorNoRanking({
  nomeJogador,
  matricula = '',
  ehModoDemo = false,
}) {
  const nomeLimpo = (nomeJogador || '').trim();
  const matriculaNorm = normalizarMatricula(matricula);

  if (ehModoDemo) {
    return {
      data: {
        id: `demo-session-${Date.now()}`,
        player_name: nomeLimpo,
        matricula: 'DEMO',
        score: 0,
      },
      recordeAnterior: 0,
      source: 'demo',
      error: null,
    };
  }

  const jogadorLocalSalvo = obterJogadorSalvo();
  const mesmoJogadorNaSessao =
    jogadorLocalSalvo &&
    (jogadorLocalSalvo.nome || '').trim().toLowerCase() === nomeLimpo.toLowerCase() &&
    normalizarMatricula(jogadorLocalSalvo.matricula).toLowerCase() === matriculaNorm.toLowerCase();

  if (isSupabaseConfigured && supabase) {
    try {
      // Verifica se já existe alguém com esse nome no ranking
      const { data: existentes, error: erroBusca } = await supabase
        .from('leaderboard')
        .select('id, player_name, matricula, score, created_at')
        .ilike('player_name', nomeLimpo)
        .limit(1);

      if (erroBusca) throw erroBusca;

      if (existentes && existentes.length > 0) {
        const existente = existentes[0];
        const matriculaExistente = normalizarMatricula(existente.matricula).toLowerCase();
        const matriculaInformada = matriculaNorm.toLowerCase();

        const mesmaMatricula =
          matriculaExistente === matriculaInformada &&
          (matriculaInformada !== 'sem_matricula' || mesmoJogadorNaSessao);

        if (!mesmaMatricula) {
          return {
            data: null,
            recordeAnterior: 0,
            source: 'supabase',
            error: 'Este nome já está cadastrado no ranking!',
          };
        }

        // Mesmo jogador: reutiliza o registro único existente!
        atualizarRankingLocal(existente);
        return {
          data: existente,
          recordeAnterior: Number(existente.score) || 0,
          source: 'supabase',
          error: null,
        };
      }

      // Novo jogador: insere registro único inicial
      const { data: inserido, error: erroInsert } = await supabase
        .from('leaderboard')
        .insert([
          {
            player_name: nomeLimpo,
            matricula: matriculaNorm,
            score: 0,
          },
        ])
        .select()
        .single();

      if (erroInsert) throw erroInsert;
      atualizarRankingLocal(inserido);
      return {
        data: inserido,
        recordeAnterior: 0,
        source: 'supabase',
        error: null,
      };
    } catch (err) {
      console.warn('[Supabase Fallback] Erro ao validar/registrar jogador:', err.message);
    }
  }

  // Fallback local
  const listaLocal = obterRankingLocal();
  const existenteLocal = listaLocal.find(
    (item) => item.player_name.toLowerCase() === nomeLimpo.toLowerCase()
  );

  if (existenteLocal) {
    const matriculaExistente = normalizarMatricula(existenteLocal.matricula).toLowerCase();
    const matriculaInformada = matriculaNorm.toLowerCase();
    const mesmaMatricula =
      matriculaExistente === matriculaInformada &&
      (matriculaInformada !== 'sem_matricula' || mesmoJogadorNaSessao);

    if (!mesmaMatricula) {
      return {
        data: null,
        recordeAnterior: 0,
        source: 'local',
        error: 'Este nome já está cadastrado no ranking!',
      };
    }

    return {
      data: existenteLocal,
      recordeAnterior: Number(existenteLocal.score) || 0,
      source: 'local',
      error: null,
    };
  }

  const novoLocal = {
    id: `local-${Date.now()}`,
    player_name: nomeLimpo,
    matricula: matriculaNorm,
    score: 0,
    created_at: new Date().toISOString(),
  };
  atualizarRankingLocal(novoLocal);
  return {
    data: novoLocal,
    recordeAnterior: 0,
    source: 'local',
    error: null,
  };
}

/**
 * 2. Atualiza (UPDATE) a pontuação do jogador único no Supabase APENAS se o novo prêmio superar o recorde anterior
 */
export async function salvarResultadoPartida({
  idSessao = null,
  nomeJogador,
  matricula = '',
  pontuacao,
  recordeAnterior = 0,
  ehModoDemo = false,
}) {
  if (ehModoDemo) {
    return { data: null, source: 'demo', updated: false, error: null };
  }

  const nomeLimpo = (nomeJogador || '').trim();
  const scoreNovo = Number(pontuacao) || 0;
  const melhorScore = Math.max(scoreNovo, Number(recordeAnterior) || 0);

  // Só atualiza se o novo prêmio for estritamente maior que o recorde anterior
  if (scoreNovo <= (Number(recordeAnterior) || 0)) {
    return {
      data: { id: idSessao, player_name: nomeLimpo, score: melhorScore },
      source: isSupabaseConfigured ? 'supabase' : 'local',
      updated: false,
      error: null,
    };
  }

  const registroLocal = {
    id: idSessao || `local-${Date.now()}`,
    player_name: nomeLimpo,
    matricula: normalizarMatricula(matricula),
    score: scoreNovo,
    created_at: new Date().toISOString(),
  };

  atualizarRankingLocal(registroLocal);

  if (isSupabaseConfigured && supabase && idSessao && !String(idSessao).startsWith('local-')) {
    try {
      const { data: dadosAtualizados, error: erroUpdate } = await supabase
        .from('leaderboard')
        .update({ score: scoreNovo })
        .eq('id', idSessao)
        .select()
        .single();

      if (erroUpdate) throw erroUpdate;
      atualizarRankingLocal(dadosAtualizados);
      return { data: dadosAtualizados, source: 'supabase', updated: true, error: null };
    } catch (err) {
      console.warn('[Supabase Fallback] Erro ao atualizar recorde:', err.message);
      return { data: registroLocal, source: 'local', updated: true, error: err.message };
    }
  }

  return { data: registroLocal, source: 'local', updated: true, error: null };
}

/**
 * 3. Busca o Top 10 jogadores na tabela `leaderboard` do Supabase
 */
export async function buscarRankingTop10(limite = 10) {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('leaderboard')
        .select('id, player_name, matricula, score, created_at')
        .order('score', { ascending: false })
        .order('created_at', { ascending: true })
        .limit(limite);

      if (error) throw error;
      return { data: data || [], source: 'supabase', error: null };
    } catch (err) {
      console.warn('[Supabase Fallback] Usando ranking local:', err.message);
    }
  }

  const dadosLocais = obterRankingLocal()
    .sort((a, b) => b.score - a.score)
    .slice(0, limite);

  return { data: dadosLocais, source: 'local', error: null };
}

/**
 * 4. Assinatura em Tempo Real (Supabase Realtime + BroadcastChannel Local)
 */
export function assinarRankingTempoReal(aoAtualizar) {
  let canalSupabase = null;

  if (isSupabaseConfigured && supabase) {
    canalSupabase = supabase
      .channel('ranking-tempo-real')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'leaderboard' },
        () => {
          if (typeof aoAtualizar === 'function') {
            aoAtualizar();
          }
        }
      )
      .subscribe();
  }

  const listenerLocal = () => {
    if (typeof aoAtualizar === 'function') {
      aoAtualizar();
    }
  };

  if (canalSincronizacaoLocal) {
    canalSincronizacaoLocal.addEventListener('message', listenerLocal);
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', listenerLocal);
  }

  return () => {
    if (canalSupabase && supabase) {
      supabase.removeChannel(canalSupabase);
    }
    if (canalSincronizacaoLocal) {
      canalSincronizacaoLocal.removeEventListener('message', listenerLocal);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', listenerLocal);
    }
  };
}

export const registerPlayerInLeaderboard = registrarJogadorNoRanking;
export const saveGameResult = salvarResultadoPartida;
export const fetchLeaderboard = buscarRankingTop10;
