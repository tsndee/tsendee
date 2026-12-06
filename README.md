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

## Android / iOS (App Store, Play Store)

Capacitor ашиглан вэб аппыг native төсөл болгосон (`android/`, `ios/`, app id: `mn.lamymongolia.app`).

```
npm run cap:android   # build + Android Studio нээнэ → Build > Generate Signed Bundle (.aab) → Play Console
npm run cap:ios       # build + Xcode нээнэ (зөвхөн Mac) → Product > Archive → App Store Connect
npm run cap:assets    # assets/ доторх лого, splash-аас дүрсүүдийг дахин үүсгэнэ
```

Шаардлага: Play Store — Google Play Developer данс ($25 нэг удаа); App Store — Apple Developer Program ($99/жил) ба Mac.
Вэб кодыг өөрчилсний дараа `npm run cap:sync` ажиллуулна.
