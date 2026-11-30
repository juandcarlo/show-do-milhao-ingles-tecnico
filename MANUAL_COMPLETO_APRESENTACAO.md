# Manual Completo do Projeto: Show do Milhão — Inglês Técnico

**Autor:** Juan ([@juandcarlo](https://github.com/juandcarlo))  
**Disciplina:** Inglês Técnico (AV2 — Prof.ª Danielle Santos) | Ciência da Computação  
**Aplicação no Ar:** https://show-do-milhao-tech.juandcarlo15.workers.dev  
**Código-Fonte (GitHub):** https://github.com/juandcarlo/show-do-milhao-ingles-tecnico  

---

## 1. Visão Geral e Proposta do Projeto

O **Show do Milhão — Inglês Técnico** é uma aplicação web gamificada que transforma os conteúdos da disciplina de Inglês Técnico em um *game show* interativo inspirado no clássico programa de TV brasileiro.

Em vez de um quiz estático comum, o projeto combina:
- **Identidade visual clássica de palco** (azul-royal `#071338`, dourado `#F59E0B` e vermelho/fogo `#DC2626`) com **cenário 3D em tempo real (WebGL)**.
- **Narração interativa com Inteligência Artificial (ElevenLabs)**, incluindo leitura personalizada do **nome do participante**, bordões, curiosidades de palco e leitura das perguntas em inglês.
- **Explicação pedagógica imediata** após cada jogada para reforçar a regra gramatical cobrada.
- **Ranking único em tempo real** persistido no **Supabase** e hospedado na borda (*edge*) via **Cloudflare Workers**.

---

## 2. Como o Jogo Funciona (Experiência do Jogador)

### 2.1. Tela Inicial (`StartScreen.jsx`)
1. **Identificação do Jogador:**
   - O participante informa seu **Nome** (obrigatório) e sua **Matrícula** (opcional).
   - **Regra de Unicidade no Ranking:** O sistema consulta o Supabase para impedir que outra pessoa cadastre um nome já existente no ranking com matrícula diferente. Se for o mesmo jogador (mesmo Nome + Matrícula), ele pode jogar novamente e seu recorde só é atualizado se o novo prêmio for maior que o anterior.
2. **Modo Demo:** Permite testar o jogo rapidamente sem disputar o ranking oficial.
3. **Tutorial Interativo (`TutorialModal.jsx`):** Explica as regras, a escada de prêmios, os portos seguros e as ajudas disponíveis.
4. **Pódio / Ranking ao Vivo (`Leaderboard.jsx`):** Exibe os melhores colocados em tempo real.

### 2.2. Palco de Jogo (`GameScreen.jsx`)
A partida possui **10 níveis progressivos**, indo de **R$ 1.000** até **R$ 1.000.000**:

| Nível | Prêmio da Pergunta | Se Parar | Se Errar | Porto Seguro |
| :---: | :---: | :---: | :---: | :---: |
| 1 | R$ 1.000 | R$ 0 | R$ 0 | — |
| 2 | R$ 2.000 | R$ 1.000 | R$ 0 | — |
| 3 | **R$ 5.000** | R$ 2.000 | R$ 0 | Sim |
| 4 | R$ 10.000 | R$ 5.000 | R$ 5.000 | — |
| 5 | R$ 25.000 | R$ 10.000 | R$ 5.000 | — |
| 6 | **R$ 50.000** | R$ 25.000 | R$ 5.000 | Sim |
| 7 | R$ 100.000 | R$ 50.000 | R$ 50.000 | — |
| 8 | R$ 250.000 | R$ 100.000 | R$ 50.000 | — |
| 9 | R$ 500.000 | R$ 250.000 | R$ 50.000 | — |
| 10 | **R$ 1.000.000** | R$ 500.000 | R$ 0 | Pergunta Final (sem ajudas) |

- **Fluxo de Resposta e Suspense:**
  1. O jogador escolhe uma alternativa (`A`, `B`, `C` ou `D` — com clique ou pelo teclado).
  2. O apresentador pergunta: *"Você está certo disso? Posso perguntar?"* (barra laranja/fogo de confirmação).
  3. Ao confirmar (ou pressionar `Enter`), toca o som de suspense antes de revelar se acertou ou errou.
  4. **Feedback Didático:** Logo após a revelação, um painel exibe a explicação clara da regra gramatical ou técnica em português.

### 2.3. Sistema de Ajudas (`Lifelines.jsx` e `InteractiveLifelineModals.jsx`)
Disponíveis do nível 1 ao 9 (bloqueadas na pergunta final de R$ 1.000.000):
- **Cartas:** O jogador escolhe uma carta virada; ela elimina de 1 a 3 alternativas incorretas.
- **Universitários:** Simula ao vivo as respostas de estudantes da plateia com porcentagens de confiança.
- **Pular:** Substitui a questão atual por uma questão reserva do banco (sem repetir questões).
- **Parar:** Encerra a partida com segurança, garantindo o valor da coluna *Se Parar*.

### 2.4. Tela Final (`EndScreen.jsx`)
- Exibe o prêmio conquistado, disparo de confetes (`canvas-confetti`) na vitória e registra/atualiza automaticamente a pontuação no ranking do Supabase.

---

## 3. Conteúdo Pedagógico (`src/data/questions.js`)

O banco conta com **36 questões progressivas e não repetitivas**, embaralhadas a cada partida e com histórico para evitar repetição entre partidas seguidas:
- **Numbers & Python Indexing:** Números cardinais, ordinais (`45th -> forty-fifth`), decimais (`3.14 -> three point one four`) e indexação começando em 0.
- **Pronouns:** Pronomes sujeito/objeto (`We / us`) e demonstrativos (`This / That / These / Those`).
- **Present Perfect:** Uso de `since` (ponto no tempo) vs. `for` (duração).
- **Past Continuous:** Estrutura `was / were + verb-ing`.
- **Modal Verbs:** Permissão formal (`May I...`), obrigação (`must`) e recomendação (`should`).
- **Adverbs & Linking Words:** Advérbios invariáveis (`fast`, `hard`), marcadores temporais e conectivos.

O projeto também inclui o arquivo [Gabarito_Questoes_Show_Do_Milhao.pdf](./Gabarito_Questoes_Show_Do_Milhao.pdf) com todas as 36 questões e respostas comentadas para consulta.

---

## 4. Arquitetura Técnica (Do Código ao Jogador)

### 4.1. Stack Tecnológica
- **Frontend:** React 18, Vite 6, Tailwind CSS, Framer Motion, Lucide React, Canvas Confetti.
- **Gráficos 3D (WebGL):** Three.js, `@react-three/fiber` e `@react-three/drei`.
- **Áudio & IA de Voz:** ElevenLabs Text-to-Speech API (`eleven_multilingual_v2`), Web Audio API e Web Speech API (fallback).
- **Backend / Banco de Dados:** Supabase (PostgreSQL + Row Level Security + Realtime).
- **Hospedagem & Serverless Edge:** Cloudflare Workers (`wrangler`).

### 4.2. Cenário 3D em WebGL (`src/components/Stage3D.jsx`)
- Renderiza uma moeda dourada metálica 3D (`metalness={0.9}`, `roughness={0.15}`) com anéis luminosos e partículas em profundidade.
- A câmera e a iluminação reagem suavemente ao movimento do cursor do mouse (`useFrame`). Na tela inicial a moeda fica em destaque; durante o jogo, ela recua sutilmente para não atrapalhar a leitura das perguntas.

### 4.3. Motor de Voz com ElevenLabs e Áudio (`src/utils/sound.js` + `worker/index.js`)
O áudio funciona em **3 camadas integradas**:
1. **Saudação Personalizada em Tempo Real (`/api/tts`):**
   - Ao iniciar a partida, o frontend solicita `/api/tts?name=<NomeDoJogador>`.
   - O Cloudflare Worker ([worker/index.js](file:///c:/Users/Usuario/OneDrive/PROJETOS/Show%20Do%20Milh%C3%A3o%20-%20AV2%20Ingl%C3%AAs/worker/index.js)) chama a API do ElevenLabs usando a variável secreta `ELEVENLABS_API_KEY` (armazenada como *secret* segura na Cloudflare, nunca exposta no navegador) e retorna o áudio MP3: *"Ma ôe! Seja muito bem-vindo ao Show do Milhão, \<Nome\>!"*.
   - A resposta é cacheada em memória e por `Cache-Control` (24h) para evitar chamadas repetidas.
2. **Banco de 68 Faixas MP3 Pré-Geradas (`scripts/gerar-audios-elevenlabs.mjs`):**
   - Um script Node.js automatiza a geração em lote via API da ElevenLabs para `public/audios/`:
     - **32 falas do apresentador:** aberturas, transições, 6 curiosidades/dicas de palco (tocadas nos níveis pares), suspense, acertos, erros, vitória do milhão e falas das ajudas.
     - **36 leituras em inglês** (`public/audios/questions/<id>.mp3`), tocadas automaticamente logo após a fala do apresentador.
3. **Efeitos Sonoros Sintetizados (Web Audio API):**
   - Acordes de seleção, virada de carta, tambores de suspense, acerto, erro e fanfarra da vitória gerados diretamente no navegador sem depender de arquivos externos.

### 4.4. Banco de Dados e Ranking em Tempo Real (`src/lib/supabase.js` + `supabase/schema.sql`)
- Tabela `public.leaderboard` no PostgreSQL do Supabase com colunas `id`, `player_name`, `matricula`, `score` e `created_at`.
- Políticas de **Row Level Security (RLS)** habilitadas para leitura, inserção e atualização pública controlada pela lógica da aplicação.
- **Supabase Realtime** ativo na tabela para atualizar o pódio instantaneamente quando qualquer participante termina uma partida.

### 4.5. Arquitetura de Deploy (`wrangler.toml` + `worker/index.js`)
- O comando `npm run deploy` compila o React via Vite (`dist/`) e publica tudo em um único **Cloudflare Worker** (`show-do-milhao-tech`):
  - Requisições para `/api/tts` são processadas no edge pelo Worker (chamando a ElevenLabs com segurança).
  - Demais requisições servem os arquivos estáticos e áudios MP3 a partir do binding `env.ASSETS` com roteamento SPA.

---

## 5. Estrutura de Pastas do Código

```text
├── public/
│   ├── audios/                 # 32 falas do apresentador + 36 áudios das perguntas
│   └── logo-oficial.png        # Logotipo principal do jogo
├── scripts/
│   └── gerar-audios-elevenlabs.mjs  # Automação em lote da API ElevenLabs
├── src/
│   ├── components/             # StartScreen, GameScreen, EndScreen, Stage3D, Modais e Ranking
│   ├── data/questions.js       # Escada de prêmios e banco de 36 questões
│   ├── lib/supabase.js         # Conexão e regras de unicidade do ranking
│   └── utils/sound.js          # Motor de áudio (MP3 + /api/tts + Web Audio API)
├── supabase/schema.sql         # Script SQL da tabela e Realtime
├── worker/index.js             # Endpoint serverless /api/tts + assets no Cloudflare
├── wrangler.toml               # Configuração do deploy no Cloudflare Workers
└── Gabarito_Questoes_Show_Do_Milhao.pdf
```

---

## 6. Roteiro Sugerido para Apresentação em Slides (NotebookLM)

1. **Slide 1 — Capa:** Show do Milhão: Inglês Técnico — Gamificação, IA de Voz e WebGL.
2. **Slide 2 — Objetivo:** Transformar a revisão de Inglês Técnico (AV2) em uma experiência interativa, competitiva e didática.
3. **Slide 3 — Jornada do Jogador:** Login único -> Palco com 10 níveis -> Suspense ("Você está certo disso?") -> Explicação gramatical imediata.
4. **Slide 4 — Conteúdo e Gamificação:** 36 questões progressivas sem repetição + 4 ajudas clássicas (Cartas, Universitários, Pular, Parar) + Portos Seguros.
5. **Slide 5 — Arquitetura do Sistema:** Diagrama simples ligando React/Three.js -> Cloudflare Worker (`/api/tts` + Assets) -> ElevenLabs API & Supabase Realtime.
6. **Slide 6 — Destaques Técnicos (IA e 3D):** Cenário 3D em WebGL reativo ao mouse + Banco de 68 áudios MP3 e saudação dinâmica com o nome do aluno via ElevenLabs.
7. **Slide 7 — Segurança e Dados:** Chave da ElevenLabs protegida como *secret* no Worker, ranking sem duplicidade no Supabase e deploy global na borda.
8. **Slide 8 — Demonstração ao Vivo e Links:** QR Code / Link da aplicação no ar e repositório público no GitHub.
