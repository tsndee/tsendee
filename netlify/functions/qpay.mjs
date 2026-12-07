import { json, env, loadOrder, saveOrder, siteUrl, wrap } from './_lib.mjs';
const API = 'https://merchant.qpay.mn/v2';

async function token() {
    const r = await fetch(`${API}/auth/token`, { method: 'POST', headers: { Authorization: 'Basic ' + Buffer.from(`${env('QPAY_USERNAME')}:${env('QPAY_PASSWORD')}`).toString('base64') } });
    if (!r.ok) throw new Error('QPay auth ' + r.status);
    return (await r.json()).access_token;
}

// POST /api/qpay {orderId} -> QR, deep links
export default wrap(async (req) => {
    if (!env('QPAY_USERNAME') || !env('QPAY_INVOICE_CODE')) return json({ error: 'QPay тохируулагдаагүй байна' }, 503);
    const { orderId } = await req.json().catch(() => ({}));
    const o = await loadOrder(orderId);
    if (!o || o.method !== 'qpay') return json({ error: 'Захиалга олдсонгүй' }, 404);
    try {
        const t = await token();
        const r = await fetch(`${API}/invoice`, {
            method: 'POST', headers: { Authorization: `Bearer ${t}`, 'content-type': 'application/json' },
            body: JSON.stringify({
                invoice_code: env('QPAY_INVOICE_CODE'), sender_invoice_no: o.id, invoice_receiver_code: o.phone,
                invoice_description: `LAMY захиалга ${o.id}`, amount: o.total,
                callback_url: `${siteUrl()}/api/qpay-callback?id=${o.id}`
            })
        });
        const d = await r.json();
        if (!r.ok) return json({ error: d.message || 'QPay алдаа' }, 502);
        o.qpayInvoiceId = d.invoice_id; await saveOrder(o);
        return json({ qr_image: d.qr_image, qPay_shortUrl: d.qPay_shortUrl, urls: d.urls });
    } catch (e) { return json({ error: String(e.message) }, 502); }
});
export const config = { path: '/api/qpay' };
