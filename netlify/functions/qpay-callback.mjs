import { json, env, loadOrder, saveOrder, wrap } from './_lib.mjs';
const API = 'https://merchant.qpay.mn/v2';

// QPay энд дуудна; бид өөрөө payment/check-ээр баталгаажуулна (callback-д итгэхгүй)
export default wrap(async (req) => {
    const id = new URL(req.url).searchParams.get('id');
    const o = await loadOrder(id);
    if (!o?.qpayInvoiceId) return json({ ok: false }, 404);
    const t = await (await fetch(`${API}/auth/token`, { method: 'POST', headers: { Authorization: 'Basic ' + Buffer.from(`${env('QPAY_USERNAME')}:${env('QPAY_PASSWORD')}`).toString('base64') } })).json();
    const r = await fetch(`${API}/payment/check`, {
        method: 'POST', headers: { Authorization: `Bearer ${t.access_token}`, 'content-type': 'application/json' },
        body: JSON.stringify({ object_type: 'INVOICE', object_id: o.qpayInvoiceId, offset: { page_number: 1, page_limit: 100 } })
    });
    const d = await r.json();
    if ((d.rows || []).some((p) => p.payment_status === 'PAID')) { o.paid = true; o.status = 'paid'; await saveOrder(o); }
    return json({ ok: true, paid: o.paid });
});
export const config = { path: '/api/qpay-callback' };
