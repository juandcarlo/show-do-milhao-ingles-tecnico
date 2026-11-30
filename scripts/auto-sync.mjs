/**
 * SCRIPT DE SINCRONIZAÇÃO AUTOMÁTICA (Cloudflare Workers + Vite Build Contínuo)
 * Monitora alterações na pasta `src/` e `public/`:
 * Sempre que qualquer alteração for salva:
 * 1. Compila automaticamente o build atualizado (`npm run build`)
 * 2. Publica automaticamente no Cloudflare Workers (`npx wrangler deploy`)
 */

import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';

const PASTA_RAIZ = process.cwd();
const PASTAS_MONITORADAS = ['src', 'public'];
let timerDebounce = null;
let sincronizando = false;

function executarComando(cmd) {
  return new Promise((resolve) => {
    exec(cmd, { cwd: PASTA_RAIZ }, (error, stdout, stderr) => {
      resolve({ ok: !error, stdout, stderr, error });
    });
  });
}

async function sincronizarAlteracoes(arquivoAlterado) {
  if (sincronizando) return;
  sincronizando = true;

  const horario = new Date().toLocaleTimeString('pt-BR');
  console.log(`\n⚡ [${horario}] Alteração detectada em: ${arquivoAlterado}`);
  console.log('🔄 Gerando build atualizado (Vite)...');

  const resBuild = await executarComando('npm run build');
  if (!resBuild.ok) {
    console.error('❌ Erro no build:', resBuild.stderr || resBuild.stdout);
    sincronizando = false;
    return;
  }
  console.log('✅ Build compilado com sucesso em /dist!');

  console.log('🚀 Publicando atualização automática no Cloudflare Workers...');
  const resCf = await executarComando('npx wrangler deploy');
  if (resCf.ok) {
    console.log('🌐 Cloudflare Workers atualizado simultaneamente!');
    console.log(resCf.stdout);
  } else {
    console.warn('⚠️ Aviso ao publicar no Cloudflare Workers:', resCf.stderr || resCf.stdout);
  }

  sincronizando = false;
}

console.log('===================================================================');
console.log('🚀 MONITOR DE SINCRONIZAÇÃO EM TEMPO REAL ATIVO (Vite + Workers)');
console.log('Qualquer alteração salva em src/ ou public/ atualiza o Cloudflare Workers.');
console.log('===================================================================');

PASTAS_MONITORADAS.forEach((pasta) => {
  const caminhoCompleto = path.join(PASTA_RAIZ, pasta);
  if (fs.existsSync(caminhoCompleto)) {
    fs.watch(caminhoCompleto, { recursive: true }, (_evento, nomeArquivo) => {
      if (!nomeArquivo) return;
      clearTimeout(timerDebounce);
      timerDebounce = setTimeout(() => {
        sincronizarAlteracoes(`${pasta}/${nomeArquivo}`);
      }, 800);
    });
  }
});
