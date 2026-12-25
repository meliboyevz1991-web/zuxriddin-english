# Zuxriddin English Academy — Student Edition
Mustaqil o‘quvchilar uchun sayt. AI chatbot va AI API qo‘shilmagan.

## Netlify
ZIPni oching va ichidagi fayllarni mavjud GitHub repository asosiy (main) branch ildiziga yuklang. index.html, student.js, curriculum.js, videos.js, quizzes.js, vocab.js, fullscreen.js, practice.json, netlify.toml va barcha papkalar bir joyda bo‘lishi kerak. Build command bo‘sh (package.json’dagi kutubxonani Netlify o‘zi o‘rnatadi), publish directory `.`. Eski fayllarni almashtirishdan oldin zaxira nusxasini saqlang. Netlify loyihasi GitHub'ga ulangan bo‘lsa, commit orqali avtomatik deploy bo‘ladi.

## Hozirgi holat
- 33 original boshlang‘ich dars; 29 test to‘plami (ayrim savollar darslardan qayta ishlatiladi).
- A0–C1 Grammar va Vocabulary: to‘liq Destination kursi emas, original boshlang‘ich materiallar.
- General English: Grammar, Vocabulary, Listening, Speaking, Writing bo‘yicha 198 mavzuli videodars (YouTube, sayt ichidagi pleyerda), daraja filtri bilan. Ro‘yxat videos.js faylida.
- Listening: 26 videoda videoning o‘z matnidan tuzilgan test (listen.js), javobni videoning kerakli joyidan qayta tinglash mumkin. Imtihon videolariga (KET, PET, FCE va boshqalar) test qo‘shilmagan.
- Reading: 21 dars (A0–C1), har birida strategiya, original matn va IELTS uslubidagi mashq (reading.js). Matnlar kitobdan ko‘chirilmagan.
- Writing: A0–B1 dagi 22 videoda 8 tadan mashq va yozma topshiriq, B2–C1 uchun 12 ta xat va insho qo‘llanmasi (writing.js). O‘quvchi matnini admin sahifasida o‘qituvchi o‘qib, baho va izoh qo‘yadi. Namunalar original.
- Speaking: 33 videoning har birida gapirish mashqi (speaking.js). A0–B1: takrorlash va sodda savollar, B2–C1: 30/45 soniya, 1/2 daqiqalik taymer. Ovoz brauzerda yoziladi, serverga yuborilmaydi.
- Multilevel: faqat Writing, Speaking, Listening, Reading. Speaking: 121 savol, Part 1.1, 1.2, 2, 3 (multilevel.js; savollar Zuxriddin Academy Speaking botidan, namuna javoblar qayta yozilgan, rasmlar Unsplash havolalari).
- Grammar: 51 mavzuning har birida 12 savollik test (quizzes.js), video tugagach ochiladi.
- Vocabulary: 49 mavzu (A0–C1), har birida video, so‘zlar ro‘yxati va 12 savollik test (vocab.js). A0–A1 testlari so‘z va tarjima, A2–C1 testlari gap ichida ishlatish bo‘yicha. Matnlar original, kitobdan ko‘chirilmagan.
- Foydalanish qoidalari (#rules): `RULES`, `rulesPage` (student.js). Sayt saqlaydigan ma’lumot o‘zgarsa, matnni ham yangilang.
- Qo‘llanma (#help): `HELP`, `helpPage` (student.js).
- About Founder (#founder): `founderPage` (student.js), rasm assets/founder.jpg.
- IELTS: 6 ko‘nikma (#ielts/<ko‘nikma>), darslar umumiy ro‘yxatdan saralanadi (student.js, `IELTS`).
- IELTS va Multilevel ichida Practice tests va Mock test (#ielts/practice, #ielts/mock, #multilevel/practice, #multilevel/mock). Savollar original: exam-ielts.js, exam-multi.js; format exam-ielts.js boshida. Audio brauzer ovozida o‘qiladi. Mock javoblari va tugash vaqti `zea-student-exam` da saqlanadi. Ball jadvali taxminiy (student.js, `BANDS`, `multiLevel`).
- Haqiqiy IELTS testlari (#ielts/real): faqat ielts.org, British Council va IDP sahifalariga havolalar (student.js, `REAL_FULL`, `REAL_TASKS`). Savollar nusxalanmaydi. Havola ishlamay qolsa, yangisi ielts.org dagi "Academic sample test questions" sahifasida.
- Multilevel Writing (#multilevel/writing): yangi format, 12 variant. Bitta xat, Part 1.1 (~50 so‘z), Part 1.2 (120–150), Task 2 blog post (180–200). Savol, namuna va andozalar multi-writing.js da, hammasi original.
- Yozishni o‘rgatadigan 10 ta dars (#multilevel/writing/mw-learn-1…): multi-learn.js. 1 soatlik vaqt rejasi, tarjimali namuna, iboralar va 8 savolli mashq.
- Grammatika tushuntirishlari va mashqlari: grammar.js (hamma 51 mavzu; mashqlar A0 da 10, A1 da 12, A2 da 15, B1 da 16, B2 da 18, C1 da 20 ta). Natija ex-<mavzu id> kaliti bilan saqlanadi.
- Grammar Master va Vocabulary Master (/grammar-master/, /vocabulary-master/): o‘qituvchi tuzgan alohida sahifalar, har birida 20 mavzu (A2–B1). Natija gm-<n> va vm-<n> kaliti bilan saqlanadi. Savollar qatorida ajratkich `;`, undan keyin bo‘sh joy bo‘lmasligi kerak.
- IELTS bo‘limidagi to‘plamlar: /grammar-master-b1-b2/ (gm2-<n>), /vocabulary-master-b1-b2/ (vm2-<n>), /vocabulary-master-b2-c1/ (vm3-<n>). Mavzu uchala mashq tekshirilganda bajarilgan hisoblanadi; ro‘yxat student.js dagi `IELTS_MASTERS` da.
- Multilevel Full Mock 1 va Reading Mock 1 (/multilevel-mock-1/, /multilevel-reading-1/): o‘qituvchi bergan testlar. Ball `real-multilevel-…` kalitlari bilan, Writing esa yozma ishlar qatorida saqlanadi.
- IELTS Reading Passage 1 va 2 (/ielts-passage-1/, /ielts-passage-2/): o‘qituvchi bergan 24 tadan test. Ball `ir1-<n>` va `ir2-<n>` kalitlari bilan saqlanadi.
- IELTS Grammar qo‘llanmasi (/ielts-grammar/): 20 mavzu, matnlari units-1.js va units-2.js da (maydonlar izohi units-1.js boshida). Ball `ig-<n>` kaliti bilan saqlanadi.
- Matnli darslar (#text/...): grammatika va so‘z darslari grammar.js, vocab.js va quizzes.js dan, Speaking va Writing darslari texts.js dan olinadi.
- IELTS Vocabulary (/ielts-vocabulary/): 20 mavzu, matnlari topics-1.js va topics-2.js da. Ball `iv-<n>` kaliti bilan saqlanadi (n — sahifadagi tartib raqami).
- IELTS to‘plamlari (/ielts-tests/), olimpiada (/olympiad/) va SAT (/sat/): o‘qituvchi bergan testlar, ro‘yxati packs.js da. Har sahifadagi pack.js "Saytga qaytish" tugmasini qo‘yadi va ballni `data-key` kaliti bilan saqlaydi (rp1-, rp2-, rp3-, il-, if-, ol9-, ol10-, ol11-, od-, op-, sr-, sg-, sv-, sb-, sm-).
- 14 Smart Textbook/Club bo‘limi: arxivdan tanlangan materiallar bilan.
- Listening: A1, KET, PET, FCE, CAE uchun qisqa original brauzer ovozli mashqlar; Cambridge rasmiy tayyorlov havolalari. Rasmiy MP3 testlar nusxalanmagan.
- Daraja aniqlash testi (placement.js): har darajada 7 savol, 5 tasi to‘g‘ri bo‘lsa keyingi darajaga o‘tadi. Natijadan shaxsiy o‘qish rejasi tuziladi, admin sahifasida ham ko‘rinadi.
- Kirish: o‘quvchi ism va familiya yozadi (parolsiz). Natijalar Netlify Blobs’da saqlanadi (netlify/functions/student.mjs); kirmaganlarda faqat brauzerda.
- Admin sahifasi: /admin.html. Parol birinchi marta sinov havolasidagi (deploy preview) admin sahifasida yaratiladi, bazada faqat xeshi turadi.
- Smart Textbook ichidagi ayrim audio/media tashqi xizmatlarga bog‘liq. Ularning mavjudligi, tarqatish huquqlari va barcha eski funksiyalarni ommaga chiqarishdan avval tekshiring.
- Yangi JavaScript sintaksisi, savol ma’lumotlari tekshirildi. Brauzer sinovi muhitdagi tarmoq cheklovi sabab bajarilmadi.

## Cloudflare Pages
- Sayt fayllari ildizda, server qismi `functions/api/` va `server/lib.js` da. Natijalar D1 bazasida saqlanadi, jadvallar o‘zi ochiladi.
- Workers & Pages > Create application > Pages > Import an existing Git repository. Production branch: `cloudflare`, Build command: bo‘sh, Build output directory: `/`.
- 3D (scene3d.js, kutubxonasiz WebGL): bosh sahifadagi darajalar xaritasi (`bindMap`, student.js) va Top 5 oynasidagi kuboklar. WebGL yo‘q qurilmada oddiy ko‘rinish qoladi.
- Foydalanish vaqti: time.js hamma sahifaga ulanadi (yangi HTML sahifa qo‘shsangiz, unga ham `<script defer src="/time.js"></script>` yozing), functions/api/time.js `usage` jadvaliga yozadi, admin sahifasida “Foydalanish vaqti” bo‘limi.
- Settings > Bindings > Add > D1 database: Variable name `DB`.
- Settings > Variables and Secrets: `ADMIN_PASSWORD` nomli Secret, kamida 10 belgi. Admin paroli shu.
- Bindings va Secret qo‘shilgach, Deployments bo‘limida Retry deployment bosiladi.
- Eski saytdagi natijalar: admin sahifasi > Eski saytdagi natijalarni ko‘chirish.
