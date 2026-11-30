# Show do Milhão — Inglês Técnico

Aplicação web interativa inspirada no clássico **Show do Milhão**, desenvolvida para a disciplina de **Inglês Técnico** com estética de palco de auditório, cenário 3D em WebGL, narração dinâmica com **ElevenLabs + Web Speech API**, ranking em tempo real no **Supabase** e deploy edge no **Cloudflare Workers**.

**Demo online:** [https://show-do-milhao-tech.juandcarlo15.workers.dev](https://show-do-milhao-tech.juandcarlo15.workers.dev)

---

## Principais Recursos

- **Cenário 3D em WebGL (`Three.js` / `React Three Fiber`)**: moeda dourada metálica animada, anéis luminosos e reação suave ao cursor do mouse.
- **Banco de 36 Questões Progressivas (sem repetição)**: cobre *Numbers*, *Pronouns*, *Present Perfect*, *Past Continuous*, *Modal Verbs* e *Adverbs*, com explicação gramatical imediata após cada resposta.
- **Sistema de Ajudas Completo**:
  - **Cartas**: elimina de 1 a 3 alternativas aleatoriamente.
  - **Universitários**: simulação ao vivo das respostas da plateia universitária.
  - **Pular**: troca a questão atual por uma reserva do banco.
  - **Parar**: encerra a partida levando o prêmio garantido.
- **Motor de Voz e Áudio de Estúdio (`SoundManager`)**:
  - Saudação personalizada lendo o **nome do participante** ao entrar no palco.
  - Suporte a **68 faixas de áudio MP3** (32 falas/curiosidades do apresentador + 36 leituras das perguntas em inglês) geradas automaticamente via API da ElevenLabs, com fallback inteligente para **Web Speech API** e efeitos sonoros sintetizados via **Web Audio API**.
- **Ranking Único em Tempo Real (Supabase)**:
  - Impede duplicidade de nomes no ranking e atualiza o recorde do participante apenas quando supera a pontuação anterior.
- **Material de Apoio**: acompanha [Gabarito_Questoes_Show_Do_Milhao.pdf](./Gabarito_Questoes_Show_Do_Milhao.pdf) com todas as 36 questões e respostas comentadas.

---

## Stack Tecnológica

- **Frontend:** React 18, Vite 6, Tailwind CSS, Framer Motion, Lucide React, Canvas Confetti
- **3D / WebGL:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Backend / Banco de Dados:** Supabase (PostgreSQL + REST)
- **Deploy / Edge:** Cloudflare Workers (`wrangler`)
- **Áudio / Narração:** ElevenLabs TTS API, Web Audio API, Web Speech API

---

## Como Rodar Localmente

1. **Clone o repositório e instale as dependências:**
   ```bash
   git clone https://github.com/juandcarlo/show-do-milhao-ingles-tecnico.git
   cd show-do-milhao-ingles-tecnico
   npm install
   ```

2. **Configure as variáveis de ambiente:**
   Copie o arquivo `.env.example` para `.env` e preencha suas credenciais do Supabase (e, opcionalmente, da ElevenLabs):
   ```bash
   cp .env.example .env
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

---

## Geração Automática de Vozes (ElevenLabs)

O projeto possui um script automatizado em [`scripts/gerar-audios-elevenlabs.mjs`](./scripts/gerar-audios-elevenlabs.mjs) para gerar todas as falas do apresentador e as leituras das 36 questões:

```bash
# Adicione ELEVENLABS_API_KEY=sua_chave no .env e execute:
npm run gerar-audios
```

Para regerar todos os arquivos sobrescrevendo os existentes:

```bash
npm run gerar-audios -- --force
```

---

## Deploy no Cloudflare Workers

```bash
npm run deploy
```

---

## Estrutura do Projeto

```text
├── public/
│   ├── audios/                 # Faixas MP3 do apresentador e perguntas
│   └── logo-oficial.png        # Logotipo principal
├── scripts/
│   └── gerar-audios-elevenlabs.mjs  # Gerador em lote de 68 áudios via ElevenLabs
├── src/
│   ├── components/             # Telas, palco 3D, modais de ajuda e ranking
│   ├── data/questions.js       # Banco de 36 questões progressivas
│   ├── lib/supabase.js         # Cliente e regras do ranking no Supabase
│   └── utils/sound.js          # Motor de áudio, MP3 encadeado e Web Speech
├── supabase/                   # Schema SQL do ranking
├── wrangler.toml               # Configuração do Cloudflare Workers
└── ROTEIRO_ELEVENLABS.md       # Roteiro completo das 68 falas
```

---

## Autor

Desenvolvido por **Juan** ([@juandcarlo](https://github.com/juandcarlo)).
