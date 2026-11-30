/**
 * MOTOR DE ÁUDIO & VOZ DO APRESENTADOR (MP3 de Estúdio + Web Audio API + Fallback)
 * - Suporta banco expandido de 32 falas/curiosidades + 36 áudios das perguntas
 * - Encadeia automaticamente: bordão/curiosidade -> leitura da pergunta
 */

class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.voiceEnabled = true;
    this.cachedVoice = null;
    this.currentAudio = null;
    this.audioExistsCache = new Map();
    this.dynamicGreetingCache = new Map();
    this.speechSequenceId = 0;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) {
      this.stopSpeech();
    }
  }

  setVoiceEnabled(enabled) {
    this.voiceEnabled = Boolean(enabled);
    if (!this.voiceEnabled) {
      this.stopSpeech();
    }
  }

  playWarmNote(freq, { type = 'sine', duration = 0.25, delay = 0, volume = 0.09, cutoff = 1800 } = {}) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      const startTime = this.ctx.currentTime + delay;

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.04);
    } catch {
      // Ignorar bloqueio de autoplay
    }
  }

  playChord(freqs, options = {}) {
    freqs.forEach((f) => this.playWarmNote(f, options));
  }

  playSelect() {
    this.playWarmNote(392.0, { type: 'sine', duration: 0.14, delay: 0, volume: 0.08 });
    this.playWarmNote(523.25, { type: 'sine', duration: 0.18, delay: 0.045, volume: 0.08 });
  }

  playCardFlip() {
    this.playWarmNote(329.63, { type: 'sine', duration: 0.12, delay: 0, volume: 0.07 });
    this.playWarmNote(440.0, { type: 'triangle', duration: 0.16, delay: 0.05, volume: 0.08, cutoff: 1400 });
    this.playWarmNote(659.25, { type: 'sine', duration: 0.22, delay: 0.1, volume: 0.08 });
  }

  playDrumrollSuspense() {
    if (this.muted) return;
    this.playChord([261.63, 329.63, 392.0], { type: 'triangle', duration: 0.35, delay: 0.0, volume: 0.055, cutoff: 1100 });
    this.playChord([293.66, 349.23, 440.0], { type: 'triangle', duration: 0.35, delay: 0.3, volume: 0.065, cutoff: 1250 });
    this.playChord([329.63, 392.0, 493.88], { type: 'triangle', duration: 0.35, delay: 0.6, volume: 0.075, cutoff: 1400 });
    this.playChord([392.0, 493.88, 587.33], { type: 'triangle', duration: 0.45, delay: 0.9, volume: 0.085, cutoff: 1600 });
  }

  playCorrect() {
    this.playChord([261.63, 329.63, 392.0], { type: 'triangle', duration: 0.22, delay: 0.0, volume: 0.08, cutoff: 1800 });
    this.playChord([329.63, 392.0, 523.25], { type: 'triangle', duration: 0.24, delay: 0.14, volume: 0.09, cutoff: 2000 });
    this.playChord([392.0, 523.25, 659.25], { type: 'sine', duration: 0.48, delay: 0.28, volume: 0.1 });
  }

  playWrong() {
    this.playChord([196.0, 233.08, 293.66], { type: 'triangle', duration: 0.45, delay: 0.0, volume: 0.09, cutoff: 750 });
    this.playChord([146.83, 174.61, 220.0], { type: 'triangle', duration: 0.65, delay: 0.26, volume: 0.1, cutoff: 620 });
  }

  playLifeline() {
    this.playChord([349.23, 440.0, 523.25], { type: 'sine', duration: 0.28, delay: 0.0, volume: 0.08 });
    this.playChord([440.0, 523.25, 659.25], { type: 'sine', duration: 0.35, delay: 0.12, volume: 0.08 });
  }

  playVictory() {
    const frases = [
      { chord: [261.63, 329.63, 392.0], t: 0.0, d: 0.22 },
      { chord: [329.63, 392.0, 523.25], t: 0.18, d: 0.22 },
      { chord: [392.0, 523.25, 659.25], t: 0.36, d: 0.26 },
      { chord: [523.25, 659.25, 783.99, 1046.5], t: 0.58, d: 0.75 },
    ];
    frases.forEach((f) => {
      this.playChord(f.chord, { type: 'triangle', duration: f.d, delay: f.t, volume: 0.08, cutoff: 2200 });
    });
  }

  getVoiceByLang(langPrefix) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (voices.length === 0) return null;

    const matching = voices.filter(
      (v) => v.lang && v.lang.toLowerCase().startsWith(langPrefix.toLowerCase())
    );
    return (
      matching.find((v) => /google|microsoft|natural|daniel|antonio|aria/i.test(v.name)) ||
      matching[0] ||
      null
    );
  }

  stopSpeech() {
    this.speechSequenceId += 1;
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // Ignorar
      }
      this.currentAudio = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignorar
      }
    }
  }

  async checkAudioExists(url) {
    if (this.audioExistsCache.has(url)) {
      return this.audioExistsCache.get(url);
    }
    try {
      const res = await fetch(url, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      const exists = res.ok && (contentType.includes('audio') || contentType.includes('octet-stream'));
      this.audioExistsCache.set(url, exists);
      return exists;
    } catch {
      this.audioExistsCache.set(url, false);
      return false;
    }
  }

  async playFirstAvailableMp3(candidates, seqId) {
    if (!candidates || candidates.length === 0) return false;
    const shuffled = [...candidates].sort(() => Math.random() - 0.5);

    for (const url of shuffled) {
      if (this.speechSequenceId !== seqId) return false;
      const exists = await this.checkAudioExists(url);
      if (exists) {
        return this.tryPlayMp3(url, seqId);
      }
    }
    return false;
  }

  async tryPlayMp3(url, seqId) {
    if (this.speechSequenceId !== seqId) return false;
    const exists = await this.checkAudioExists(url);
    if (!exists || this.speechSequenceId !== seqId) return false;

    return new Promise((resolve) => {
      try {
        const audio = new Audio(url);
        audio.volume = 0.95;
        this.currentAudio = audio;
        audio.onended = () => {
          if (this.currentAudio === audio) this.currentAudio = null;
          resolve(true);
        };
        audio.onerror = () => resolve(false);
        audio.play().catch(() => resolve(false));
      } catch {
        resolve(false);
      }
    });
  }

  speakWebSpeech(texto, lang = 'pt-BR', humor = 'normal', onDone = null) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onDone) onDone();
      return;
    }
    try {
      const textoLimpo = String(texto || '')
        .replace(/R\$\s*/g, 'reais ')
        .replace(/(\d+)\.(\d{3})\.(\d{3})/g, '$1$2$3')
        .replace(/(\d+)\.(\d{3})/g, '$1$2')
        .replace(/___+/g, 'blank');

      const utterance = new SpeechSynthesisUtterance(textoLimpo);
      utterance.lang = lang;

      const voice = this.getVoiceByLang(lang);
      if (voice) utterance.voice = voice;

      if (lang.startsWith('en')) {
        utterance.pitch = 1.05;
        utterance.rate = 0.96;
      } else if (humor === 'suspense') {
        utterance.pitch = 1.15;
        utterance.rate = 0.96;
      } else if (humor === 'acerto' || humor === 'milhao') {
        utterance.pitch = 1.28;
        utterance.rate = 1.12;
      } else if (humor === 'erro') {
        utterance.pitch = 0.98;
        utterance.rate = 0.95;
      } else {
        utterance.pitch = 1.2;
        utterance.rate = 1.07;
      }

      utterance.volume = 0.95;

      if (onDone) {
        let finished = false;
        const finish = () => {
          if (finished) return;
          finished = true;
          onDone();
        };
        utterance.onend = finish;
        utterance.onerror = finish;
        setTimeout(finish, 4500);
      }

      window.speechSynthesis.speak(utterance);
    } catch {
      if (onDone) onDone();
    }
  }

  speakWebSpeechAsync(texto, lang = 'pt-BR', humor = 'normal', seqId = null) {
    if (seqId !== null && this.speechSequenceId !== seqId) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      this.speakWebSpeech(texto, lang, humor, resolve);
    });
  }

  async tryPlayDynamicGreeting(playerName, seqId) {
    const nomeLimpo = String(playerName || '').trim();
    if (!nomeLimpo || this.speechSequenceId !== seqId) return false;

    try {
      let audioUrl = this.dynamicGreetingCache.get(nomeLimpo.toLowerCase());
      if (!audioUrl) {
        const res = await fetch(`/api/tts?name=${encodeURIComponent(nomeLimpo)}`);
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('audio')) {
          return false;
        }
        const blob = await res.blob();
        audioUrl = URL.createObjectURL(blob);
        this.dynamicGreetingCache.set(nomeLimpo.toLowerCase(), audioUrl);
      }

      if (this.speechSequenceId !== seqId) return false;

      return new Promise((resolve) => {
        try {
          const audio = new Audio(audioUrl);
          audio.volume = 0.95;
          this.currentAudio = audio;
          audio.onended = () => {
            if (this.currentAudio === audio) this.currentAudio = null;
            resolve(true);
          };
          audio.onerror = () => resolve(false);
          audio.play().catch(() => resolve(false));
        } catch {
          resolve(false);
        }
      });
    } catch {
      return false;
    }
  }

  /**
   * Narração interativa do apresentador:
   * - Na abertura, lê o nome do participante via ElevenLabs (/api/tts) antes do bordão inicial
   * - Escolhe aleatoriamente entre várias faixas MP3 do mesmo evento (incluindo comentários e curiosidades!)
   * - Ao iniciar uma pergunta, toca a intro/curiosidade e em seguida lê a pergunta (/audios/questions/<id>.mp3)
   */
  async speakHost(
    texto,
    humor = 'normal',
    evento = null,
    questaoId = null,
    questaoTexto = null,
    playerName = null
  ) {
    if (this.muted || !this.voiceEnabled) return;
    this.stopSpeech();
    const seqId = this.speechSequenceId;

    if (evento === 'abertura' && playerName && String(playerName).trim()) {
      await this.tryPlayDynamicGreeting(playerName, seqId);
      if (this.speechSequenceId !== seqId) return;
    }

    const mapaEventos = {
      abertura: ['/audios/abertura.mp3', '/audios/abertura-2.mp3'],
      proxima: ['/audios/proxima-1.mp3', '/audios/proxima-2.mp3', '/audios/proxima-3.mp3', '/audios/proxima-4.mp3'],
      comentario: [
        '/audios/comentario-1.mp3',
        '/audios/comentario-2.mp3',
        '/audios/comentario-3.mp3',
        '/audios/comentario-4.mp3',
        '/audios/comentario-5.mp3',
        '/audios/comentario-6.mp3',
      ],
      suspense: ['/audios/suspense.mp3', '/audios/suspense-2.mp3', '/audios/suspense-3.mp3'],
      confirmando: ['/audios/confirmando.mp3', '/audios/confirmando-2.mp3', '/audios/confirmando-3.mp3'],
      acerto: ['/audios/acerto-1.mp3', '/audios/acerto-2.mp3', '/audios/acerto-3.mp3', '/audios/acerto-4.mp3'],
      porto_seguro: ['/audios/porto-seguro.mp3', '/audios/porto-seguro-2.mp3'],
      erro: ['/audios/erro.mp3', '/audios/erro-2.mp3'],
      milhao: ['/audios/milhao.mp3'],
      pergunta_milhao: ['/audios/pergunta-milhao.mp3'],
      parar: ['/audios/parar.mp3'],
      pular: ['/audios/pular.mp3'],
      cartas: ['/audios/cartas.mp3'],
      universitarios: ['/audios/universitarios.mp3'],
    };

    const candidatos = mapaEventos[evento] || [];
    const tocouEvento = await this.playFirstAvailableMp3(candidatos, seqId);
    if (this.speechSequenceId !== seqId) return;

    // Se for início de pergunta, lê também o áudio da pergunta logo após a fala do apresentador!
    if ((evento === 'abertura' || evento === 'proxima' || evento === 'comentario' || evento === 'pular' || evento === 'pergunta_milhao') && questaoId) {
      const tocouPergunta = await this.tryPlayMp3(`/audios/questions/${questaoId}.mp3`, seqId);
      if (tocouPergunta) return;

      // Se a fala principal foi MP3 mas a pergunta ainda não tem MP3, lê a pergunta em inglês via Web Speech
      if (tocouEvento && questaoTexto && this.speechSequenceId === seqId) {
        this.speakWebSpeech(questaoTexto, 'en-US', 'normal');
        return;
      }
    }

    if (tocouEvento) return;

    // Fallback final caso não exista MP3 do evento
    if (this.speechSequenceId === seqId) {
      this.speakWebSpeech(texto, 'pt-BR', humor);
    }
  }
}

export const sound = new SoundManager();
export default sound;
