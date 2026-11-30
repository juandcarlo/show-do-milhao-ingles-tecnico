const DEFAULT_VOICE_ID = 'IKne3meq5aSn9XLyUdCD';
const MODEL_ID = 'eleven_multilingual_v2';

async function handleTtsRequest(request, url, env) {
  let rawName = url.searchParams.get('name') || '';

  if (request.method === 'POST' && !rawName) {
    try {
      const body = await request.json();
      rawName = body?.name || '';
    } catch {
      rawName = '';
    }
  }

  const safeName = String(rawName)
    .replace(/[^\p{L}\p{N}\s.'-]/gu, '')
    .trim()
    .slice(0, 60);

  if (!safeName) {
    return new Response(JSON.stringify({ error: 'Nome inválido.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const apiKey = env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'ELEVENLABS_API_KEY não configurada.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const voiceId = env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE_ID;
  const text = `Ma ôe! Seja muito bem-vindo ao Show do Milhão, ${safeName}!`;

  const elevenRes = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.24,
        similarity_boost: 0.78,
        style: 0.68,
        use_speaker_boost: true,
      },
    }),
  });

  if (!elevenRes.ok) {
    return new Response(JSON.stringify({ error: 'Falha ao gerar áudio na ElevenLabs.' }), {
      status: elevenRes.status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(elevenRes.body, {
    status: 200,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/tts' && (request.method === 'GET' || request.method === 'POST')) {
      return handleTtsRequest(request, url, env);
    }

    return env.ASSETS.fetch(request);
  },
};
