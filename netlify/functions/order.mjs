import { catalog, json, saveOrder, newId, wrap } from './_lib.mjs';

export default wrap(async (req) => {
    if (req.method !== 'POST') return json({ error: 'method' }, 405);
    let b;
    try { b = await req.json(); } catch { return json({ error: 'bad json' }, 400); }
    const name = String(b.name || '').trim().slice(0, 80);
    const phone = String(b.phone || '').replace(/\D/g, '');
    const address = String(b.address || '').trim().slice(0, 300);
    const method = ['cod', 'qpay', 'storepay'].includes(b.method) ? b.method : 'cod';
    if (!name || phone.length !== 8) return json({ error: 'Нэр, 8 оронтой утасны дугаар шаардлагатай' }, 400);

    const cat = catalog();
    const items = [];
    for (const [id, q] of Object.entries(b.items || {})) {
        const p = cat.get(Number(id)); const qty = Math.floor(Number(q));
        if (!p || !(qty > 0 && qty <= 20)) continue;
        items.push({ id: p.id, name: p.name, price: p.price, qty });   // үнийг сервер талд авна
    }
    if (!items.length) return json({ error: 'Сагс хоосон' }, 400);
    const total = items.reduce((a, i) => a + i.price * i.qty, 0);
    if (method === 'storepay' && total < 100000) return json({ error: 'Storepay нь 100,000₮-с дээш дүнд ашиглагдана' }, 400);

    const order = { id: newId(), name, phone, address, method, items, total, status: 'new', paid: false, created: new Date().toISOString() };
    await saveOrder(order);
    return json({ id: order.id, total, method });
});
export const config = { path: '/api/order' };
