// Multilevel Writing: yozishni o'rgatadigan darslar. Hamma misol va savol original.
// steps: [sarlavha, tushuntirish]. build: namuna bo'laklari [vazifasi, inglizcha, tarjima]. say: [guruh, [inglizcha, tarjima]…]. avoid: [xato, to'g'ri, sabab].
// quiz: 1-qator qoida, keyin savol|to'g'ri javob|xato|xato (quizzes.js bilan bir xil). go: shu darsdan keyin yoziladigan variant.
(() => {
const LETTER = {q: 'You are a member of a chess club. You receive this email from the club.', uz: 'Siz shaxmat klubi a’zosisiz. Klubdan shu xat keldi.', parts: [
['Yangilik', 'Dear Members, From next month, the chess club will meet only on Mondays instead of three times a week.', 'Hurmatli a’zolar, kelasi oydan shaxmat klubi haftada uch marta emas, faqat dushanba kunlari yig‘iladi.'],
['Yana ikkita o‘zgarish', 'We are also moving to a smaller room, and each visit will cost $3.', 'Shuningdek, kichikroq xonaga ko‘chamiz va har bir tashrif 3 dollar bo‘ladi.'],
['Ularning sababi', 'This will help us to pay the rent.', 'Bu bizga ijara haqini to‘lashga yordam beradi.'],
['Sizdan nima kutilyapti', 'If you do not agree, please write to us. Best wishes, Club Organiser', 'Rozi bo‘lmasangiz, bizga yozing. Eng yaxshi tilaklar bilan, klub tashkilotchisi']]};
window.ZA_MULTI_LEARN = [
{id: 'mw-learn-1', t: 'Imtihon tuzilishi va 1 soatlik reja', uz: 'Uchta topshiriq, 60 daqiqa', go: 'mw-1',
about: 'Writing qismida uchta topshiriq bor va hammasiga jami 1 soat beriladi. Vaqt har bir topshiriqqa alohida bo‘linmaydi, uni o‘zingiz taqsimlaysiz. Ko‘pchilik Part 1.1 ga ko‘p vaqt sarflab, blog postni tugata olmay qoladi. Shuning uchun avval reja tuzamiz.',
time: [['Part 1.1', '10 daqiqa', '1 daqiqa reja, 7 daqiqa yozish, 2 daqiqa tekshirish'], ['Part 1.2', '20 daqiqa', '3 daqiqa reja, 14 daqiqa yozish, 3 daqiqa tekshirish'], ['Task 2', '30 daqiqa', '5 daqiqa reja, 21 daqiqa yozish, 4 daqiqa tekshirish']],
steps: [['Xatni ikki marta o‘qing', 'Birinchi marta umumiy ma’noni tushuning. Ikkinchi marta hamma o‘zgarishlarni belgilang. Odatda ular ikki yoki uchta bo‘ladi.'],
['Har bir o‘zgarish yoniga fikringizni yozing', 'Bu menga nega yoqmaydi? Nima taklif qilaman? Ikki-uch so‘z yetadi. Shu qaydlar 1.1 va 1.2 ning ikkalasiga ham ishlaydi.'],
['Kimga yozayotganingizni aniqlang', 'Part 1.1 do‘stga, Part 1.2 rahbariyatga, Task 2 esa blog o‘quvchilariga. O‘quvchi o‘zgarsa, til ham o‘zgaradi.'],
['Soatga qarab yozing', '10-daqiqada Part 1.2 ga, 30-daqiqada blog postga o‘ting. Topshiriq tugamagan bo‘lsa ham o‘ting: oxirida qaytib to‘ldirasiz.'],
['So‘zlar sonini oldindan biling', 'Uchala matnda jami taxminan 350–400 so‘z yozasiz. Qo‘lyozmangizda bir qatorga nechta so‘z sig‘ishini bilsangiz, har safar sanab o‘tirmaysiz.']],
buildTitle: 'Xatni birga tahlil qilamiz', build: LETTER,
why: 'Bu xatda uchta o‘zgarish bor: faqat dushanba, kichik xona, 3 dollar. Hammasiga javob berish shart emas. Part 1.1 da bittasi, Part 1.2 da ikkitasi yetadi.',
say: [['Xatda ko‘p uchraydigan so‘zlar', ['instead of', 'o‘rniga'], ['will not be allowed', 'ruxsat berilmaydi'], ['from next month', 'kelasi oydan'], ['the price will not change', 'narx o‘zgarmaydi']], ['Reja uchun savollar', ['What is changing?', 'Nima o‘zgaryapti?'], ['Why is it a problem for me?', 'Bu men uchun nega muammo?'], ['What can they do instead?', 'Buning o‘rniga nima qilishlari mumkin?']]],
avoid: [['Part 1.1 ga 25 daqiqa sarflash', '10 daqiqada tugatib, keyingisiga o‘tish', 'Eng uzun matn oxirida turadi, unga vaqt kerak.'], ['Avval qoralama, keyin hammasini ko‘chirish', 'Qisqa reja, keyin birdaniga toza yozish', '1 soat ichida ikki marta yozishga vaqt yetmaydi.'], ['Xatdagi gaplarni aynan ko‘chirish', 'O‘sha fikrni o‘z so‘zingiz bilan aytish', 'Ko‘chirilgan gap sizning ingliz tilingizni ko‘rsatmaydi.']],
quiz: `Jami 60 daqiqa: Part 1.1 ga 10, Part 1.2 ga 20, Task 2 ga 30 daqiqa. Har birida reja va tekshirish vaqti ham bor.
Uchala topshiriqqa jami qancha vaqt beriladi?|1 soat|1,5 soat|Har biriga 1 soatdan
Tavsiya qilingan rejada eng ko‘p vaqt qaysi topshiriqqa ajratiladi?|Task 2|Part 1.1|Part 1.2
Rejaga ko‘ra 30-daqiqada nima qilasiz?|Blog postni boshlaysiz|Part 1.1 ni tugatasiz|Hamma matnni tekshirasiz
10 daqiqa o‘tdi, Part 1.1 da oxirgi gap qoldi. Nima qilasiz?|Gapni tez yakunlab, Part 1.2 ga o‘tasiz|Hammasini qaytadan yozasiz|Yana 10 daqiqa ishlaysiz
Xatda “instead of three times a week” nimani bildiradi?|Avval haftada uch marta edi|Endi haftada uch marta bo‘ladi|Uch hafta dam olinadi
Yozishdan oldin nima qilgan ma’qul?|Qisqa reja tuzish|To‘liq qoralama yozish|Darhol yozishni boshlash
Part 1.2 da nechta o‘zgarish haqida yozish yetarli?|Ikkita|Faqat salomlashish|Kamida beshta
Oxirgi daqiqalarda eng foydali ish qaysi?|Fe’l va imloni tekshirish|Yangi mavzu boshlash|Matnni bezash`},
{id: 'mw-learn-2', t: 'Part 1.1: do‘stga email', uz: 'Norasmiy email, taxminan 50 so‘z', go: 'mw-2',
about: 'Bu eng qisqa topshiriq. Do‘stingizga voqeani aytasiz, his-tuyg‘ungizni bildirasiz va nima qilish kerakligini taklif qilasiz. Xuddi telefonda yozgandek sodda va jonli yozing. Vaqt: 10 daqiqa.',
steps: [['Hi va ism', 'Bitta qator: Hi Daler, Rasmiy Dear Sir bu yerda g‘alati eshitiladi.'], ['Voqeani bitta gapda ayting', 'Do‘stingiz ham shu xatni olgan, shuning uchun uni qayta hikoya qilmang. Eng muhim o‘zgarishni ayting.'], ['His-tuyg‘u va sabab', 'I’m + his-tuyg‘u + because + sabab. Sabab sizning hayotingizdan bo‘lsin: dars, ish, oila.'], ['Taklif bering', 'I think they should … qolipidan foydalaning. should dan keyin fe’l to siz keladi.'], ['Savol bilan tugating', 'Do‘stingizning fikrini so‘rang va ismingizni yozing.']],
buildTitle: 'Emailni birga yozamiz', build: {q: LETTER.q + ' Write an email to your friend. Tell him/her how you feel about the situation and what you think the club should do. Write about 50 words.', uz: 'Do‘stingizga email yozing. Vaziyat haqida nima his qilayotganingizni va klub nima qilishi kerakligini ayting. Taxminan 50 so‘z.', parts: [
['Salomlashish', 'Hi Daler,', 'Salom, Daler,'],
['Voqea', 'Have you read the email from the chess club? Only Mondays from now on!', 'Shaxmat klubidan kelgan xatni o‘qidingmi? Endi faqat dushanba kunlari!'],
['His-tuyg‘u va sabab', 'I’m really disappointed, because I have English lessons on Mondays, so I can’t come at all.', 'Juda xafa bo‘ldim, chunki dushanba kunlari ingliz tili darsim bor, umuman kela olmayman.'],
['Taklif', 'I think they should choose Saturday and ask us to pay a bit less.', 'Menimcha, ular shanbani tanlashi va bizdan sal kamroq pul so‘rashi kerak.'],
['Savol va ism', 'What do you think? Kamron', 'Sen nima deysan? Kamron']]},
why: 'Har bir gapning o‘z vazifasi bor va ortiqcha gap yo‘q. Undov belgisi, I’m va can’t kabi qisqa shakllar matnni jonli qiladi.',
say: [['Boshlash', ['Guess what?', 'Bilasanmi, nima bo‘ldi?'], ['Have you heard about …?', '… haqida eshitdingmi?'], ['Bad news about our club!', 'Klubimiz haqida yomon xabar!']], ['His-tuyg‘u', ['I’m really upset because …', 'Juda xafaman, chunki …'], ['I’m so annoyed!', 'Juda jahlim chiqdi!'], ['I’m a bit worried about …', '… haqida biroz xavotirdaman']], ['Taklif va yakun', ['I think they should …', 'Menimcha, ular … kerak'], ['Why don’t we write to them?', 'Ularga yozsak-chi?'], ['What do you think?', 'Sen nima deysan?']]],
avoid: [['I am very sad for this news.', 'I’m really sad about this news.', 'sad, happy, worried so‘zlaridan keyin about keladi.'], ['They should to open on Saturday.', 'They should open on Saturday.', 'should dan keyin to ishlatilmaydi.'], ['I am writing to inform you that …', 'Guess what?', 'Birinchisi rasmiy xatga mos, do‘stga bunday yozilmaydi.']],
quiz: `Voqea, his-tuyg‘u, sabab, taklif, savol. Do‘stga sodda va qisqa shakllar bilan yoziladi.
Do‘stga emailni qaysi so‘z bilan boshlaysiz?|Hi Daler,|Dear Sir or Madam,|To the club,
I think they should ___ on Saturdays.|open|to open|opening
I’m really annoyed ___ I finish work at six.|because|so|but
I’m worried ___ the new price.|about|for|from
Qaysi gap do‘stga yozilgan emailga mos?|Guess what? No more Saturdays!|I am writing with regard to the timetable.|I would be grateful for a reply.
Part 1.1 da taxminan nechta so‘z yoziladi?|50|150|200
Qaysi yakun do‘stga mos?|What do you think? Kamron|Yours faithfully, Kamron Ergashev|I look forward to your prompt reply.
Why don’t we ___ to them together?|write|writing|to write`},
{id: 'mw-learn-3', t: 'Part 1.2: rahbariyatga email', uz: 'Rasmiy email, 120–150 so‘z', go: 'mw-3',
about: 'Vaziyat o‘sha, lekin endi xatni klub rahbari o‘qiydi. Maqsadingiz janjallashish emas, uni ishontirish. Buning uchun aniq sabab va bajarsa bo‘ladigan taklif kerak. Vaqt: 20 daqiqa.',
steps: [['Murojaat', 'Ismini bilmasangiz, Dear Sir or Madam yoki lavozimini yozing: Dear Club Organiser.'], ['1-xatboshi: nega yozyapsiz', 'Mavzuni, o‘zingiz kimligingizni va umumiy fikringizni ikki gapda ayting.'], ['2-xatboshi: muammo', 'Ikkita sabab keltiring va ularning sizga qanday ta’sir qilishini tushuntiring.'], ['3-xatboshi: tushunish va taklif', 'Avval I understand that … deb ularning ahvolini tan oling. Keyin However bilan ikkita aniq taklif bering.'], ['Yakun', 'Javob kutayotganingizni ayting. Dear Sir or Madam bo‘lsa, Yours faithfully, ism bilan boshlagan bo‘lsangiz, Yours sincerely.']],
buildTitle: 'Emailni birga yozamiz', build: {q: LETTER.q + ' Write an email to the club organiser. Tell him/her how you feel about the situation and what you think the club should do. Write 120–150 words.', uz: 'Klub tashkilotchisiga email yozing. Vaziyat haqidagi fikringizni va klub nima qilishi kerakligini ayting. 120–150 so‘z.', parts: [
['Murojaat', 'Dear Club Organiser,', 'Hurmatli klub tashkilotchisi,'],
['Nega yozyapsiz', 'I am writing about the changes to the chess club. I have been a member since last autumn, and I was disappointed to read that we will meet only on Mondays.', 'Shaxmat klubidagi o‘zgarishlar haqida yozyapman. O‘tgan kuzdan beri a’zoman va endi faqat dushanba kunlari yig‘ilishimizni o‘qib, xafa bo‘ldim.'],
['Ikkita muammo', 'On Mondays I have English lessons until seven, so I would not be able to come at all. I also think that three dollars is too much for students. If you play every week, it becomes a serious amount of money.', 'Dushanba kunlari yettigacha ingliz tili darsim bor, shuning uchun umuman kela olmayman. Bundan tashqari, menimcha, talabalar uchun uch dollar juda ko‘p. Har hafta o‘ynasangiz, bu katta pulga aylanadi.'],
['Tushunish va taklif', 'I understand that the rent is high. However, perhaps we could solve the problem in a different way. Firstly, you could choose Saturday instead of Monday, as most of us are free then. Secondly, members could pay five dollars a month, which is cheaper for regular players.', 'Ijara qimmatligini tushunaman. Ammo muammoni boshqacha hal qilsak bo‘lar. Birinchidan, dushanba o‘rniga shanbani tanlashingiz mumkin, chunki ko‘pchiligimiz o‘sha kuni bo‘shmiz. Ikkinchidan, a’zolar oyiga besh dollar to‘lashi mumkin, bu doimiy o‘yinchilar uchun arzonroq.'],
['Yakun', 'I hope you will think about these ideas. I look forward to your reply.', 'Bu takliflarni o‘ylab ko‘rasiz degan umiddaman. Javobingizni kutaman.'],
['Imzo', 'Yours faithfully, Kamron Ergashev', 'Hurmat bilan, Kamron Ergashev']]},
why: 'Muallif shikoyat qilib to‘xtamaydi, ikkita yechim beradi. could so‘zi taklifni buyruqqa emas, maslahatga aylantiradi.',
say: [['Boshlash', ['I am writing about …', '… haqida yozyapman'], ['I was disappointed to read that …', '… ni o‘qib, xafa bo‘ldim']], ['Tushuntirish', ['This would make it difficult for me to …', 'Bu menga … ni qiyinlashtiradi'], ['I understand that … However, …', '… ni tushunaman. Ammo …'], ['In addition, …', 'Bundan tashqari, …']], ['Taklif', ['You could … instead.', 'Buning o‘rniga … mumkin'], ['Would it be possible to …?', '… ning iloji bormi?'], ['I would like to suggest …', '… ni taklif qilmoqchiman']], ['Yakun', ['I look forward to your reply.', 'Javobingizni kutaman'], ['Thank you for your time.', 'Vaqtingiz uchun rahmat']]],
avoid: [['You must change this rule now!', 'Would it be possible to change this rule?', 'Buyruq emas, iltimos ishontiradi.'], ['I look forward to hear from you.', 'I look forward to hearing from you.', 'look forward to dan keyin fe’l -ing bilan keladi.'], ['I don’t like it. It’s bad.', 'I am unhappy about this change because many of us work until six.', 'Aniq sabab bo‘lmasa, fikr kuchsiz chiqadi.']],
quiz: `Sabab, tushunish, taklif. Rasmiy emailda to‘liq shakllar va muloyim takliflar ishlatiladi.
Rahbariyatga qaysi gap mos?|I was disappointed to read about the change.|I’m so angry with you guys!|Guess what? Bad news!
I look forward to ___ from you.|hearing|hear|heard
Dear Sir or Madam bilan boshlangan xat qanday tugaydi?|Yours faithfully,|Love,|See you,
Would it be possible ___ the club on Saturdays?|to open|opening|open
I understand that the rent is high. ___, three dollars is too much.|However|Because|Firstly
Qaysi biri muloyim taklif?|You could offer a monthly ticket.|You must give us a ticket.|Give us a ticket now.
“I understand that …” gapi nima uchun kerak?|Ularning ahvolini tan olish uchun|Xatni tugatish uchun|Salomlashish uchun
On Mondays I work, ___ I would not be able to come.|so|because|although`},
{id: 'mw-learn-4', t: 'Norasmiy va rasmiy til', uz: '1.1 va 1.2 ning farqi', go: 'mw-4',
about: 'Ikkala emailda fikr bir xil bo‘lishi mumkin, lekin so‘zlar boshqacha bo‘ladi. Shu darsda bitta fikrni ikki xil aytishni o‘rganasiz. Shunda Part 1.1 uchun tuzgan rejangiz Part 1.2 ga ham yaraydi va vaqt tejaladi.',
steps: [['Qisqa shakllar', 'Do‘stga I’m, can’t, they’re. Rahbariyatga I am, cannot, they are.'], ['His-tuyg‘u kuchi', 'Do‘stga I’m so angry! deyish mumkin. Rahbariyatga I was disappointed yoki I am concerned yumshoqroq va kuchliroq ta’sir qiladi.'], ['Taklif', 'Do‘stga They should … Rahbariyatga You could … yoki Would it be possible to …?'], ['Tinish belgilari', 'Undov belgisi do‘stga yoziladi. Rasmiy xatda nuqta yetadi.'], ['Gap uzunligi', 'Do‘stga qisqa gaplar. Rahbariyatga sabab bilan bog‘langan to‘liqroq gaplar.']],
buildTitle: 'Bitta fikr, ikki xil aytilishi', build: {parts: [
['Do‘stga: xabar', 'Guess what? They’re closing the car park!', 'Bilasanmi? Avtoturargohni yopishyapti!'],
['Rahbariyatga: xabar', 'I am writing about your decision to close the car park.', 'Avtoturargohni yopish haqidagi qaroringiz bo‘yicha yozyapman.'],
['Do‘stga: his-tuyg‘u', 'I’m so angry, because there’s nowhere else to park!', 'Juda jahlim chiqdi, chunki mashina qo‘yishga boshqa joy yo‘q!'],
['Rahbariyatga: his-tuyg‘u', 'I am concerned about this, as there is no other place to park in our street.', 'Bu meni xavotirga solyapti, chunki ko‘chamizda mashina qo‘yadigan boshqa joy yo‘q.'],
['Do‘stga: taklif', 'I think they should keep half of it.', 'Menimcha, yarmini qoldirishlari kerak.'],
['Rahbariyatga: taklif', 'Would it be possible to keep half of the car park open?', 'Avtoturargohning yarmini ochiq qoldirishning iloji bormi?']]},
why: 'Fikr o‘zgarmadi: xabar, his-tuyg‘u, taklif. Faqat ohang o‘zgardi. Imtihonda ham shunday qiling.',
say: [['Do‘stga', ['I’m so angry!', 'Juda jahlim chiqdi!'], ['a lot of', 'ko‘p'], ['I want to …', '… xohlayman'], ['Let’s …', 'Keling, …']], ['Rahbariyatga', ['I was disappointed to read …', '… ni o‘qib, xafa bo‘ldim'], ['many', 'ko‘p'], ['I would like to …', '… istardim'], ['I would like to suggest …', '… ni taklif qilmoqchiman']]],
avoid: [['Hi guys, your idea is terrible! (rahbariyatga)', 'Dear Manager, I am concerned about this plan.', 'Rahbariyatga guys va terrible yozilmaydi.'], ['Yours faithfully, Ali (do‘stga)', 'See you soon, Ali', 'Do‘stga rasmiy yakun sovuq eshitiladi.'], ['I wanna ask you … (rahbariyatga)', 'I would like to ask you …', 'wanna va gonna og‘zaki nutqqa xos.']],
quiz: `Fikr bir xil, ohang boshqa. Do‘stga qisqa va jonli, rahbariyatga to‘liq va muloyim.
“I’m so angry!” gapining rasmiy varianti qaysi?|I was disappointed by this decision.|I’m really mad at you.|This is so bad!
“I want to ask” gapining rasmiy varianti qaysi?|I would like to ask|I wanna ask|Let me ask
Qaysi gap do‘stga yozilgan?|They’re closing it! Can you believe it?|I am concerned about the closure.|I would like to suggest a solution.
Rasmiy emailda qaysi shakl yaxshiroq?|I cannot come on Mondays.|I can’t come Mondays!|Can’t come, sorry!
“They should open earlier” fikrini rahbariyatga qanday yozasiz?|Would it be possible to open earlier?|Open earlier, OK?|Why don’t you guys open earlier?
Do‘stga qaysi yakun mos?|See you soon,|Yours sincerely,|Yours faithfully,
Qaysi so‘z rasmiy emailga mos emas?|guys|members|management
Part 1.1 va Part 1.2 da nima bir xil bo‘lishi mumkin?|Asosiy fikr va taklif|Salomlashish|Imzo oldidagi so‘zlar`},
{id: 'mw-learn-5', t: 'Task 2: blog post nima', uz: 'Tuzilishi, sarlavhasi va ohangi', go: 'mw-5',
about: 'Blog post insho emas. Uni odamlar o‘z xohishi bilan o‘qiydi, shuning uchun birinchi gapdan qiziqtirish kerak. Lekin fikr, sabab va misol inshodagidek aniq bo‘ladi. Hajmi 180–200 so‘z, vaqti 30 daqiqa.',
steps: [['Sarlavha', 'Qisqa va qiziq bo‘lsin. Savol yoki kutilmagan ibora yaxshi ishlaydi.'], ['Kirish: 30 so‘zcha', 'Shaxsiy voqea, kulgili holat yoki savol bilan boshlang. Mavzu shu yerda ayon bo‘lsin.'], ['Ikki asosiy xatboshi: 45 so‘zdan', 'Har birida bitta fikr: fikr, sabab, misol. Ikkinchisi boshqa tomonni ko‘rsatadi.'], ['Fikringiz: 40 so‘zcha', 'Savolga to‘g‘ridan to‘g‘ri javob bering va nega shundayligini ayting.'], ['Yakun: 25 so‘zcha', 'O‘quvchiga maslahat bering yoki savol qoldiring.'], ['Beshta daqiqa reja', 'Yozishdan oldin beshta qator yozing: voqea, 1-fikr, 2-fikr, javobim, maslahat. Qolgani osonlashadi.']],
buildTitle: 'Blog ohangi qanday bo‘ladi', build: {parts: [
['Insho kabi (zerikarli)', 'Nowadays, pets are very popular in the world.', 'Hozirgi kunda uy hayvonlari dunyoda juda mashhur.'],
['Blog kabi (qiziq)', 'My cat wakes me up at five every morning, and I still love her.', 'Mushugim meni har kuni soat beshda uyg‘otadi, men esa uni baribir yaxshi ko‘raman.'],
['Insho kabi (quruq)', 'In conclusion, there are advantages and disadvantages.', 'Xulosa qilib aytganda, afzallik va kamchiliklar bor.'],
['Blog kabi (foydali)', 'So before you buy a puppy, look after a friend’s dog for a weekend.', 'Shunday ekan, kuchukcha olishdan oldin dam olish kunlari do‘stingizning itiga qarab ko‘ring.']]},
why: 'Blogda I, you va my so‘zlari bemalol ishlatiladi. O‘quvchi muallifni ko‘rib turgandek bo‘ladi. Lekin har bir voqea fikrga xizmat qilsin.',
say: [['Qiziqarli boshlash', ['Last year I had to choose between …', 'O‘tgan yili … orasidan tanlashim kerak bo‘ldi'], ['I used to think that …', 'Ilgari … deb o‘ylardim'], ['Have you ever …?', 'Hech … ganmisiz?']], ['O‘quvchiga murojaat', ['You may be surprised, but …', 'Hayron qolarsiz, lekin …'], ['Let’s be honest.', 'Ochig‘ini aytaylik']], ['Yakun', ['My advice is simple: …', 'Maslahatim oddiy: …'], ['What about you?', 'Siz-chi?']]],
avoid: [['Nowadays, … is very popular.', 'My brother has three phones and no time to talk.', 'Nowadays bilan yuzlab matn boshlanadi. O‘z misolingiz esda qoladi.'], ['Sarlavhasiz boshlash', 'Three phones and nobody to call', 'Sarlavha blog post ekanini darrov ko‘rsatadi.'], ['Hamma gapni bitta xatboshida yozish', 'Besh qisqa xatboshi', 'Xatboshilar o‘qishni ham, tekshirishni ham osonlashtiradi.']],
quiz: `Sarlavha, voqea, ikki tomon, fikringiz, maslahat. Sodda va shaxsiy ohangda yozing.
Blog postda nechta so‘z yoziladi?|180–200|50|120–150
Qaysi boshlanish blogga eng mos?|My cat wakes me up at five every morning.|In this essay I will discuss pets.|Dear Sir or Madam,
Qaysi biri blog sarlavhasiga o‘xshaydi?|Three phones and nobody to call|Essay about telephones|Introduction
Har bir asosiy xatboshida nechta fikr bo‘lsin?|Bitta|Beshta|Fikr shart emas
Fikrdan keyin nima keladi?|Sabab va misol|Imzo|Yangi sarlavha
I ___ think that cats were boring.|used to|use to|am used to
Qaysi yakun o‘quvchiga foydali?|So try it for a week and see.|That is all.|In conclusion, there are pros and cons.
Task 2 uchun rejaga qancha vaqt ajratgan ma’qul?|5 daqiqa|20 daqiqa|Reja kerak emas`},
{id: 'mw-learn-6', t: 'Fikrni kengaytirish', uz: 'Sabab, misol va bog‘lovchilar', go: 'mw-6',
about: 'So‘z yetmasa, odam ko‘pincha bir gapni qayta-qayta yozadi. Buning o‘rniga fikringizga uchta savol bering: Nega? Masalan? Natijada nima bo‘ladi? Uchta javob tayyor xatboshi bo‘ladi.',
steps: [['Fikr', 'Bitta sodda gap. Masalan: Cycling to work saves time.'], ['Nega?', 'because, since yoki as bilan sababini qo‘shing.'], ['Masalan?', 'Umumiy odamlar emas, aniq odam haqida yozing: my sister, my neighbour. Raqam qo‘shsangiz, yanada ishonarli bo‘ladi.'], ['Natijada?', 'so, as a result yoki that is why bilan xulosa chiqaring.'], ['Tekshiring', 'Oxirgi 3–4 daqiqada fe’l shakllari, he/she dan keyingi -s, artikllar va imloni ko‘ring.']],
buildTitle: 'Bitta gapdan xatboshi yasaymiz', build: {parts: [
['Fikr', 'Cycling to work saves time.', 'Ishga velosipedda borish vaqtni tejaydi.'],
['Nega?', 'In the morning the roads are full, and a bike can go where cars have to stand.', 'Ertalab yo‘llar to‘la bo‘ladi, velosiped esa mashinalar turib qolgan joydan o‘tib ketadi.'],
['Masalan?', 'My sister used to spend fifty minutes on the bus. Now she gets to her office in twenty.', 'Singlim ilgari avtobusda ellik daqiqa yo‘l yurardi. Endi ishxonasiga yigirma daqiqada yetadi.'],
['Natijada?', 'That is why she has time for a proper breakfast and arrives in a good mood.', 'Shuning uchun u bemalol nonushta qiladi va ishga yaxshi kayfiyatda boradi.']]},
why: 'To‘rt gap, bitta fikr. Hech narsa takrorlanmadi, chunki har bir gap yangi savolga javob berdi.',
say: [['Sabab', ['because / since / as', 'chunki'], ['The main reason is that …', 'Asosiy sababi shuki, …']], ['Misol', ['For example, …', 'Masalan, …'], ['My neighbour, for instance, …', 'Masalan, qo‘shnim …']], ['Natija', ['As a result, …', 'Natijada …'], ['That is why …', 'Shuning uchun …']], ['Qarama-qarshi fikr', ['However, …', 'Ammo …'], ['On the other hand, …', 'Boshqa tomondan, …'], ['although …', '… bo‘lsa ham']]],
avoid: [['Sport is good. It is very good. It is useful.', 'Sport helps you to sleep better, because your body is really tired.', 'Bir fikrni takrorlash so‘z qo‘shadi, ma’no qo‘shmaydi.'], ['Although it is expensive, but I like it.', 'Although it is expensive, I like it.', 'although bilan but birga kelmaydi.'], ['My sister go to work by bike.', 'My sister goes to work by bike.', 'he, she, it dan keyin fe’lga -s qo‘shiladi.']],
quiz: `Fikr, nega, masalan, natijada. Bog‘lovchini ma’nosiga qarab tanlang.
The bus was late. ___, I missed the exam.|As a result|Although|For example
___ it was raining, we went for a walk.|Although|Because|So
Some jobs are stressful. ___, doctors often work at night.|For example|However|That is why
I prefer trains ___ I can read on the way.|because|although|as a result
Online courses are cheap. ___, you need to be organised.|However|For example|Because
Qaysi misol eng ishonarli?|My aunt learned Turkish in a year by watching films.|People learn many things.|It is good for everyone.
My brother ___ his bike every day.|uses|use|using
Fikrni yozdingiz. Keyingi eng foydali savol qaysi?|Nega?|Nechta so‘z qoldi?|Sarlavha uzunmi?`},
{id: 'mw-learn-7', t: 'Discuss both views', uz: 'Ikki tomonlama fikr', kind: 'both', go: 'mw-1',
about: 'Savolda ikki guruhning fikri beriladi: Some people believe … while others argue … Sizdan ikkalasini tushuntirish va qaror qilishda qaysi omillar muhimligini aytish so‘raladi. Omillarni unutib qo‘yish eng ko‘p uchraydigan xato.',
steps: [['Savolni uchga bo‘ling', '1-fikr, 2-fikr, muhim omillar. Uchalasiga ham joy ajrating.'], ['1-fikrni adolatli tushuntiring', 'Siz rozi bo‘lmasangiz ham, bitta kuchli sabab va misol keltiring.'], ['2-fikrga o‘ting', 'On the other hand yoki But bilan burilish yasang.'], ['Ikkita omilni ayting', 'The first factor is … The second is … Har birini bir gapda tushuntiring.'], ['Maslahat bilan yakunlang', 'O‘quvchi nima qilishi kerakligini ayting.']],
buildTitle: 'Blog postni birga yozamiz', build: {q: 'You are writing a blog post about children’s free time. Some people believe that children should spend their free time in clubs and classes, while others argue that they need time to play freely. Discuss both views and explain which factors you think are most important when planning a child’s week.', uz: 'Bolalarning bo‘sh vaqti haqida blog post yozyapsiz. Ba’zilar bolalar bo‘sh vaqtini to‘garak va darslarda o‘tkazishi kerak deydi, boshqalar esa ularga erkin o‘ynash uchun vaqt kerak deb hisoblaydi. Ikkala fikrni muhokama qiling va bolaning haftasini rejalashtirishda qaysi omillar muhimligini tushuntiring.', parts: [
['Sarlavha', 'Let them climb the tree', 'Daraxtga chiqsin, qo‘yavering'],
['Kirish: voqea', 'My nephew is nine. On Monday he has chess, on Tuesday English, and on Wednesday swimming. Last week I asked him what he wanted for his birthday, and he said, “A free afternoon.”', 'Jiyanim to‘qqiz yoshda. Dushanbada shaxmat, seshanbada ingliz tili, chorshanbada suzish. O‘tgan hafta tug‘ilgan kuniga nima xohlashini so‘radim. U: “Bo‘sh kun”, dedi.'],
['1-fikr: to‘garaklar', 'I understand his parents. Clubs teach useful skills, and a child can discover a real talent there. My cousin tried the violin only because his mother insisted, and now he plays in an orchestra. Besides, a child in a class is not sitting in front of a screen.', 'Ota-onasini tushunaman. To‘garaklar foydali ko‘nikma beradi, bola u yerda iste’dodini topishi mumkin. Amakivachcham skripkani onasi majburlagani uchun boshlagan edi, hozir orkestrda chaladi. Qolaversa, darsdagi bola ekran oldida o‘tirmaydi.'],
['2-fikr: erkin o‘yin', 'On the other hand, free play teaches things that no teacher can. When children invent a game, they learn to agree on rules, to argue and to make up again. They also simply rest. A tired child will not remember much, even with the best teacher.', 'Boshqa tomondan, erkin o‘yin hech bir o‘qituvchi o‘rgata olmaydigan narsani o‘rgatadi. Bolalar o‘yin o‘ylab topganda, qoida kelishishni, tortishishni va yarashishni o‘rganadi. Ular shunchaki dam ham oladi. Charchagan bola eng yaxshi o‘qituvchida ham ko‘p narsani eslab qolmaydi.'],
['Muhim omillar', 'So what matters most? For me, the first factor is the child’s own wish. If he runs to the lesson, good. If he cries every time, something is wrong. The second is balance: there should be at least two empty afternoons a week.', 'Xo‘sh, eng muhimi nima? Men uchun birinchi omil bolaning o‘z xohishi. Darsga yugurib borsa, yaxshi. Har safar yig‘lasa, nimadir noto‘g‘ri. Ikkinchisi muvozanat: haftada kamida ikki kun tushdan keyin bo‘sh bo‘lishi kerak.'],
['Maslahat', 'My advice is to choose one or two clubs together and leave the rest of the week alone. Children grow in free time too.', 'Maslahatim: bola bilan birga bir-ikki to‘garak tanlang, haftaning qolgan qismiga tegmang. Bolalar bo‘sh vaqtida ham ulg‘ayadi.']]},
why: 'Ikkala tomonga deyarli teng joy berilgan. Omillar alohida xatboshida va aniq nomlangan, shuning uchun savolga to‘liq javob bor.',
say: [['1-fikr', ['I understand why people …', 'Odamlar nega … ni tushunaman'], ['Some people say that …', 'Ba’zilar … deydi']], ['2-fikr', ['On the other hand, …', 'Boshqa tomondan, …'], ['Others prefer … because …', 'Boshqalar … ni afzal ko‘radi, chunki …']], ['Omillar', ['What matters most?', 'Eng muhimi nima?'], ['The first factor is …', 'Birinchi omil …'], ['It depends on …', 'Bu … ga bog‘liq']]],
avoid: [['Faqat o‘zingizga yoqqan fikrni yozish', 'Har bir fikrga bittadan xatboshi', 'both views ikkalasini ham talab qiladi.'], ['I agree with both.', 'For me, the child’s own wish matters most.', 'Omilni aniq nomlang.'], ['It depends from the child.', 'It depends on the child.', 'depend dan keyin on keladi.']],
quiz: `Ikkala fikr va muhim omillar. Uchtasidan biri qolib ketsa, javob to‘liq emas.
“Discuss both views” nimani so‘raydi?|Ikkala fikrni tushuntirishni|Faqat bittasini tanlashni|Ikkita savol yozishni
It depends ___ the child.|on|from|of
The most important ___ is time.|factor|view|title
___, free play teaches children to agree on rules.|On the other hand|Although|Because
Qaysi gap omilni aniq aytadi?|For me, the price matters most.|There are many factors.|Factors are important.
Some people prefer clubs, ___ others choose free play.|while|so|because
Fikrga rozi bo‘lmasangiz nima qilasiz?|Baribir adolatli tushuntirasiz|Umuman yozmaysiz|Ustidan kulasiz
I understand ___ parents choose many clubs.|why|what|which`},
{id: 'mw-learn-8', t: 'Is it better … or …?', uz: 'Ikki narsani solishtirish', kind: 'better', go: 'mw-4',
about: 'Ikki variant beriladi va siz birini tanlaysiz. Avval ikkalasining yaxshi tomonini ko‘rsatasiz, keyin aniq javob berasiz. It depends deb to‘xtab qolmang: qaysi holatda qaysi biri yaxshi ekanini ayting.',
steps: [['Tarafingizni oldindan tanlang', 'Rejada javobingizni birinchi yozing. Shunda matn adashib ketmaydi.'], ['1-variant', 'Uning ikkita yaxshi tomoni va bitta misol.'], ['2-variant', 'Ikkinchisining kuchli tomoni. though yoki And yet bilan bog‘lang.'], ['Aniq javob', 'In my view, it’s better to … because … Tanlovingizning eng kuchli sababini ayting.'], ['Amaliy maslahat', 'O‘quvchi bugundan nima qilib ko‘rishi mumkin?']],
buildTitle: 'Blog postni birga yozamiz', build: {q: 'You are writing a blog post about daily habits. Is it better to get up early or to work late at night? Give your opinion and explain your reasons.', uz: 'Kundalik odatlar haqida blog post yozyapsiz. Erta turgan yaxshimi yoki kechasi ishlagan? Fikringizni ayting va sababini tushuntiring.', parts: [
['Sarlavha', 'The five o’clock experiment', 'Soat besh tajribasi'],
['Kirish: voqea', 'Every successful person on the internet gets up at five. In March I decided to become one of them. By the second week I had fallen asleep at lunch, on a bus and once in the shower.', 'Internetdagi har bir muvaffaqiyatli odam soat beshda turadi. Mart oyida men ham shunday bo‘lishga qaror qildim. Ikkinchi haftagacha tushlikda, avtobusda va bir marta dushda uxlab qoldim.'],
['1-variant: erta turish', 'Getting up early has real advantages. The house is quiet, your phone is silent, and by nine o’clock the hardest task is finished. My father has done it all his life, and he never seems to hurry.', 'Erta turishning haqiqiy afzalliklari bor. Uy jim, telefon jiringlamaydi, soat to‘qqizgacha eng qiyin ish tugaydi. Otam umr bo‘yi shunday qiladi va hech qachon shoshmaydi.'],
['2-variant: kechasi ishlash', 'Working at night has its own magic, though. Nobody calls, and you don’t have to stop because of a meeting. I write much better after ten in the evening, while in the morning I can hardly spell my name.', 'Lekin kechasi ishlashning ham o‘z sehri bor. Hech kim qo‘ng‘iroq qilmaydi, majlis deb to‘xtash shart emas. Men kechqurun o‘ndan keyin ancha yaxshi yozaman, ertalab esa ismimni ham zo‘rg‘a yozaman.'],
['Aniq javob', 'In my view, it’s better to start early if you have a choice. Schools, offices and shops all live by the morning, so night people are always tired. That was my problem too: I went to bed at one and still had to be at work by eight.', 'Menimcha, tanlash imkoni bo‘lsa, erta boshlagan yaxshi. Maktab, idora va do‘konlar ertalabga moslashgan, shuning uchun tunda ishlaydiganlar doim charchab yuradi. Mening muammom ham shu edi: birda yotib, sakkizda ishda bo‘lishim kerak edi.'],
['Maslahat', 'But don’t begin at five, as I did. Go to bed half an hour earlier for a week and see how you feel. Good sleep matters more than the time on the clock.', 'Lekin menga o‘xshab beshdan boshlamang. Bir hafta yarim soat erta yotib, o‘zingizni qanday his qilishingizni ko‘ring. Yaxshi uyqu soatdagi raqamdan muhimroq.']]},
why: 'Muallif ikkala tomonni ham sinab ko‘rgan va tarafini aniq aytgan. Kulgili boshlanish ham aynan mavzuga tegishli.',
say: [['Solishtirish', ['… is cheaper than …', '… dan arzonroq'], ['… is not as easy as …', '… kabi oson emas'], ['Both have their good sides.', 'Ikkalasining ham yaxshi tomoni bor']], ['Burilish', ['And yet …', 'Shunday bo‘lsa ham …'], ['…, though.', '…, lekin (gap oxirida)']], ['Javob', ['In my view, it’s better to …', 'Menimcha, … yaxshiroq'], ['If I had to choose, I’d …', 'Tanlashim kerak bo‘lsa, … bo‘lardim'], ['For most people, …', 'Ko‘pchilik uchun …']]],
avoid: [['It is more better to start early.', 'It is better to start early.', 'better o‘zi qiyosiy shakl, more qo‘shilmaydi.'], ['It depends. Everyone is different.', 'If you have a choice, start early.', 'Savol aniq javob kutadi.'], ['It’s better work at home.', 'It’s better to work at home.', 'it’s better dan keyin to bilan fe’l keladi.']],
quiz: `Ikkalasining yaxshi tomoni, keyin aniq javob. it’s better to + fe’l.
It’s better ___ early than to be late.|to start|start|starting to
Trains are ___ than planes.|cheaper|more cheaper|cheapest
A flat is not as big ___ a house.|as|than|like
Qaysi gap aniq javob beradi?|In my view, it’s better to live near work.|Everyone is different.|It is a difficult question.
City life is exciting. It’s expensive, ___.|though|because|so
If I had to choose, I ___ take the train.|would|will|am
Both cities ___ their good sides.|have|has|having
“Is it better … or …?” savoliga qanday reja mos?|1-variant, 2-variant, tanlovim|Faqat 1-variant|Uchta savol`},
{id: 'mw-learn-9', t: 'Should …?', uz: 'Shunday bo‘lishi kerakmi?', kind: 'should', go: 'mw-7',
about: 'Bu savolga ha yoki yo‘q deb javob berasiz, lekin asosiysi sababi. Eng kuchli javob ko‘pincha shartli bo‘ladi: ha, lekin faqat … bo‘lsa. U o‘ylab yozilganingizni ko‘rsatadi.',
steps: [['Javobni bir gapda yozing', 'Ha, yo‘q yoki ha, lekin … Shu gap butun matnning markazi.'], ['Ha tomoni', 'Kim foyda ko‘radi va qanday? Bitta aniq odam misolida.'], ['Yo‘q tomoni', 'Qanday muammo chiqishi mumkin?'], ['Fikr va shart', 'In my opinion, … should …, but only if … Shartni tushuntiring.'], ['Yakun', 'Savol yoki yengil hazil bilan tugating.']],
buildTitle: 'Blog postni birga yozamiz', build: {q: 'You are writing a blog post about school life. Should schoolchildren wear a uniform? Give your opinion and support it with reasons.', uz: 'Maktab hayoti haqida blog post yozyapsiz. O‘quvchilar maktab formasini kiyishi kerakmi? Fikringizni ayting va sabablar bilan asoslang.', parts: [
['Sarlavha', 'The great sock argument', 'Buyuk paypoq bahsi'],
['Kirish: voqea', 'At my old school we all wore the same grey suit. The only thing we could choose was our socks, so we had the brightest socks in the city.', 'Eski maktabimda hammamiz bir xil kulrang kostyum kiyardik. Faqat paypoqni o‘zimiz tanlay olardik, shuning uchun shahardagi eng yorqin paypoqlar bizda edi.'],
['Ha tomoni', 'There are good reasons for a uniform. In the morning nobody asks, “What shall I wear?” More importantly, you can’t see whose parents have money and whose don’t. One boy in my class had three brothers, and for his family one suit was much cheaper than new clothes every month.', 'Forma uchun yaxshi sabablar bor. Ertalab hech kim “Nima kiysam ekan?” demaydi. Muhimrog‘i, kimning ota-onasi boy, kimniki yo‘qligi bilinmaydi. Sinfimdagi bir bolaning uchta ukasi bor edi, oilasi uchun bitta kostyum har oy yangi kiyim olishdan ancha arzon edi.'],
['Yo‘q tomoni', 'But let’s be honest about the other side. A uniform is often uncomfortable, and it can be expensive too if you have to buy it in one particular shop. Teenagers also want to show who they are, and clothes are the easiest way to do it.', 'Lekin boshqa tomonini ham ochiq aytaylik. Forma ko‘pincha noqulay, uni faqat bitta do‘kondan olish shart bo‘lsa, qimmat ham bo‘ladi. O‘smirlar o‘zini ko‘rsatishni ham xohlaydi, kiyim esa buning eng oson yo‘li.'],
['Fikr va shart', 'In my opinion, schools should have a uniform, but only a simple one. A plain shirt and dark trousers from any shop are enough. Let students choose their shoes, their bags and, of course, their socks.', 'Menimcha, maktabda forma bo‘lishi kerak, lekin faqat oddiysi. Istalgan do‘kondan olingan oddiy ko‘ylak va to‘q rangli shim yetadi. Poyabzal, sumka va, albatta, paypoqni o‘quvchilar o‘zi tanlasin.'],
['Yakun', 'A school should make children equal, not identical. What about you? Did you like your uniform, or did you hide it under your coat?', 'Maktab bolalarni teng qilishi kerak, bir xil emas. Siz-chi? Formangiz yoqarmidi yoki paltongiz ostiga yashirarmidingiz?']]},
why: 'Javob aniq: ha, lekin oddiysi. Paypoq haqidagi hazil boshida ham, oxirida ham bor, shuning uchun matn yaxlit ko‘rinadi.',
say: [['Ha', ['There are good reasons for …', '… uchun yaxshi sabablar bor'], ['It would help people who …', 'Bu … odamlarga yordam berardi']], ['Yo‘q', ['But who will pay for it?', 'Lekin buning pulini kim to‘laydi?'], ['The problem is that …', 'Muammo shundaki, …']], ['Shartli javob', ['Yes, but only if …', 'Ha, lekin faqat … bo‘lsa'], ['… should be allowed to …', '… ga ruxsat berilishi kerak'], ['I don’t think … should …', 'Menimcha, … kerak emas']]],
avoid: [['Children should to wear a uniform.', 'Children should wear a uniform.', 'should dan keyin to yo‘q.'], ['I think they shouldn’t … (sababsiz)', 'I don’t think they should, because …', 'Fikr sabab bilan kuchli bo‘ladi.'], ['Phones should allowed at school.', 'Phones should be allowed at school.', 'Kimdir ruxsat beradi, shuning uchun should be + allowed.']],
quiz: `Ha, yo‘q, shart. should + fe’l, ruxsat haqida should be allowed to.
Students should ___ a uniform.|wear|to wear|wearing
Phones should be ___ in breaks.|allowed|allow|allowing
Yes, but only ___ the uniform is cheap.|if|so|although
I ___ think museums should be free.|don’t|not|am not
Qaysi javob eng kuchli?|Yes, but only if teachers agree.|Maybe yes, maybe no.|I don’t know.
A uniform ___ help poor families.|would|is|has
The problem is ___ it costs a lot.|that|what|because of
Should savolida “yo‘q” tomonini ham yozish nega foydali?|Fikringiz o‘ylangan ko‘rinadi|Matn qisqaradi|Javob yashirinadi`},
{id: 'mw-learn-10', t: 'Advantages and disadvantages', uz: 'Afzallik va kamchiliklar', kind: 'pros', go: 'mw-10',
about: 'Mavzuning yaxshi va yomon tomonlarini ko‘rsatasiz, keyin qaysi biri ustunligini aytasiz. Ro‘yxat tuzib chiqish kerak emas: har tomondan ikkita kuchli fikr va misol yetadi.',
steps: [['Ikki ustun chizing', 'Rejada chapga afzallik, o‘ngga kamchilik. Har biridan eng kuchli ikkitasini tanlang.'], ['Afzalliklar xatboshisi', 'The biggest advantage is … Keyin misol. also bilan ikkinchisini qo‘shing.'], ['Kamchiliklar xatboshisi', 'It isn’t perfect, though. Keyin aniq muammo va misol.'], ['Qaror', 'I think the advantages are greater, as long as … Qaysi shart bilan?'], ['Maslahat', 'Kamchilikni qanday kamaytirish mumkin?']],
buildTitle: 'Blog postni birga yozamiz', build: {q: 'You are writing a blog post about student life. Many students live with their parents while they are at university. What are the advantages and disadvantages of this? Say whether you think the advantages are greater.', uz: 'Talabalik hayoti haqida blog post yozyapsiz. Ko‘p talabalar universitetda o‘qiyotganda ota-onasi bilan yashaydi. Buning afzallik va kamchiliklari nimada? Afzalliklari ko‘proqmi, ayting.', parts: [
['Sarlavha', 'Twenty-one and still at home', 'Yigirma bir yosh va hali ham uyda'],
['Kirish: voqea', 'My friend Aziza lives in a student flat and eats noodles four times a week. I live with my parents, and there is always soup on the table. Guess who is jealous of whom? We both are.', 'Dugonam Aziza talabalar kvartirasida yashaydi va haftada to‘rt marta makaron yeydi. Men ota-onam bilan yashayman, dasturxonda doim sho‘rva bor. Kim kimga havas qiladi? Ikkalamiz ham.'],
['Afzalliklar', 'The biggest advantage of living at home is money. I don’t pay rent, so I can save for a laptop or a language course. Also, when I had the flu before my exams, my mum looked after me, and I still passed everything.', 'Uyda yashashning eng katta afzalligi pul. Ijara to‘lamayman, shuning uchun noutbuk yoki til kursiga pul yig‘a olaman. Bundan tashqari, imtihon oldidan shamollaganimda onam menga qaradi, hammasini topshirdim.'],
['Kamchiliklar', 'It isn’t perfect, though. I still have to explain where I’m going and when I’ll be back. I also learn some things more slowly. Aziza can cook, pay bills and fix a tap, while I found out only last month how our oven works.', 'Lekin hammasi zo‘r emas. Qayerga borayotganimni va qachon qaytishimni haligacha tushuntirishim kerak. Ba’zi narsalarni sekinroq o‘rganaman ham. Aziza ovqat pishiradi, to‘lovlarni to‘laydi, jo‘mrakni tuzatadi, men esa pechimiz qanday ishlashini o‘tgan oy bildim.'],
['Qaror', 'For me, the advantages are greater, at least in the first years of university. Studying is hard enough without worrying about rent. However, it only works if you behave like an adult, not like a guest.', 'Men uchun afzalliklari ko‘proq, hech bo‘lmasa universitetning birinchi yillarida. Ijara tashvishisiz ham o‘qish yetarlicha qiyin. Ammo bu faqat o‘zingizni mehmondek emas, kattalardek tutsangiz ishlaydi.'],
['Maslahat', 'So if you stay at home, cook dinner twice a week and pay for something. Your parents will notice, and you’ll be ready when you finally move out.', 'Demak, uyda qolsangiz, haftada ikki marta kechki ovqat pishiring va biror narsaning pulini to‘lang. Ota-onangiz buni sezadi, siz esa nihoyat alohida chiqqaningizda tayyor bo‘lasiz.']]},
why: 'Har tomondan ikkitadan fikr va aniq misol bor. Oxirida muallif qaror qilgan va shartini aytgan.',
say: [['Afzallik', ['The biggest advantage is …', 'Eng katta afzalligi …'], ['The best thing about … is …', '… ning eng yaxshi tomoni …']], ['Kamchilik', ['It isn’t perfect, though.', 'Lekin hammasi zo‘r emas'], ['One problem is that …', 'Bitta muammo shuki, …'], ['The downside is …', 'Yomon tomoni …']], ['Qaror', ['The advantages are greater, as long as …', 'Afzalliklari ko‘proq, faqat … bo‘lsa'], ['On balance, …', 'Hammasini hisobga olganda, …']]],
avoid: [['Firstly … Secondly … Thirdly … Fourthly …', 'Ikkita fikr, har biri misol bilan', 'Uzun ro‘yxatda fikrlar ochilmay qoladi.'], ['There is many advantages.', 'There are many advantages.', 'Ko‘plikda there are ishlatiladi.'], ['Qarorni aytmay tugatish', 'For me, the advantages are greater.', 'Savolning oxirgi qismi aynan shuni so‘raydi.']],
quiz: `Ikki afzallik, ikki kamchilik, qaror va shart.
There ___ several disadvantages.|are|is|has
The biggest advantage ___ living at home is money.|of|from|to
The advantages are greater, as long ___ you are careful.|as|that|than
Har tomondan nechta fikr yetarli?|Ikkita, misoli bilan|Oltita, misolsiz|Faqat bittasi, bir gapda
It saves money. It isn’t perfect, ___.|though|so|because
One problem is ___ you have less freedom.|that|what|of
Qaysi gap qarorni bildiradi?|On balance, I think it is worth it.|There are two sides.|Many students do it.
I don’t pay rent, ___ I can save money.|so|but|although`}
];
for (const x of window.ZA_MULTI_LEARN) if (window.ZA_QUIZZES) window.ZA_QUIZZES[x.id] = x.quiz;
})();
