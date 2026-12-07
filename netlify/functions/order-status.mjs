import { json, loadOrder, wrap } from './_lib.mjs';
export default wrap(async (req) => {
    const o = await loadOrder(new URL(req.url).searchParams.get('id'));
    return o ? json({ id: o.id, status: o.status, paid: o.paid, total: o.total }) : json({ error: 'not found' }, 404);
});
export const config = { path: '/api/order-status' };
