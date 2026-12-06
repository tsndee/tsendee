import data from './products.json';

export const BASE = 'https://lamymongolia.mn';
export const img = (p: string, big = false) => BASE + (big ? p.replace(/m\.webp$/, '.webp') : p);
export const money = (n: number) => n.toLocaleString('en-US') + '₮';

export type Product = { id: number; name: string; price: number; img: string; path: string; cats: string[]; badge: string; old?: number };
export const products = data.products as Product[];
export const cats = data.cats as { slug: string; name: string }[];

export const menu = [
    { title: 'Бичих хэрэгсэл', items: ['fp', 'rb', 'bp', 'mp', 'multipen'] },
    { title: 'Special Edition', items: ['special-edition'] },
    { title: 'Бэлэг & Сэт', items: ['set'] },
    { title: 'Бэх & Запас', items: ['ink', 'case', 'notebooks'] },
    { title: 'Хямдрал', items: ['sale'], sale: true }
];

export const stores = [
    { name: 'LAMY Шангри-Ла Молл', where: '3 давхарт', phone: ['99269628'] },
    { name: 'LAMY Улаанбаатар Их Дэлгүүр', where: '1 давхарт', phone: ['99171327'] },
    { name: 'LAMY Sila centre', where: '2 давхарт', phone: ['88811830', '86858867'] }
];

export const slides = [
    { img: '/slide/slider12.jpg', title: '2026 Онцлох загвар LAMY AL-star Disco & Rollerskate', id: 265 },
    { img: '/slide/slider13.jpg', title: 'Онцлох загвар LAMY Safari Meteora & Meteorite', id: 267 },
    { img: '/slide/slider9.png', title: 'LAMY AL-star Үзэг & Үзэгний гэртэй Denim', id: 256 },
    { img: '/slide/slider10.png', title: 'LAMY AL-star Үзэг & Үзэгний гэртэй Aubergine', id: 257 },
    { img: '/slide/slider11.webp', title: '2026 Онцлох загвар LAMY AL-star Flamingo & Pine', id: 250 }
];
