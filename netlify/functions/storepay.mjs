import { json, env, loadOrder, saveOrder, siteUrl, wrap } from './_lib.mjs';
const AUTH = 'https://service.storepay.mn/merchant-uaa/oauth/token';
const API = 'https://service.storepay.mn/merchant';

async function token() {
    const basic = Buffer.from(`${env('STOREPAY_CLIENT_ID')}:${env('STOREPAY_CLIENT_SECRET')}`).toString('base64');
    const r = await fetch(AUTH, {
        method: 'POST', headers: { Authorization: `Basic ${basic}`, 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ grant_type: 'password', username: env('STOREPAY_USERNAME'), password: env('STOREPAY_PASSWORD') })
    });
    const d = await r.json();
    if (!d.access_token) throw new Error('Storepay auth алдаа');
    return d.access_token;
}

// POST {orderId} -> нэхэмжлэл илгээнэ; GET ?id= -> төлөв шалгана
export default wrap(async (req) => {
    if (!env('STOREPAY_CLIENT_ID') || !env('STOREPAY_STORE_ID')) return json({ error: 'Storepay тохируулагдаагүй байна' }, 503);
    try {
        const t = await token();
        if (req.method === 'GET') {
            const o = await loadOrder(new URL(req.url).searchParams.get('id'));
            if (!o?.storepayRequestId) return json({ error: 'not found' }, 404);
            const r = await fetch(`${API}/loan/checkRequest/${o.storepayRequestId}`, { headers: { Authorization: `Bearer ${t}` } });
            const d = await r.json();
            if (d.value === true || d.status === 'SUCCESS') { o.paid = true; o.status = 'paid'; await saveOrder(o); }
            return json({ paid: o.paid, raw: d });
        }
        const { orderId } = await req.json().catch(() => ({}));
        const o = await loadOrder(orderId);
        if (!o || o.method !== 'storepay') return json({ error: 'Захиалга олдсонгүй' }, 404);
        const r = await fetch(`${API}/loan`, {
            method: 'POST', headers: { Authorization: `Bearer ${t}`, 'content-type': 'application/json' },
            body: JSON.stringify({ storeId: env('STOREPAY_STORE_ID'), mobileNumber: o.phone, description: `LAMY ${o.id}`, amount: o.total, callbackUrl: `${siteUrl()}/api/storepay?id=${o.id}` })
        });
        const d = await r.json();
        o.storepayRequestId = d.requestId; await saveOrder(o);
        return json({ message: d.message || 'Нэхэмжлэл Storepay апп руу илгээгдлээ', requestId: d.requestId });
    } catch (e) { return json({ error: String(e.message) }, 502); }
});
export const config = { path: '/api/storepay' };
