// lamymongolia.mn-ээс бүтээгдэхүүн, үнийг дахин татаж src/data/products.json шинэчилнэ.
// Ажиллуулах: npm run sync
import { writeFileSync } from 'node:fs';
const BASE = 'https://lamymongolia.mn';
const cats = { fp: 'Үзэг', rb: 'Үзгэн бал', bp: 'Тосон бал', mp: 'Механик харандаа', multipen: 'Олон үйлдэлт', set: 'Бэлгийн сэт', ink: 'Шилтэй бэх', case: 'Арьсан гэр', notebooks: 'Дэвтэр', sale: 'Хямдрал', 'special-edition': 'Special Edition' };
const P = new Map();
for (const [slug] of Object.entries(cats)) {
    const html = await (await fetch(`${BASE}/shop/${slug}`)).text();
    for (const m of html.matchAll(/<div class="product-card">([\s\S]*?)<div class="product">/g)) {
        const c = m[1];
        const href = c.match(/href="(\/shop\/(\d+)\/products\/[^"]+)"/);
        const t = c.match(/product-card-title"[^>]*><b>([\s\S]*?)<\/b>/);
        const pr = c.match(/id-good-\d+-price">([\d,]+)/);
        const src = (c.split('product-pictures')[1] || '').match(/<img src="([^"]+)"/);
        if (!href || !t || !pr || !src) continue;
        const id = +href[2];
        const d = P.get(id) || { id, name: t[1].trim(), price: +pr[1].replace(/,/g, ''), img: src[1], path: href[1], cats: [], badge: (c.match(/class="pb-a">(.*?)<\/span>/) || [, ''])[1] };
        const old = c.match(/old-price[^>]*>([\d,]+)/); if (old) d.old = +old[1].replace(/,/g, '');
        if (!d.cats.includes(slug)) d.cats.push(slug);
        P.set(id, d);
    }
}
const products = [...P.values()].sort((a, b) => b.id - a.id);
if (products.length < 50) throw new Error('Хэт цөөн бүтээгдэхүүн олдлоо — сайтын бүтэц өөрчлөгдсөн байж магадгүй');
writeFileSync(new URL('../src/data/products.json', import.meta.url), JSON.stringify({ cats: Object.entries(cats).map(([slug, name]) => ({ slug, name })), products }, null, 1));
console.log(products.length, 'бүтээгдэхүүн хадгаллаа');
