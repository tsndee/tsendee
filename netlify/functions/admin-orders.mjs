import { json, env, orders, wrap } from './_lib.mjs';
// GET /api/admin/orders  Authorization: Bearer <ADMIN_TOKEN>
export default wrap(async (req) => {
    if (!env('ADMIN_TOKEN') || req.headers.get('authorization') !== `Bearer ${env('ADMIN_TOKEN')}`) return json({ error: 'unauthorized' }, 401);
    const s = orders(); const { blobs } = await s.list();
    const all = (await Promise.all(blobs.map((b) => s.get(b.key, { type: 'json' })))).filter(Boolean);
    return json(all.sort((a, b) => b.created.localeCompare(a.created)));
});
export const config = { path: '/api/admin/orders' };
