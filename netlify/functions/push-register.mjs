import { getStore } from '@netlify/blobs';
import { json, wrap } from './_lib.mjs';
// Native апп төхөөрөмжийн push token-оо энд бүртгүүлнэ
export default wrap(async (req) => {
    if (req.method !== 'POST') return json({ error: 'method' }, 405);
    const { token, platform } = await req.json().catch(() => ({}));
    if (typeof token !== 'string' || token.length < 20 || token.length > 4096) return json({ error: 'bad token' }, 400);
    await getStore('push-tokens').setJSON(token.slice(0, 200), { token, platform: String(platform || '').slice(0, 10), at: new Date().toISOString() });
    return json({ ok: true });
});
export const config = { path: '/api/push-register' };
