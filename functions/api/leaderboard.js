/**
 * CLOUDFLARE PAGES EDGE FUNCTION / SUPABASE SERVER HANDLER
 * Endpoint: /api/leaderboard
 * Utiliza as variáveis de ambiente:
 * - SUPABASE_URL (https://ugutkqphycnolalidbka.supabase.co)
 * - SUPABASE_PUBLISHABLE_KEY (sb_publishable_MseS3EfyONv-OXbI2mKKRA_FD7aRbqr)
 * - SUPABASE_SECRET_KEY
 * - SUPABASE_JWKS_URL (https://ugutkqphycnolalidbka.supabase.co/auth/v1/.well-known/jwks.json)
 */

import { createClient } from '@supabase/supabase-js';

function criarClienteEdge(env) {
  const url = env.SUPABASE_URL || env.VITE_SUPABASE_URL || 'https://ugutkqphycnolalidbka.supabase.co';
  const key =
    env.SUPABASE_SECRET_KEY ||
    env.SUPABASE_PUBLISHABLE_KEY ||
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    'sb_publishable_MseS3EfyONv-OXbI2mKKRA_FD7aRbqr';

  return createClient(url, key);
}

export async function onRequestGet(context) {
  try {
    const supabase = criarClienteEdge(context.env || {});
    const { data, error } = await supabase
      .from('leaderboard')
      .select('*')
      .order('score', { ascending: false })
      .order('created_at', { ascending: true })
      .limit(10);

    if (error) throw error;

    return new Response(JSON.stringify({ data, source: 'supabase-edge' }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const supabase = criarClienteEdge(context.env || {});

    const payload = {
      player_name: (body.player_name || '').trim(),
      matricula: (body.matricula || 'VIP').trim(),
      score: Number(body.score) || 0,
    };

    const { data, error } = await supabase
      .from('leaderboard')
      .insert([payload])
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify({ data, source: 'supabase-edge' }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
