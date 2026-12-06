import { getStore } from '@netlify/blobs';
import { readFileSync } from 'node:fs';

let cache;
export const catalog = () => {
    if (!cache) {
        const f = new URL('../../src/data/products.json', import.meta.url);
        let raw;
        try { raw = readFileSync(f, 'utf8'); } catch { raw = readFileSync(process.cwd() + '/src/data/products.json', 'utf8'); }
        cache = new Map(JSON.parse(raw).products.map((p) => [p.id, p]));
    }
    return cache;
};
export const orders = () => getStore('orders');
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
export const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', ...cors } });
export const wrap = (fn) => async (req) => (req.method === 'OPTIONS' ? new Response(null, { status: 204, headers: cors }) : fn(req));
export const env = (k) => process.env[k] || '';
export const siteUrl = () => env('URL') || env('SITE_URL') || 'http://localhost:8888';

export async function saveOrder(o) { await orders().setJSON(o.id, o); return o; }
export async function loadOrder(id) { return /^[A-Z0-9]{8,16}$/.test(id || '') ? orders().get(id, { type: 'json' }) : null; }
export function newId() { return Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join(''); }
