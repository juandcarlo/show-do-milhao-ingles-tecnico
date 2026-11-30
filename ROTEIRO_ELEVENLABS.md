# Banco de Vozes Expandido — ElevenLabs (68 Áudios)

O script [scripts/gerar-audios-elevenlabs.mjs](scripts/gerar-audios-elevenlabs.mjs) gera automaticamente **68 faixas de áudio** com voz animada (`stability: 0.24`, `style: 0.68`):

- **32 falas do Apresentador** em `public/audios/`:
  - Aberturas e transições (`abertura.mp3`, `abertura-2.mp3`, `proxima-1.mp3` a `proxima-4.mp3`)
  - **Comentários e Curiosidades no meio do jogo** (`comentario-1.mp3` a `comentario-6.mp3`)
  - Suspense e confirmação (`suspense.mp3` a `suspense-3.mp3`, `confirmando.mp3` a `confirmando-3.mp3`)
  - Acertos, Portos Seguros e Milhão (`acerto-1.mp3` a `acerto-4.mp3`, `porto-seguro.mp3`, `porto-seguro-2.mp3`, `pergunta-milhao.mp3`, `milhao.mp3`)
  - Erros e Ajudas (`erro.mp3`, `erro-2.mp3`, `parar.mp3`, `pular.mp3`, `cartas.mp3`, `universitarios.mp3`)
- **36 leituras completas das perguntas** em `public/audios/questions/<id>.mp3`.

## Como gerar tudo automaticamente em 1 comando

1. No ElevenLabs (**Desenvolvedores → Chaves de API**), clique em **`+ Criar chave`** e copie a chave (`sk_...`).
2. Adicione no final do arquivo `.env`:
   ```env
   ELEVENLABS_API_KEY=sk_sua_chave_aqui
   ```
3. Execute no terminal:
   ```powershell
   npm run gerar-audios -- --force
   ```
4. Publique no Cloudflare Workers:
   ```powershell
   npm run deploy
   ```
