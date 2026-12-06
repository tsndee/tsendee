# LAMY Mongolia — дэлгүүрийн апп

lamymongolia.mn сайтын загвар (цагаан дэвсгэр, Inter фонт, хар товч, слайдер, Special Edition мөр, mega-menu)-аар хийсэн mobile-first PWA.
Astro дээр суурилсан статик апп: 133 бүтээгдэхүүн, 11 ангилал, хайлт, сагс (localStorage), дэлгүүрүүдийн жагсаалт. Утсанд "Нүүр хуудсанд нэмэх" замаар апп шиг суулгана.

```
npm install
npm run dev      # localhost:4321
npm run build    # ./dist
```

- Бүтээгдэхүүний өгөгдөл: `src/data/products.json` (сайтаас татсан), зургууд нь lamymongolia.mn-ээс ачаалагдана.
- Сагсны "Захиалга илгээх" нь захиалгын текстийг info@businessgift.mn руу имэйлээр бэлдэнэ (backend байхгүй, төлбөрийн холболтгүй).
