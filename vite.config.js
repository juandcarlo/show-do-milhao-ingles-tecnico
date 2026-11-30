import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function localElevenLabsTtsPlugin(env) {
  return {
    name: 'local-elevenlabs-tts',
    configureServer(server) {
      server.middlewares.use('/api/tts', async (req, res) => {
        try {
          const reqUrl = new URL(req.url || '/', 'http://localhost');
          const safeName = String(reqUrl.searchParams.get('name') || '')
            .replace(/[^\p{L}\p{N}\s.'-]/gu, '')
            .trim()
            .slice(0, 60);

          if (!safeName || !env.ELEVENLABS_API_KEY) {
            res.statusCode = safeName ? 503 : 400;
            res.end();
            return;
          }

          const voiceId = env.ELEVENLABS_VOICE_ID || 'IKne3meq5aSn9XLyUdCD';
          const elevenRes = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
            method: 'POST',
            headers: {
              'xi-api-key': env.ELEVENLABS_API_KEY,
              'Content-Type': 'application/json',
              Accept: 'audio/mpeg',
            },
            body: JSON.stringify({
              text: `Ma ôe! Seja muito bem-vindo ao Show do Milhão, ${safeName}!`,
              model_id: 'eleven_multilingual_v2',
              voice_settings: {
                stability: 0.24,
                similarity_boost: 0.78,
                style: 0.68,
                use_speaker_boost: true,
              },
            }),
          });

          if (!elevenRes.ok) {
            res.statusCode = elevenRes.status;
            res.end();
            return;
          }

          const arrayBuffer = await elevenRes.arrayBuffer();
          res.setHeader('Content-Type', 'audio/mpeg');
          res.end(Buffer.from(arrayBuffer));
        } catch {
          res.statusCode = 500;
          res.end();
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), localElevenLabsTtsPlugin(env)],
    define: {
      'import.meta.env.SUPABASE_URL': JSON.stringify(env.SUPABASE_URL || env.VITE_SUPABASE_URL || ''),
      'import.meta.env.SUPABASE_PUBLISHABLE_KEY': JSON.stringify(
        env.SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY || ''
      ),
      'import.meta.env.SUPABASE_JWKS_URL': JSON.stringify(
        env.SUPABASE_JWKS_URL || env.VITE_SUPABASE_JWKS_URL || ''
      ),
    },
  };
});
