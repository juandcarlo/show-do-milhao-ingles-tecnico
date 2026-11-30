/**
 * GERADOR AUTOMÁTICO DE BANCO DE VOZES VIA API DO ELEVENLABS
 * Gera automaticamente:
 * - 32 falas variadas do apresentador (aberturas, comentários, curiosidades, suspense, acertos, erros, ajudas)
 * - 36 áudios lendo cada pergunta do banco em public/audios/questions/
 *
 * Uso:
 * 1. Coloque ELEVENLABS_API_KEY=sk_... no arquivo .env
 * 2. Rode: npm run gerar-audios
 *    Opções extras:
 *    --force           -> Regera todos os arquivos (inclusive os que já existem)
 *    --apenas-bordoes  -> Gera apenas as 32 falas do apresentador (pula as 36 perguntas)
 */

import fs from 'node:fs';
import path from 'node:path';
import { BANCO_QUESTOES_COMPLETO } from '../src/data/questions.js';

function carregarEnv() {
  const envPath = path.join(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim();
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

carregarEnv();

const API_KEY = process.env.ELEVENLABS_API_KEY;
// Voz padrão animada (Charlie). Pode ser alterada via ELEVENLABS_VOICE_ID no .env
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID || 'IKne3meq5aSn9XLyUdCD';
const MODEL_ID = 'eleven_multilingual_v2';

const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const APENAS_BORDOES = args.includes('--apenas-bordoes');

if (!API_KEY || API_KEY.includes('sua_chave')) {
  console.error('❌ ELEVENLABS_API_KEY não encontrada no arquivo .env!');
  console.error('👉 Crie a chave em ElevenLabs -> Desenvolvedores -> Chaves de API');
  console.error('👉 Cole no .env assim: ELEVENLABS_API_KEY=sk_...');
  process.exit(1);
}

const FALAS_APRESENTADOR = [
  // Abertura e Transições
  { arquivo: 'public/audios/abertura.mp3', texto: 'Quem quer dinheiro?! Valendo mil reais, aí vai a primeira pergunta!' },
  { arquivo: 'public/audios/abertura-2.mp3', texto: 'Sejam todos bem-vindos ao Show do Milhão! Vamos ver quem domina o Inglês Técnico!' },
  { arquivo: 'public/audios/proxima-1.mp3', texto: 'Olha só! Atenção na próxima pergunta!' },
  { arquivo: 'public/audios/proxima-2.mp3', texto: 'Quem quer dinheiro?! Vamos lá, muita atenção na tela!' },
  { arquivo: 'public/audios/proxima-3.mp3', texto: 'Subindo na escada de prêmios! Aí vem mais uma questão!' },
  { arquivo: 'public/audios/proxima-4.mp3', texto: 'Prepara o coração! Próxima pergunta na tela!' },

  // Comentários e Curiosidades no meio do jogo
  { arquivo: 'public/audios/comentario-1.mp3', texto: 'Dica de ouro: em programação, listas em Python sempre começam no índice zero!' },
  { arquivo: 'public/audios/comentario-2.mp3', texto: 'Curiosidade rápida: em inglês, palavras como fast e hard são invariáveis e não ganham L-Y!' },
  { arquivo: 'public/audios/comentario-3.mp3', texto: 'Olha a dica! Em sites de internet falamos dot, mas em números decimais falamos point!' },
  { arquivo: 'public/audios/comentario-4.mp3', texto: 'A Professora Danielle Santos está de olho nessa jogada, hein! Mostra o que você aprendeu!' },
  { arquivo: 'public/audios/comentario-5.mp3', texto: 'A responsabilidade está aumentando! Leia com calma e lembre dos tempos verbais!' },
  { arquivo: 'public/audios/comentario-6.mp3', texto: 'Quem sabe faz ao vivo! Se bater a dúvida, lembre que você ainda pode usar as ajudas!' },

  // Suspense e Confirmação
  { arquivo: 'public/audios/suspense.mp3', texto: 'Você está certo disso?! Posso perguntar?!' },
  { arquivo: 'public/audios/suspense-2.mp3', texto: 'Tem certeza absoluta?! Olha que vale muito dinheiro!' },
  { arquivo: 'public/audios/suspense-3.mp3', texto: 'Vou travar essa alternativa, hein! Posso confirmar?!' },
  { arquivo: 'public/audios/confirmando.mp3', texto: 'Atenção! Vamos conferir a sua resposta agora!' },
  { arquivo: 'public/audios/confirmando-2.mp3', texto: 'Coração acelerado... Será que acertou?!' },
  { arquivo: 'public/audios/confirmando-3.mp3', texto: 'Segura a emoção! Conferindo no sistema!' },

  // Acertos, Portos Seguros e Milhão
  { arquivo: 'public/audios/acerto-1.mp3', texto: 'Certa resposta! Ma ôe!' },
  { arquivo: 'public/audios/acerto-2.mp3', texto: 'Ma ôe! Certa resposta! Você está mandando muito bem!' },
  { arquivo: 'public/audios/acerto-3.mp3', texto: 'Acertou em cheio! A plateia vai à loucura!' },
  { arquivo: 'public/audios/acerto-4.mp3', texto: 'Show de bola! Mais um degrau conquistado!' },
  { arquivo: 'public/audios/porto-seguro.mp3', texto: 'Certa resposta! Ma ôe! Porto Seguro garantido!' },
  { arquivo: 'public/audios/porto-seguro-2.mp3', texto: 'Maravilha! Você garantiu o Porto Seguro e não sai mais de mãos vazias!' },
  { arquivo: 'public/audios/pergunta-milhao.mp3', texto: 'É agora ou nunca! Chegou a pergunta de um milhão de reais!' },
  { arquivo: 'public/audios/milhao.mp3', texto: 'Certa resposta! Ma ôe! Você acaba de ganhar um milhão de reais!' },

  // Erros e Ajudas
  { arquivo: 'public/audios/erro.mp3', texto: 'Que pena, você errou! Mas não desanima não, valeu a tentativa!' },
  { arquivo: 'public/audios/erro-2.mp3', texto: 'Putz, passou raspando! Veja a explicação na tela para não esquecer mais!' },
  { arquivo: 'public/audios/parar.mp3', texto: 'Vai parar ou vai continuar?! Pense bem antes de decidir!' },
  { arquivo: 'public/audios/pular.mp3', texto: 'Pulou a pergunta! Aí vai uma nova questão na tela!' },
  { arquivo: 'public/audios/cartas.mp3', texto: 'Olha a mesa das cartas! Escolha uma carta da sorte para eliminar as erradas!' },
  { arquivo: 'public/audios/universitarios.mp3', texto: 'Vamos consultar os universitários! Turma, levantem as placas!' },
];

async function gerarMp3(texto, destino) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text: texto,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.24,
        similarity_boost: 0.78,
        style: 0.68,
        use_speaker_boost: true,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errText}`);
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, buffer);
}

async function main() {
  const tarefas = [...FALAS_APRESENTADOR];

  if (!APENAS_BORDOES) {
    for (const q of BANCO_QUESTOES_COMPLETO) {
      tarefas.push({
        arquivo: `public/audios/questions/${q.id}.mp3`,
        texto: `Atenção na pergunta! ${q.question}`,
      });
    }
  }

  console.log(`🎙️ Gerando banco de vozes expandido (${tarefas.length} áudios) via ElevenLabs...`);
  console.log(`🔊 Voice ID: ${VOICE_ID} | Model: ${MODEL_ID} | Force: ${FORCE}`);

  let gerados = 0;
  let pulados = 0;

  for (const item of tarefas) {
    const caminhoAbs = path.join(process.cwd(), item.arquivo);
    if (!FORCE && fs.existsSync(caminhoAbs) && fs.statSync(caminhoAbs).size > 0) {
      console.log(`⏭️  Pulando (já existe): ${item.arquivo}`);
      pulados++;
      continue;
    }

    try {
      process.stdout.write(`⏳ Gerando ${item.arquivo}... `);
      await gerarMp3(item.texto, caminhoAbs);
      console.log('✅ OK!');
      gerados++;
    } catch (err) {
      console.log(`❌ Erro: ${err.message}`);
    }
  }

  console.log(`\n🎉 Concluído! ${gerados} gerados, ${pulados} mantidos.`);
  console.log('🚀 Rode "npm run deploy" para publicar todos os áudios no Cloudflare Workers!');
}

main();
