// Grammatika: yozma tushuntirish va mashqlar (Destination uslubida, hamma gaplar original). Kalit: videos.js dagi grammar id.
// 1-qator: qisqa izoh. + qachon ishlatiladi|misol|tarjima. | jadval qatori (birinchisi sarlavha). x xato|to'g'ri|sabab.
// Mashqlar: = bo'lim sarlavhasi. ? tanlash: gap|to'g'ri|xato|xato. _ yozish: gap|javob / boshqa javob. ~ gapni to'liq yozish: berilgan|javob / boshqa javob.
// Mashqlar soni: A0 – 10, A1 – 12, A2 – 15, B1 – 16, B2 – 18, C1 – 20.
window.ZA_GRAMMAR = {
'grammar-this-is-that-is': `Bir narsani ko‘rsatib aytganda this, that, these, those ishlatamiz. Ikki savol bering: narsa yaqinmi yoki uzoqmi? Bittami yoki ko‘pmi?
+ This: bitta, yaqin|This is my phone.|Bu mening telefonim.
+ That: bitta, uzoq|That is a bus.|Anavi avtobus.
+ These: ko‘p, yaqin|These are my books.|Bular mening kitoblarim.
+ Those: ko‘p, uzoq|Those are birds.|Anavilar qushlar.
| |Yaqin|Uzoq
|Bitta|this is|that is
|Ko‘p|these are|those are
x This are my shoes.|These are my shoes.|Oyoq kiyim ko‘plikda, shuning uchun these are.
x These is a cat.|This is a cat.|Bitta mushuk: this is.
= A. To‘g‘ri so‘zni tanlang
? (yaqin, bitta) ___ is my bag.|This|These|Those
? (uzoq, bitta) ___ is a plane.|That|These|Those
? (yaqin, ko‘p) ___ are my pencils.|These|This|That
? (uzoq, ko‘p) ___ are trees.|Those|That|This
? These ___ my sisters.|are|is|am
= B. Bo‘sh joyga is yoki are yozing
_ That ___ our school.|is
_ Those ___ big dogs.|are
_ This ___ my friend Anvar.|is
= C. Xatoni tuzatib, gapni to‘liq yozing
~ These is my keys.|These are my keys.
~ This are an apple.|This is an apple.`,
'grammar-subject-pronouns': `Kishilik olmoshi ism o‘rniga keladi. Ismni qayta-qayta aytmaslik uchun kerak. O‘zbek tilida “u” bitta, ingliz tilida uchta: he, she, it.
+ He: o‘g‘il bola yoki erkak|Ali is ten. He is my brother.|Ali o‘n yoshda. U mening ukam.
+ She: qiz bola yoki ayol|Nodira is a teacher. She is kind.|Nodira o‘qituvchi. U mehribon.
+ It: narsa, hayvon, joy|My bag is new. It is red.|Sumkam yangi. U qizil.
+ They: ko‘p odam yoki narsa|Ali and Laylo are here. They are friends.|Ali va Laylo shu yerda. Ular do‘st.
|Birlik|Ko‘plik
|I (men)|we (biz)
|you (sen, siz)|you (sizlar)
|he, she, it (u)|they (ular)
x My mother is a doctor. He is kind.|My mother is a doctor. She is kind.|Ona ayol, shuning uchun she.
x i am a student.|I am a student.|I doim katta harf bilan yoziladi.
= A. To‘g‘ri olmoshni tanlang
? My father is tall. ___ is a driver.|He|She|It
? The book is old. ___ is on the table.|It|He|They
? Dilnoza is my sister. ___ is six.|She|He|It
? My friend and I are in the park. ___ are happy.|We|They|You
? The cats are small. ___ are white.|They|It|We
= B. Ajratilgan so‘z o‘rniga olmosh yozing
_ (Tom) ___ is at school.|He
_ (Tom and Ann) ___ are at home.|They
_ (The car) ___ is blue.|It
= C. Xatoni tuzatib, gapni to‘liq yozing
~ Malika is my friend. He is nice.|Malika is my friend. She is nice. / She is nice.
~ The dogs are big. It are black.|The dogs are big. They are black. / They are black.`,
'grammar-verb-to-be-am-is-are': `To be “bo‘lmoq” degani. O‘zbekcha “Men o‘quvchiman” gapida alohida fe’l ko‘rinmaydi, lekin inglizchada u albatta kerak: I am a student.
+ Kimligini aytish|She is a nurse.|U hamshira.
+ Holatni aytish|We are tired.|Biz charchaganmiz.
+ Joyni aytish|I am at home.|Men uydaman.
+ Yoshni aytish|He is nine.|U to‘qqiz yoshda.
| |Darak|Inkor|Savol
|I|I am (I’m)|I am not|Am I …?
|he, she, it|he is (he’s)|he is not (isn’t)|Is he …?
|we, you, they|they are (they’re)|they are not (aren’t)|Are they …?
x I student.|I am a student.|Fe’lsiz gap bo‘lmaydi.
x He is not is here.|He is not here.|is bir marta yoziladi.
= A. To‘g‘ri shaklni tanlang
? I ___ from Tashkent.|am|is|are
? My brother ___ eight.|is|am|are
? We ___ in the classroom.|are|is|am
? ___ she your teacher?|Is|Are|Am
? The windows ___ open.|are|is|am
= B. Inkor shaklini yozing: isn’t yoki aren’t
_ It ___ cold today. It is hot.|isn’t / is not
_ They ___ at school. They are at home.|aren’t / are not
_ My room ___ big. It is small.|isn’t / is not
= C. Savolga aylantiring
~ You are happy.|Are you happy?
~ He is a doctor.|Is he a doctor?`,
'grammar-a-an': `A va an “bitta” yoki “bir” degani. Ular bitta sanaladigan narsa oldidan keladi. Qaysi biri kerakligini keyingi so‘zning birinchi tovushi hal qiladi.
+ A: undosh tovush oldidan|I have a dog.|Mening itim bor.
+ An: unli tovush oldidan (a, e, i, o, u)|She is eating an orange.|U apelsin yeyapti.
+ Kasb aytganda|My uncle is a cook.|Amakim oshpaz.
+ Sifat oldidan ham shu qoida|It is an old car.|Bu eski mashina.
|a|an
|a book, a cat|an apple, an egg
|a uniform (yu… tovushi)|an hour (h o‘qilmaydi)
|a green apple|an orange bag
x It is a umbrella.|It is an umbrella.|umbrella unli tovush bilan boshlanadi.
x They are a books.|They are books.|Ko‘plik oldidan a va an qo‘yilmaydi.
= A. a yoki an ni tanlang
? ___ ice cream|an|a
? ___ banana|a|an
? ___ uniform|a|an
? ___ old man|an|a
? ___ young elephant|a|an
= B. a yoki an yozing
_ My sister is ___ engineer.|an
_ There is ___ yellow bus in the street.|a
_ I walk for ___ hour every day.|an
= C. Xatoni tuzatib, gapni to‘liq yozing
~ He is teacher.|He is a teacher.
~ It is an big house.|It is a big house.`,
'grammar-singular-and-plural-nouns': `Bitta narsa birlik, ikki va undan ko‘p narsa ko‘plik. O‘zbekchada “ikkita kitob” deymiz, inglizchada esa sondan keyin ham ko‘plik kerak: two books.
+ Odatda -s|one pen, three pens|bitta ruchka, uchta ruchka
+ s, sh, ch, x dan keyin -es|two boxes, four buses|ikkita quti, to‘rtta avtobus
+ Undosh + y bo‘lsa, y o‘rniga -ies|one city, two cities|bitta shahar, ikkita shahar
+ Ayrimlari butunlay o‘zgaradi|one man, two men|bitta erkak, ikkita erkak
|Birlik|Ko‘plik
|child (bola)|children
|woman (ayol)|women
|foot (oyoq)|feet
|mouse (sichqon)|mice
|fish, sheep (baliq, qo‘y)|fish, sheep (o‘zgarmaydi)
x I have two brother.|I have two brothers.|Sondan keyin ham ko‘plik kerak.
x three childs|three children|child so‘zi -s olmaydi.
= A. To‘g‘ri ko‘plikni tanlang
? one watch, two ___|watches|watchs|watchies
? one toy, five ___|toys|toies|toyes
? one woman, three ___|women|womans|womens
? one party, two ___|parties|partys|partyes
? one foot, two ___|feet|foots|feets
= B. Qavsdagi so‘zni ko‘plikda yozing
_ I can see four ___. (bus)|buses
_ The ___ are in the garden. (child)|children
_ We have three ___. (dictionary)|dictionaries
= C. Xatoni tuzatib, gapni to‘liq yozing
~ There are two man in the car.|There are two men in the car.
~ She has five dress.|She has five dresses.`,
'grammar-have-got-has-got': `Have got “menda bor” degan ma’noni beradi. Diqqat qiling: inglizchada “menda” emas, “men egaman” deyiladi, shuning uchun gap I bilan boshlanadi.
+ Narsa haqida|I have got a new bike.|Menda yangi velosiped bor.
+ Oila haqida|She has got two brothers.|Uning ikkita akasi bor.
+ Tashqi ko‘rinish haqida|He has got brown eyes.|Uning ko‘zlari jigarrang.
+ Kasallik haqida|I’ve got a headache.|Boshim og‘riyapti.
| |Darak|Inkor|Savol
|I, you, we, they|have got (’ve got)|haven’t got|Have you got …?
|he, she, it|has got (’s got)|hasn’t got|Has she got …?
|Qisqa javob|Yes, I have.|No, she hasn’t.|got qo‘shilmaydi
x My sister have got a cat.|My sister has got a cat.|My sister = she, shuning uchun has.
x Do you have got a pen?|Have you got a pen?|have got bilan do ishlatilmaydi.
= A. To‘g‘ri shaklni tanlang
? We ___ got a big garden.|have|has|are
? Our dog ___ got long ears.|has|have|is
? ___ your parents got a car?|Have|Has|Do
? Has he got a sister? – Yes, he ___.|has|has got|is
? I ___ got any money. Can you pay?|haven’t|hasn’t|don’t
= B. have got yoki has got shaklini yozing
_ My uncle ___ a small shop. (+)|has got / 's got
_ They ___ any pets. (–)|haven’t got / have not got
_ Kamila ___ a phone. She is only five. (–)|hasn’t got / has not got
_ I ___ three cousins in Samarkand. (+)|have got / 've got
= C. Gapni qavsdagi shaklga o‘zgartiring
~ She has got a ticket. (savol)|Has she got a ticket?
~ You have got a brother. (savol)|Have you got a brother?
~ He has got a beard. (inkor)|He hasn’t got a beard. / He has not got a beard.`,
'grammar-can-can-t': `Can qo‘lidan kelish, ruxsat va iltimosni bildiradi. Eng qulay tomoni: hamma shaxsda bir xil turadi va undan keyin fe’lning oddiy shakli keladi.
+ Qo‘lidan kelish|My brother can cook.|Akam ovqat pishira oladi.
+ Qo‘lidan kelmaslik|I can’t drive.|Men mashina hayday olmayman.
+ Ruxsat so‘rash|Can I open the window?|Derazani ochsam bo‘ladimi?
+ Iltimos|Can you help me?|Menga yordam bera olasizmi?
|Darak|Inkor|Savol|Qisqa javob
|I can swim.|I can’t swim.|Can you swim?|Yes, I can. / No, I can’t.
|She can swim.|She can’t swim.|Can she swim?|Yes, she can. / No, she can’t.
x He cans play chess.|He can play chess.|can ga -s qo‘shilmaydi.
x I can to swim.|I can swim.|can dan keyin to yo‘q.
x Do you can sing?|Can you sing?|Savolda can oldinga chiqadi.
= A. To‘g‘ri javobni tanlang
? My grandmother can ___ English.|speak|speaks|to speak
? A fish can swim, but it ___ walk.|can’t|can|doesn’t can
? ___ I use your phone, please?|Can|Do|Am
? Can they dance? – Yes, they ___.|can|do|are
? This box is very heavy. I ___ carry it.|can’t|can|cans
= B. can yoki can’t yozing
_ Birds ___ fly.|can
_ I’m sorry, I ___ come. I’m ill.|can’t / cannot
_ ___ you close the door, please?|Can
_ He is two months old. He ___ talk.|can’t / cannot
= C. Xatoni tuzatib, gapni to‘liq yozing
~ She can plays the piano.|She can play the piano.
~ Do you can ride a horse?|Can you ride a horse?
~ They can’t to find the key.|They can’t find the key. / They cannot find the key.`,
'grammar-possessive-adjectives-my-your-his': `Bu so‘zlar narsa kimga tegishliligini bildiradi. Ular doim ot oldidan keladi va ot ko‘plikda bo‘lsa ham o‘zgarmaydi: my book, my books.
+ Egasi erkak bo‘lsa his|Bobur loves his cat.|Bobur mushugini yaxshi ko‘radi.
+ Egasi ayol bo‘lsa her|Laylo is with her father.|Laylo otasi bilan.
+ Egasi narsa yoki hayvon bo‘lsa its|The dog is eating its food.|It ovqatini yeyapti.
+ Egasi ko‘p bo‘lsa their|They are painting their house.|Ular uyini bo‘yayapti.
|Kim|Kimniki|Misol
|I|my|my room
|you|your|your name
|he / she / it|his / her / its|her bag
|we|our|our street
|they|their|their car
x Laylo and his brother|Laylo and her brother|Egasiga qaraymiz: Laylo qiz, shuning uchun her.
x They’re house is big.|Their house is big.|they’re = they are, their = ularning.
= A. To‘g‘ri so‘zni tanlang
? I am Jasur. ___ surname is Karimov.|My|His|Your
? Mrs Brown is in ___ office.|her|his|she
? We love ___ city.|our|their|us
? My uncle and ___ daughter live here.|his|her|its
? The tree is losing ___ leaves.|its|it’s|her
= B. Egalik so‘zini yozing
_ They have a son. ___ son is a pilot.|Their
_ You look nice. I like ___ jacket.|your
_ He is a singer. ___ songs are famous.|His
_ I have a sister. ___ sister is a student.|My
= C. Xatoni tuzatib, gapni to‘liq yozing
~ We are cleaning ours room.|We are cleaning our room.
~ She is talking to she mother.|She is talking to her mother.
~ The children are in they’re beds.|The children are in their beds.`,
'grammar-there-is-there-are': `Biror joyda nima borligini aytganda there is yoki there are bilan boshlaymiz. O‘zbekcha “Xonada stol bor” gapi inglizchada teskari tuziladi: There is a table in the room.
+ Bitta narsa|There is a bank in our street.|Ko‘chamizda bank bor.
+ Ko‘p narsa|There are two beds in my room.|Xonamda ikkita karavot bor.
+ Sanalmaydigan narsa|There is some milk in the fridge.|Muzlatgichda sut bor.
+ Yo‘qligini aytish|There aren’t any chairs here.|Bu yerda stul yo‘q.
| |Birlik|Ko‘plik
|Darak|There is a …|There are some …
|Inkor|There isn’t a …|There aren’t any …
|Savol|Is there a …?|Are there any …?
x In my room is a table.|There is a table in my room.|Mavjudlikni there is bilan boshlaymiz.
x There are a park near here.|There is a park near here.|Bitta park: there is.
= A. To‘g‘ri javobni tanlang
? There ___ three shops near my house.|are|is|have
? There ___ a spider on the wall!|is|are|has
? ___ there any eggs in the kitchen?|Are|Is|Have
? There isn’t ___ water in the bottle.|any|some|a
? Is there a hospital here? – Yes, ___.|there is|it is|there are
= B. is, are, isn’t yoki aren’t yozing
_ There ___ a big lake in the park. We swim there.|is
_ There ___ any buses at night, so we take a taxi.|aren’t / are not
_ ___ there a computer in your room?|Is
_ There ___ a lift in this building, so we use the stairs.|isn’t / is not
= C. Gapni to‘liq yozing
~ There is a cinema in your town. (savol)|Is there a cinema in your town?
~ There are some apples on the table. (inkor)|There aren’t any apples on the table. / There are not any apples on the table. / There are no apples on the table.
~ There is ten boys in my class. (xatoni tuzating)|There are ten boys in my class.`,
'grammar-prepositions-of-place-in-on-under': `Bu so‘zlar narsa qayerda turganini aytadi. O‘zbekchada “stol ustida” deymiz, inglizchada esa predlog otdan oldin keladi: on the table.
+ in: ichida|The milk is in the fridge.|Sut muzlatgichda.
+ on: ustida, sirtida|The clock is on the wall.|Soat devorda.
+ under: tagida|The cat is under the bed.|Mushuk karavot tagida.
+ between: ikki narsa orasida|The bank is between the café and the school.|Bank kafe bilan maktab orasida.
|Predlog|Ma’nosi|Misol
|next to|yonida|next to the door
|behind|orqasida|behind the tree
|in front of|oldida|in front of the house
|above|tepasida (tegmasdan)|above the sofa
x The book is the table on.|The book is on the table.|Predlog otdan oldin turadi.
x in front the school|in front of the school|of tushib qolmasin.
= A. To‘g‘ri predlogni tanlang
? The keys are ___ my pocket.|in|on|under
? The boat is under the bridge, so the bridge is ___ the boat.|above|behind|in
? There is a carpet ___ the floor.|on|in|between
? I sit ___ Aziz and Olim, so I can talk to both.|between|under|above
? We can’t see the sun. It is ___ the clouds.|behind|in front of|on
= B. Bitta predlog yozing
_ There are twenty students ___ our classroom.|in
_ The plates are ___ the table. Let’s eat.|on
_ The ball rolled ___ the chair, so I had to lie on the floor to get it.|under
_ The bus stop is ___ to the park.|next
= C. Xatoni tuzatib, gapni to‘liq yozing
~ My phone is in the table.|My phone is on the table.
~ The car is in front the garage.|The car is in front of the garage.
~ The shop is next the bank.|The shop is next to the bank.`,
'grammar-present-simple': `Present Simple doim yoki odatda bo‘ladigan ishlar uchun. Eng ko‘p unutiladigan narsa: he, she, it bilan fe’lga -s qo‘shiladi.
+ Odat|I get up at seven.|Men yettida turaman.
+ Doimiy holat|She works in a bank.|U bankda ishlaydi.
+ Hammaga ma’lum haqiqat|Water boils at 100 degrees.|Suv 100 darajada qaynaydi.
+ Jadval|The train leaves at nine.|Poyezd to‘qqizda jo‘naydi.
| |Darak|Inkor|Savol
|I, you, we, they|I work|I don’t work|Do you work?
|he, she, it|she works|she doesn’t work|Does she work?
|-es oladiganlar|go – goes, watch – watches|study – studies|have – has
x He work here.|He works here.|he bilan -s kerak.
x She doesn’t works.|She doesn’t work.|-s ni does o‘ziga olib qo‘ygan, fe’l asl holida qoladi.
x Where you live?|Where do you live?|Savolda do yoki does kerak.
= A. To‘g‘ri shaklni tanlang
? My father ___ coffee every morning.|drinks|drink|drinking
? We ___ to school on Sundays.|don’t go|doesn’t go|not go
? ___ your friends play football?|Do|Does|Are
? The shop ___ at eight o’clock.|opens|open|opening
? How often ___ she visit you?|does|do|is
= B. Qavsdagi fe’lni to‘g‘ri shaklda yozing
_ Nilufar ___ English and French. (study)|studies
_ My parents ___ in a small village. (live)|live
_ Bek ___ meat. He is a vegetarian. (not eat)|doesn’t eat / does not eat
_ The film ___ at six. (finish)|finishes
= C. Gapni qavsdagi shaklga o‘zgartiring
~ They speak Russian. (savol)|Do they speak Russian?
~ He plays the guitar. (savol)|Does he play the guitar?
~ My sister likes fish. (inkor)|My sister doesn’t like fish. / My sister does not like fish.`,
'grammar-present-continuous': `Present Continuous aynan hozir yoki shu kunlarda bo‘layotgan ish uchun. Ikki bo‘lagi bor va ikkalasi ham shart: am/is/are va fe’l + -ing.
+ Hozir bo‘layotgan ish|Be quiet! The baby is sleeping.|Jim! Chaqaloq uxlayapti.
+ Shu kunlardagi vaqtinchalik ish|I’m staying with my aunt this week.|Bu hafta xolamnikida turibman.
+ Aniq kelishilgan reja|We’re meeting Ali tonight.|Bugun kechqurun Ali bilan uchrashamiz.
| |Darak|Inkor|Savol
|I|I am reading|I’m not reading|Am I reading?
|he, she, it|she is reading|she isn’t reading|Is she reading?
|we, you, they|they are reading|they aren’t reading|Are they reading?
|Yozilishi|make – making|run – running|lie – lying
x She sleeping now.|She is sleeping now.|is tushib qolgan.
x I am knowing him.|I know him.|know, like, want, need odatda -ing olmaydi.
= A. To‘g‘ri shaklni tanlang
? Look! It ___.|is snowing|snows|snowing
? I ___ dinner at the moment.|am cooking|cook|cooking
? They usually walk, but today they ___ a taxi.|are taking|take|takes
? What ___ you doing now?|are|do|is
? I ___ some help, please.|need|am needing|needing
= B. Qavsdagi fe’lni Present Continuous da yozing
_ My brother ___ his bike in the park. (ride)|is riding / 's riding
_ We ___ TV. You can turn it off. (not watch)|aren’t watching / are not watching / 're not watching
_ Listen! Somebody ___ at the door. (knock)|is knocking / 's knocking
_ The children ___ in the pool. (swim)|are swimming
= C. Gapni to‘liq yozing
~ He is working today. (savol)|Is he working today?
~ They are listening to me. (inkor)|They aren’t listening to me. / They are not listening to me.
~ She are makeing a cake. (ikkita xatoni tuzating)|She is making a cake.`,
'grammar-prepositions-of-time-at-on-in': `O‘zbekchadagi “-da” (soat beshda, dushanbada, mayda) inglizchada uch xil bo‘ladi. Oson qoida: vaqt qancha aniq bo‘lsa, at; kun bo‘lsa, on; uzunroq davr bo‘lsa, in.
+ at: soat va aniq payt|The lesson starts at nine.|Dars to‘qqizda boshlanadi.
+ on: kun va sana|We have a test on Monday.|Dushanbada testimiz bor.
+ in: oy, fasl, yil|It snows in January.|Yanvarda qor yog‘adi.
+ in: kun qismi|I read in the evening.|Kechqurun kitob o‘qiyman.
|at|on|in
|at 7 o’clock|on Friday|in May
|at night|on 5 June|in 2020
|at the weekend|on my birthday|in winter
|at lunchtime|on Sunday morning|in the morning
x I was born on 2012.|I was born in 2012.|Yil bilan in.
x See you in next Monday.|See you next Monday.|next, last, this, every oldidan predlog qo‘yilmaydi.
= A. at, on yoki in ni tanlang
? My lesson is ___ half past three.|at|on|in
? We go to the mountains ___ summer.|in|on|at
? The party is ___ Saturday evening.|on|in|at
? The streets are quiet ___ night.|at|in|on
? Independence Day is ___ 1 September.|on|in|at
= B. Predlog yozing. Kerak bo‘lmasa, – belgisini qo‘ying
_ He was born ___ 1998.|in
_ I always drink tea ___ the morning.|in
_ We play tennis ___ every Sunday.|– / -
_ The shop closes ___ midnight.|at
= C. Xatoni tuzatib, gapni to‘liq yozing
~ My birthday is on April.|My birthday is in April.
~ Let’s meet in 6 o’clock.|Let’s meet at 6 o’clock.
~ I don’t work in Sundays.|I don’t work on Sundays. / I do not work on Sundays.`,
'grammar-adverbs-of-frequency': `Bu so‘zlar “qanchalik tez-tez?” degan savolga javob beradi. Ma’nosi oson, asosiysi gapdagi o‘rni.
+ Asosiy fe’ldan oldin|I always brush my teeth.|Men doim tishimni yuvaman.
+ am, is, are dan keyin|He is never late.|U hech qachon kechikmaydi.
+ can yoki don’t dan keyin|I don’t usually eat meat.|Odatda go‘sht yemayman.
+ Savolda egadan keyin|Do you often cook?|Tez-tez ovqat pishirasizmi?
|So‘z|Ma’nosi|Taxminan
|always|doim|100%
|usually|odatda|80%
|often|tez-tez|60%
|sometimes|ba’zan|40%
|rarely|kamdan-kam|10%
|never|hech qachon|0%
x I go always by bus.|I always go by bus.|always asosiy fe’ldan oldin turadi.
x I don’t never smoke.|I never smoke.|never o‘zi inkor, don’t ortiqcha.
= A. To‘g‘ri javobni tanlang
? I brush my teeth every day. I ___ brush my teeth.|always|never|rarely
? He has a car, so he ___ takes the bus. Maybe once a year.|rarely|usually|always
? Our teacher ___ angry.|is never|never is|doesn’t never
? They ___ dinner at seven.|usually have|have usually|has usually
? Do you ___ go to the theatre?|often|never often|often do
= B. Mos so‘zni yozing: always, usually, sometimes, never
_ She is a vegetarian. She ___ eats meat. (0%)|never
_ I get up at six every day, even on Sundays. I ___ get up at six. (100%)|always
_ We ___ eat at home, but on Fridays we go to a café. (80%)|usually
_ It is hot here, but it ___ rains in summer. (40%)|sometimes
= C. Qavsdagi so‘zni qo‘shib, gapni to‘liq yozing
~ I am tired after work. (often)|I am often tired after work. / I’m often tired after work.
~ She drinks coffee. (never)|She never drinks coffee.
~ They don’t watch TV. (usually)|They don’t usually watch TV. / They do not usually watch TV. / They usually don’t watch TV.`,
'grammar-object-pronouns-me-him-them': `Ish-harakat kimga yoki nimaga qaratilganini aytganda shu olmoshlar ishlatiladi: meni, menga, uni, ularga. Gapning egasi bo‘lsa I, he, they; fe’ldan keyin kelsa me, him, them.
+ Fe’ldan keyin|I know him.|Men uni taniyman.
+ Predlogdan keyin|This present is for her.|Bu sovg‘a unga.
+ Ikki kishi haqida|She invited Aziz and me.|U Aziz bilan meni taklif qildi.
+ Qisqa javobda|Who’s there? – It’s me.|Kim u? – Bu men.
|Ega (kim?)|To‘ldiruvchi (kimni? kimga?)
|I|me
|you|you
|he / she / it|him / her / it
|we|us
|they|them
x I love she.|I love her.|Fe’ldan keyin her.
x Give it to I.|Give it to me.|to dan keyin me.
x I like. (musiqa haqida)|I like it.|like dan keyin nimani yoqtirishingiz aytilishi kerak.
= A. To‘g‘ri olmoshni tanlang
? My grandparents live far away, so I often call ___.|them|they|their
? ___ and my sister are twins.|He|Him|His
? Can you help ___ with these bags? We’re tired.|us|we|our
? There’s a letter for ___, Malika.|you|your|she
? I bought a new coat, but I never wear ___.|it|him|them
= B. Bo‘sh joyga olmosh yozing
_ Mr Lee is a great teacher. Everybody likes ___.|him
_ Where are my glasses? I can’t see ___.|them
_ I’m lost. Can you help ___?|me
_ Zilola is ill, so I’m making some soup for ___.|her
_ We’re going to the zoo. Do you want to come with ___?|us
_ This phone is broken. I can’t use ___.|it
= C. Ajratilgan so‘z o‘rniga olmosh qo‘yib, gapni to‘liq yozing
~ I met *Rustam* yesterday.|I met him yesterday.
~ She is waiting for *her parents*.|She is waiting for them. / She’s waiting for them.
~ He gave *Laylo* a flower.|He gave her a flower.
~ The teacher asked *Ali and me* a question.|The teacher asked us a question.`,
'grammar-countable-and-uncountable-nouns-some-any': `Ba’zi narsalarni sanash mumkin: bitta olma, ikkita olma. Ba’zilarini esa sanab bo‘lmaydi: suv, non, pul, ma’lumot. Sanalmaydigan otlar a/an ham, -s ham olmaydi.
+ some: darak gapda|We need some bread.|Bizga non kerak.
+ any: inkor va savolda|There isn’t any sugar.|Shakar yo‘q.
+ some: taklif va iltimosda|Would you like some tea?|Choy ichasizmi?
+ Idish yoki bo‘lak bilan sanash|two bottles of water|ikki shisha suv
| |Sanaladigan (ko‘plik)|Sanalmaydigan
|Qancha?|How many eggs?|How much milk?
|Ko‘p|a lot of / many eggs|a lot of / much milk
|Ozgina|a few eggs|a little milk
|Doim sanalmaydigan|–|money, advice, information, homework, furniture
x I need an advice.|I need some advice.|advice sanalmaydi.
x How much people are here?|How many people are here?|people sanaladi va ko‘plikda.
x two breads|two pieces of bread|Nonni bo‘lak bilan sanaymiz.
= A. To‘g‘ri javobni tanlang
? How ___ money have you got?|much|many|few
? There are only ___ biscuits left.|a few|a little|much
? Can I have ___ water, please?|some|a|many
? The ___ in this room is old.|furniture|furnitures|a furniture
? We haven’t got ___ tomatoes.|any|some|much
= B. Bitta so‘z yozing: some, any, much, many, few yoki little
_ How ___ brothers have you got?|many
_ I’ve got a ___ time before the lesson. Let’s talk. (ozgina)|little
_ Is there ___ juice in the fridge?|any
_ She bought ___ flowers for her mother.|some
_ I don’t drink ___ coffee, only one cup a day.|much
_ He has a ___ good friends in the city. (bir nechta)|few
= C. Xatoni tuzatib, gapni to‘liq yozing
~ I have a lot of homeworks today.|I have a lot of homework today.
~ How much apples do you want?|How many apples do you want?
~ There aren’t some chairs in the room.|There aren’t any chairs in the room. / There are not any chairs in the room.
~ He gave me a good information.|He gave me some good information. / He gave me good information.`,
'grammar-someone-anything-nowhere': `Kimligi yoki nimaligi aniq aytilmaganda shu so‘zlar kerak bo‘ladi. Ular ikki bo‘lakdan tuziladi: some/any/no/every va one (odam), thing (narsa), where (joy).
+ some-: darak gapda|Someone is at the door.|Eshik oldida kimdir bor.
+ any-: savol va inkorda|I didn’t see anyone.|Men hech kimni ko‘rmadim.
+ no-: fe’l darak shaklda|Nobody knows the answer.|Javobni hech kim bilmaydi.
+ every-: fe’l birlikda|Everyone is here.|Hamma shu yerda.
| |Odam|Narsa|Joy
|some-|someone, somebody|something|somewhere
|any-|anyone, anybody|anything|anywhere
|no-|no one, nobody|nothing|nowhere
|every-|everyone, everybody|everything|everywhere
x I don’t know nothing.|I don’t know anything.|Bitta gapda bitta inkor yetadi.
x Everybody are happy.|Everybody is happy.|every- bilan fe’l birlikda.
x I read interesting something.|I read something interesting.|Sifat bu so‘zlardan keyin keladi.
= A. To‘g‘ri so‘zni tanlang
? I’m hungry. I want to eat ___.|something|someone|nothing
? There is ___ in the classroom. All the students have gone home.|nobody|anybody|somebody
? Did you go ___ last weekend?|anywhere|nowhere|anyone
? ___ was wet after the rain: the streets, the cars, the trees.|Everything|Everyone|Something
? She didn’t tell ___ her secret.|anyone|no one|someone
= B. Bitta so‘z yozing
_ I’m bored. There is ___ to do here. (no-)|nothing
_ ___ left a bag on the bus. Whose is it? (some-)|Someone / Somebody
_ Is there ___ in that box? (any-)|anything
_ I looked ___, but I couldn’t find my passport. (every-)|everywhere
_ We need ___ quiet to study. (some-)|somewhere
_ ___ came to the lesson because of the snow. The room was empty. (no-)|Nobody / No one
= C. Xatoni tuzatib, gapni to‘liq yozing
~ Everyone like ice cream.|Everyone likes ice cream.
~ I can’t hear nothing.|I can’t hear anything. / I cannot hear anything. / I can hear nothing.
~ Let’s watch funny something.|Let’s watch something funny.
~ Nobody don’t live there.|Nobody lives there.`,
'grammar-past-simple-was-were': `Was va were hozirgi am, is, are ning o‘tgan zamoni: edi, bo‘lgan edi. Kecha, o‘tgan yili yoki bolaligingizdagi holatni aytganda kerak.
+ O‘tmishdagi holat|I was tired yesterday.|Kecha charchagan edim.
+ O‘tmishdagi joy|They were in Bukhara last week.|Ular o‘tgan hafta Buxoroda edi.
+ O‘tmishda bor edi|There was a tree here.|Bu yerda daraxt bor edi.
+ Tug‘ilish haqida|She was born in 2005.|U 2005-yilda tug‘ilgan.
| |Darak|Inkor|Savol
|I, he, she, it|was|wasn’t|Was he …?
|you, we, they|were|weren’t|Were you …?
|there|there was / were|there wasn’t / weren’t|Was / Were there …?
x We was late.|We were late.|we bilan were.
x Did you were at home?|Were you at home?|was va were bilan did ishlatilmaydi.
x I born in May.|I was born in May.|was tushib qolmasin.
= A. To‘g‘ri shaklni tanlang
? The film ___ really boring.|was|were|did
? ___ you at the concert last night?|Were|Was|Did
? There ___ two men in the car.|were|was|did
? Where ___ your sister born?|was|were|did
? My parents ___ at home, so nobody opened the door.|weren’t|wasn’t|didn’t
= B. was, were, wasn’t yoki weren’t yozing
_ It ___ very hot last summer, about forty degrees.|was
_ The shops ___ open yesterday because it was a holiday. We couldn’t buy anything.|weren’t / were not
_ I ___ at school on Monday because I was ill.|wasn’t / was not
_ ___ there any good films on TV last night?|Were
_ My cousins ___ very happy with their presents.|were
_ Who ___ that man in the black coat?|was
= C. Gapni to‘liq yozing
~ He is at work. (yesterday)|He was at work yesterday. / Yesterday he was at work. / Yesterday, he was at work.
~ They were late. (savol)|Were they late?
~ The test was easy. (inkor)|The test wasn’t easy. / The test was not easy.
~ There was many cars in the street. (xatoni tuzating)|There were many cars in the street.`,
'grammar-past-simple-regular-and-irregular-verbs': `Past Simple tugagan ishni bildiradi: kecha, o‘tgan yili, ikki kun oldin. Fe’llar ikki xil: ba’zilariga -ed qo‘shiladi, ba’zilari esa o‘zgarib ketadi va ularni yodlash kerak.
+ Tugagan bitta ish|I called you yesterday.|Kecha senga qo‘ng‘iroq qildim.
+ Ketma-ket ishlar|He got up, washed and left.|U turdi, yuvindi va ketdi.
+ O‘tmishdagi odat|We played here every day.|Biz bu yerda har kuni o‘ynardik.
| |Darak|Inkor|Savol
|To‘g‘ri fe’l|She worked.|She didn’t work.|Did she work?
|Noto‘g‘ri fe’l|She went.|She didn’t go.|Did she go?
|-ed yozilishi|like – liked|study – studied|stop – stopped
|Ko‘p uchraydi|buy – bought, see – saw|take – took, eat – ate|come – came, write – wrote
x I didn’t went.|I didn’t go.|O‘tgan zamonni did ko‘rsatadi, fe’l asl holida.
x Did you saw it?|Did you see it?|Savolda ham shunday.
x He buyed a car.|He bought a car.|buy noto‘g‘ri fe’l.
= A. To‘g‘ri shaklni tanlang
? We ___ to the beach last Sunday.|went|goed|go
? She didn’t ___ my message.|answer|answered|answers
? ___ you sleep well?|Did|Were|Do
? The bus ___ in front of the museum.|stopped|stoped|stopping
? I ___ my keys two days ago.|lost|losed|lose
= B. Qavsdagi fe’lni Past Simple da yozing
_ My grandfather ___ this house in 1970. (build)|built
_ They ___ the match, so they were sad. (not win)|didn’t win / did not win
_ I ___ very hard for the exam. (study)|studied
_ She ___ a letter to her best friend. (write)|wrote
_ The children ___ all the cake. (eat)|ate
_ We ___ the film because it was too long. (not enjoy)|didn’t enjoy / did not enjoy
= C. Gapni to‘liq yozing
~ He bought a new phone. (savol)|Did he buy a new phone?
~ They came by train. (inkor)|They didn’t come by train. / They did not come by train.
~ I take a taxi. (yesterday)|I took a taxi yesterday. / Yesterday I took a taxi. / Yesterday, I took a taxi.
~ When did you met him? (xatoni tuzating)|When did you meet him?`,
'grammar-past-continuous': `Past Continuous o‘tmishda ma’lum paytda davom etib turgan ishni ko‘rsatadi. Ko‘pincha u hikoya foni bo‘ladi: uzoq ish davom etayotgan edi, birdan qisqa ish sodir bo‘ldi.
+ Aniq paytda davom etgan ish|At eight I was having dinner.|Soat sakkizda kechki ovqat yeyotgan edim.
+ Uzun ish + qisqa ish|I was walking home when it started to rain.|Uyga ketayotgan edim, yomg‘ir boshlandi.
+ Bir vaqtdagi ikki ish|While I was cooking, he was reading.|Men ovqat pishirayotganimda, u kitob o‘qiyotgan edi.
| |Darak|Inkor|Savol
|I, he, she, it|was working|wasn’t working|Was she working?
|you, we, they|were working|weren’t working|Were they working?
|when / while|while + uzun ish|when + qisqa ish (Past Simple)|
x I was have lunch.|I was having lunch.|was dan keyin -ing kerak.
x I walked home when I was meeting Ali.|I was walking home when I met Ali.|Uchrashish qisqa ish, yurish esa uzun.
x I was knowing the answer.|I knew the answer.|know, want, like odatda -ing olmaydi.
= A. To‘g‘ri shaklni tanlang
? She ___ a bath when the phone rang.|was having|had|is having
? While we ___ football, Timur fell and hurt his arm.|were playing|played|was playing
? What ___ you doing at ten last night?|were|was|did
? I was reading when the lights ___ out.|went|were going|go
? They ___ listening, so they didn’t hear the question.|weren’t|didn’t|wasn’t
= B. Qavsdagi fe’lni Past Simple yoki Past Continuous da yozing
_ It ___ when we left the house, so we took umbrellas. (rain)|was raining
_ I was driving to work when I ___ an accident. (see)|saw
_ While Mum ___, we cleaned the kitchen. (sleep)|was sleeping / slept
_ He broke a glass while he ___ the dishes. (wash)|was washing / washed
_ This time yesterday we ___ over the Black Sea. (fly)|were flying
_ She was shopping when somebody ___ her bag. (steal)|stole
= C. Gapni to‘liq yozing
~ They were working at nine o’clock. (savol)|Were they working at nine o’clock?
~ He was wearing a coat. (inkor)|He wasn’t wearing a coat. / He was not wearing a coat.
~ I was sleep when you called. (xatoni tuzating)|I was sleeping when you called.
~ While I was waiting for the bus, I was finding a coin. (xatoni tuzating)|While I was waiting for the bus, I found a coin.`,
'grammar-comparatives-and-superlatives': `Ikki narsani solishtirsak, qiyosiy daraja (kattaroq), uch va undan ko‘p narsa ichidan birini ajratsak, orttirma daraja (eng katta) kerak.
+ Ikki narsa: -er + than|My room is smaller than yours.|Xonam siznikidan kichikroq.
+ Uzun sifat: more + than|This book is more interesting than the film.|Bu kitob filmdan qiziqroq.
+ Eng …: the -est / the most|It is the oldest house in the street.|Bu ko‘chadagi eng eski uy.
+ Teng: as … as|He is as tall as his father.|Uning bo‘yi otasiniki bilan teng.
|Sifat|Qiyosiy|Orttirma
|Qisqa: tall|taller|the tallest
|big, hot|bigger, hotter|the biggest, the hottest
|y bilan: easy|easier|the easiest
|Uzun: expensive|more expensive|the most expensive
|good / bad / far|better / worse / further|the best / the worst / the furthest
x She is more taller than me.|She is taller than me.|-er bor joyda more kerak emas.
x He is the best student of the class.|He is the best student in the class.|Joy va guruh oldidan in.
x Tashkent is bigger that Samarkand.|Tashkent is bigger than Samarkand.|Solishtirganda than.
= A. To‘g‘ri javobni tanlang
? A plane is ___ than a train.|faster|more fast|the fastest
? This is ___ day of the year.|the hottest|hotter|the most hot
? My new job is ___ than my old one.|more difficult|difficulter|most difficult
? Your cake is good, but hers is ___.|better|gooder|the best
? My bag isn’t as heavy ___ yours.|as|than|like
= B. Qavsdagi sifatni to‘g‘ri shaklda yozing. Kerak bo‘lsa the, more yoki most qo‘shing
_ Today is ___ than yesterday. I need a coat. (cold)|colder
_ It was ___ film I have ever seen. I fell asleep. (bad)|the worst
_ Gold is ___ than silver. (expensive)|more expensive
_ Jamila is ___ girl in our class. She is 180 cm. (tall)|the tallest
_ My suitcase is ___ than yours. Can you help me? (heavy)|heavier
_ She is ___ singer in the country. Everybody knows her. (famous)|the most famous
= C. Ma’nosini saqlab, gapni to‘liq yozing
~ Ali is older than Bek. → Bek is …|Bek is younger than Ali.
~ The red car is cheaper than the blue car. → The blue car is …|The blue car is more expensive than the red car. / The blue car is more expensive than the red one.
~ Nobody in my family is taller than Dad. → Dad is …|Dad is the tallest in my family. / Dad is the tallest person in my family. / Dad is the tallest one in my family.
~ This exercise is more easy than that one. (xatoni tuzating)|This exercise is easier than that one.`,
'grammar-future-will-and-going-to': `Kelasi zamonni ikki xil aytamiz. Qaror qachon qilinganini o‘ylang: oldindan o‘ylab qo‘yilgan bo‘lsa going to, hozir gapirayotganda qaror qilsangiz will.
+ going to: reja|I’m going to learn German next year.|Kelasi yil nemis tilini o‘rganmoqchiman.
+ going to: belgisi ko‘rinib turibdi|Look at the clouds! It’s going to rain.|Bulutlarga qara! Yomg‘ir yog‘adi.
+ will: hozirgi qaror yoki taklif|The phone is ringing. I’ll answer it.|Telefon jiringlayapti. Men olaman.
+ will: fikr yoki va’da|I think you’ll pass the exam.|Menimcha, imtihondan o‘tasan.
| |will|going to
|Darak|I will (I’ll) help|I am going to help
|Inkor|I won’t help|I’m not going to help
|Savol|Will you help?|Are you going to help?
x I going to buy a car.|I am going to buy a car.|am, is, are tushib qolmasin.
x She will to call you.|She will call you.|will dan keyin to yo‘q.
x I’m thirsty. I’m going to have a juice, please.|I’m thirsty. I’ll have a juice, please.|Shu onda qilingan qaror: will.
= A. To‘g‘ri javobni tanlang
? This bag is heavy. – Wait, I ___ you.|’ll help|’m going to help|help
? We’ve sold our flat. We ___ to Fergana.|’re going to move|’ll move|move
? Be careful! You ___ that glass!|’re going to drop|’ll drop|drop
? I promise I ___ anyone.|won’t tell|’m not telling|don’t tell
? ___ you going to invite Kamola?|Are|Will|Do
= B. will yoki be going to bilan yozing
_ There’s no milk. – OK, I ___ some. (get)|will get / 'll get
_ She has a ticket. She ___ her aunt in Turkey next month. (visit)|is going to visit / 's going to visit
_ I think people ___ on the moon one day. (live)|will live / 'll live
_ Look at that boy on the wall! He ___! (fall)|is going to fall / 's going to fall
_ Don’t worry, the test ___ difficult. (not be)|won’t be / will not be
_ We have a plan: we ___ our house this summer. (paint)|are going to paint / 're going to paint
= C. Gapni to‘liq yozing
~ He is going to study medicine. (savol)|Is he going to study medicine?
~ They will come tomorrow. (inkor)|They won’t come tomorrow. / They will not come tomorrow.
~ I’m going to eat meat this week. (inkor)|I’m not going to eat meat this week. / I am not going to eat meat this week.
~ We going to have a party. (xatoni tuzating)|We are going to have a party. / We’re going to have a party.`,
'grammar-articles-a-an-the': `O‘zbek tilida artikl yo‘q, shuning uchun u ko‘p unutiladi. Bitta savol yordam beradi: suhbatdoshim aynan qaysi narsa haqida gapirayotganimni biladimi? Bilsa, the. Bilmasa, a yoki an.
+ a/an: birinchi marta, istalgan bittasi|I saw a film yesterday.|Kecha bir film ko‘rdim.
+ the: endi ma’lum|The film was very funny.|O‘sha film juda kulgili edi.
+ the: yagona narsa|The sun is hot.|Quyosh issiq.
+ Artiklsiz: umuman aytilganda|I love music. Dogs are clever.|Musiqani yaxshi ko‘raman. Itlar aqlli.
|the kerak|Artikl kerak emas
|daryo, dengiz: the Nile, the Black Sea|shahar, ko‘p davlatlar: Paris, Japan
|the USA, the UK|tillar va fanlar: English, history
|the piano, the guitar (asbob)|football, chess (o‘yin)
|the best, the first|have lunch, go to school, at home
x She is teacher.|She is a teacher.|Kasb oldidan a yoki an.
x I like the dogs. (hamma itlar)|I like dogs.|Umumiy ma’noda artikl yo‘q.
x The Uzbekistan is my country.|Uzbekistan is my country.|Ko‘p davlat nomlari artiklsiz.
= A. To‘g‘ri javobni tanlang (– artikl kerak emas)
? Can you close ___ door, please?|the|a|–
? My brother wants to be ___ pilot.|a|the|–
? We have ___ lunch at one o’clock.|–|the|a
? ___ moon is very bright tonight.|The|A|–
? She speaks ___ Spanish very well.|–|the|a
= B. a, an, the yoki – belgisini yozing
_ I’ve got ___ cat and two dogs. (birinchi marta aytilyapti)|a
_ There is a park near here. ___ park is beautiful in spring.|The
_ He plays ___ football every weekend.|– / -
_ It takes ___ hour to get there.|an
_ This is ___ best restaurant in town.|the
_ They live in ___ London.|– / -
= C. Xatoni tuzatib, gapni to‘liq yozing
~ My father is engineer.|My father is an engineer.
~ I go to the school by bus. (men o‘quvchiman)|I go to school by bus.
~ She can play piano.|She can play the piano.
~ The life is beautiful.|Life is beautiful.`,
'grammar-too-and-enough': `Too “haddan ortiq” degani va doim muammo borligini bildiradi. Enough esa “yetarli”. Asosiysi ularning o‘rni: too sifatdan oldin, enough sifatdan keyin, lekin otdan oldin.
+ too + sifat|This coat is too big for me.|Bu palto menga juda katta (to‘g‘ri kelmaydi).
+ sifat + enough|He is old enough to drive.|U mashina haydash uchun yetarli yoshda.
+ enough + ot|We have enough chairs.|Stullarimiz yetarli.
+ too much / too many + ot|There is too much salt in the soup.|Sho‘rvada tuz haddan ortiq.
|Tuzilishi|Misol
|too + sifat + to + fe’l|too tired to cook
|sifat + enough + to + fe’l|strong enough to lift it
|not + sifat + enough|not warm enough
|too many + sanaladigan|too many cars
|too much + sanalmaydigan|too much noise
x I’m enough tall.|I’m tall enough.|enough sifatdan keyin.
x The film was too good!|The film was very good!|too salbiy ma’noda, maqtaganda very.
x It’s too much expensive.|It’s too expensive.|Sifat oldidan faqat too.
= A. To‘g‘ri javobni tanlang
? The water is ___ to swim in. Let’s go home.|too cold|cold enough|enough cold
? She isn’t ___ to reach the shelf.|tall enough|enough tall|too tall
? There are ___ people here. I can’t move.|too many|too much|enough
? Do we have ___ for everyone?|enough plates|plates enough|too plates
? This tea is ___ sweet. I can’t drink it.|too|enough|too much
= B. too, enough, much yoki many yozing
_ I can’t read this. The letters are ___ small.|too
_ Is your room warm ___, or do you need a blanket?|enough
_ You eat too ___ chocolate.|much
_ He made too ___ mistakes in the test.|many
_ We didn’t have ___ time to finish, so we stopped.|enough
_ I’m ___ tired to go out tonight.|too
= C. Ma’nosini saqlab, gapni to‘liq yozing
~ He is too young to drive. (old enough) → He isn’t …|He isn’t old enough to drive. / He is not old enough to drive.
~ The box isn’t light enough to carry. (heavy) → The box is …|The box is too heavy to carry.
~ The room isn’t big enough for us. (small) → The room is …|The room is too small for us.
~ I’m not enough strong to lift it. (xatoni tuzating)|I’m not strong enough to lift it. / I am not strong enough to lift it.`,
'grammar-used-to': `Used to ilgari bo‘lgan, lekin hozir yo‘q odat yoki holatni bildiradi. O‘zbekchadagi “-ar edi” ga yaqin: I used to play here – ilgari shu yerda o‘ynardim (hozir o‘ynamayman).
+ Ilgarigi odat|I used to walk to school.|Ilgari maktabga piyoda borardim.
+ Ilgarigi holat|This café used to be a bank.|Bu kafe ilgari bank edi.
+ Ilgari bo‘lmagan narsa|I didn’t use to like olives.|Ilgari zaytunni yoqtirmas edim.
+ Savol|Did you use to have long hair?|Ilgari sochingiz uzun bo‘lganmi?
|Darak|Inkor|Savol
|I used to swim.|I didn’t use to swim.|Did you use to swim?
|She used to live here.|She didn’t use to live here.|Did she use to live here?
x I use to smoke when I was young.|I used to smoke when I was young.|Darak gapda doim used, -d bilan.
x Did you used to work here?|Did you use to work here?|did bor joyda -d tushadi.
x I used to go to Rome in 2015.|I went to Rome in 2015.|Bir marta bo‘lgan ishga Past Simple kerak.
= A. To‘g‘ri javobni tanlang
? My dad ___ a beard, but he shaved it off.|used to have|use to have|used having
? ___ you use to walk to school?|Did|Do|Were
? We didn’t ___ have the internet at home.|use to|used to|using to
? I ___ my leg when I was ten.|broke|used to break|use to break
? There ___ a cinema here. Now it’s a supermarket.|used to be|used to|was used be
= B. used to va qavsdagi fe’l bilan yozing
_ My grandmother ___ in a factory. Now she is retired. (work)|used to work
_ I ___ coffee, but now I drink three cups a day. (not like)|didn’t use to like / did not use to like
_ Did they ___ near the sea? (live)|use to live
_ People ___ letters. Now they send messages. (write)|used to write
_ She ___ so confident. She was very shy as a child. (not be)|didn’t use to be / did not use to be
_ Where did you ___ when you were a child? (play)|use to play
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ He was a teacher, but he isn’t now. → He ___ a teacher.|used to be
_ I didn’t eat fish as a child, but I do now. → I ___ fish.|didn’t use to eat / did not use to eat
_ We don’t play chess any more. → We ___ chess.|used to play
~ Did he used to play football? (xatoni tuzating)|Did he use to play football?
~ I use to have a bike. (xatoni tuzating)|I used to have a bike.`,
'grammar-present-perfect': `Present Perfect o‘tmish bilan hozirni bog‘laydi. Ish qachon bo‘lgani emas, uning hozirgi natijasi yoki tajriba muhim. I’ve lost my key degan odam hozir uyga kira olmayapti.
+ Hozirgi natija|I’ve lost my key.|Kalitimni yo‘qotib qo‘ydim (hozir yo‘q).
+ Hayotiy tajriba|Have you ever been to India?|Hech Hindistonda bo‘lganmisiz?
+ Hozirgacha davom etgan holat|We’ve lived here for ten years.|Bu yerda o‘n yildan beri yashaymiz.
+ Yangilik|She’s just had a baby.|U yaqindagina farzand ko‘rdi.
|So‘z|O‘rni|Misol
|ever, never|have dan keyin|I’ve never seen snow.
|just, already|have dan keyin|He’s already left.
|yet|inkor va savol oxirida|Have you finished yet?
|for|davomiylik|for three days, for a long time
|since|boshlangan vaqt|since Monday, since 2015
x I have saw this film.|I have seen this film.|have dan keyin fe’lning 3-shakli.
x I know him since 2010.|I have known him since 2010.|Hozirgacha davom etsa, Present Perfect.
x She has gone to Paris twice.|She has been to Paris twice.|Borib qaytgan bo‘lsa been, hali o‘sha yerda bo‘lsa gone.
= A. To‘g‘ri javobni tanlang
? I haven’t done my homework ___.|yet|already|just
? They have been married ___ 2008.|since|for|from
? Have you ___ eaten sushi?|ever|yet|never
? Where’s Dad? – He has ___ to the shop. He’ll be back soon.|gone|been|went
? We’ve known each other ___ a long time.|for|since|in
= B. Qavsdagi fe’lni Present Perfect da yozing
_ I ___ my arm, so I can’t play. (break)|have broken
_ She ___ her room yet. It’s a mess. (not clean)|hasn’t cleaned / has not cleaned
_ Have they ever ___ in a plane? – No, never. (fly)|flown
_ My brother ___ three languages so far. (learn)|has learned / has learnt
_ We ___ that restaurant before. Is it good? (never try)|have never tried
_ Look! Somebody ___ the window. (open)|has opened
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ I moved here in 2019 and I still live here. → I ___ here since 2019. (live)|have lived / have been living
_ This is my first visit to London. → I ___ to London before. (never)|have never been
_ He left a moment ago. → He has ___ left.|just
~ I have already did it. (xatoni tuzating)|I have already done it.
~ She has worked here since five years. (xatoni tuzating)|She has worked here for five years.`,
'grammar-present-perfect-or-past-simple': `Ikkalasi ham o‘tgan ish haqida. Farqi bitta savolda: qachon bo‘lgani aytilganmi va u vaqt tugaganmi? Ha bo‘lsa, Past Simple. Vaqt aytilmasa yoki hali tugamagan bo‘lsa, Present Perfect.
+ Aniq o‘tgan vaqt|I saw Ali yesterday.|Kecha Alini ko‘rdim.
+ Vaqti aytilmagan|I have seen this film.|Bu filmni ko‘rganman.
+ Tugamagan vaqt|I’ve had two coffees today.|Bugun ikki piyola kofe ichdim.
+ Avval tajriba, keyin tafsilot|I’ve been to Turkey. I went there in 2022.|Turkiyada bo‘lganman. U yerga 2022-yilda borganman.
|Past Simple|Present Perfect
|yesterday, last week, in 2010|ever, never, just, already, yet
|two days ago, when I was a child|today, this week (hali tugamagan)
|When did you …?|How long have you …?
|He lived here for a year. (endi yashamaydi)|He has lived here for a year. (hozir ham yashaydi)
x I have seen him yesterday.|I saw him yesterday.|yesterday tugagan vaqt.
x When have you arrived?|When did you arrive?|When aniq vaqtni so‘raydi.
x Did you ever eat snails? (tajriba)|Have you ever eaten snails?|Hayotiy tajribaga Present Perfect.
= A. To‘g‘ri javobni tanlang
? I ___ my passport last week.|lost|have lost|lose
? ___ you ever met a famous person?|Have|Did|Do
? She ___ here since Monday.|has been|was|is
? When ___ you buy this car?|did|have|were
? Shakespeare ___ many plays.|wrote|has written|has wrote
= B. Qavsdagi fe’lni to‘g‘ri zamonda yozing
_ We ___ to a new flat in March. (move)|moved
_ I ___ this book three times, and I still love it. (read)|have read
_ He ___ his homework two hours ago. (finish)|finished
_ They ___ yet, so let’s wait. (not arrive)|haven’t arrived / have not arrived
_ My grandfather ___ in a mine when he was young. (work)|worked
_ How long ___ your best friend? (you, know)|have you known
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ I bought this phone a year ago. → I ___ this phone for a year. (have)|have had
_ She started her job in May. → She has had her job ___ May.|since
_ We last saw him in 2020. → We ___ him since 2020. (not see)|haven’t seen / have not seen
~ I have been to the cinema last night. (xatoni tuzating)|I went to the cinema last night. / I was at the cinema last night.
~ Did you ever been to Spain? (xatoni tuzating)|Have you ever been to Spain?`,
'grammar-present-perfect-continuous': `Bu zamon ish qancha vaqtdan beri davom etayotganini ta’kidlaydi. Tuzilishi: have yoki has + been + fe’l-ing. O‘zbekcha “uch soatdan beri kutyapman” degan ma’noga juda mos.
+ Hozirgacha davom etayotgan ish|I’ve been waiting for an hour.|Bir soatdan beri kutyapman.
+ Hozir ko‘rinib turgan sabab|You’re red. Have you been running?|Qizarib ketibsan. Yugurdingmi?
+ Oxirgi paytlardagi odat|She’s been sleeping badly.|Oxirgi paytlarda yomon uxlayapti.
|Present Perfect|Present Perfect Continuous
|Natija yoki son: I’ve read three books.|Jarayon: I’ve been reading all day.
|Tugagan: I’ve painted the door.|Tugamagan bo‘lishi mumkin: I’ve been painting the door.
|Holat fe’li: I’ve known him for years.|know, like, believe bilan ishlatilmaydi
x I am learning English for two years.|I have been learning English for two years.|for va since bilan Present Continuous emas.
x I have been knowing her for years.|I have known her for years.|know -ing olmaydi.
x I’ve been writing five emails.|I’ve written five emails.|Soni aytilsa, oddiy Present Perfect.
= A. To‘g‘ri javobni tanlang
? How long have you ___ the guitar?|been playing|playing|been played
? I’m tired because I ___ all day.|’ve been working|work|’m working
? She has ___ two novels.|written|been writing|wrote
? It has been snowing ___ this morning.|since|for|from
? We ___ him for ages.|’ve known|’ve been knowing|know
= B. Qavsdagi fe’lni Present Perfect Continuous da yozing
_ They ___ TV since lunch. (watch)|have been watching
_ My sister ___ for a job for two months. (look)|has been looking
_ Your eyes are red. Have you ___? (cry)|been crying
_ I ___ well recently. (not feel)|haven’t been feeling / have not been feeling
_ How long has it ___? (rain)|been raining
_ He ___ this car for ten years. It’s very old. (drive)|has been driving
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ I started learning French in May. → I ___ French since May.|have been learning
_ She began to cook two hours ago and she is still cooking. → She ___ for two hours.|has been cooking
_ It started raining at noon. It’s still raining. → It has been raining ___ noon.|since
~ We are waiting here since six o’clock. (xatoni tuzating)|We have been waiting here since six o’clock.
~ He has been drinking four cups of tea. (xatoni tuzating)|He has drunk four cups of tea.`,
'grammar-modal-verbs-must-have-to-should': `Bu fe’llar majburiyat va maslahatni bildiradi. Eng muhim farq inkorda: mustn’t “mumkin emas”, don’t have to esa “shart emas, xohlasangiz qiling” degani.
+ must: o‘zim zarur deb bilaman|I must call Mum today.|Bugun onamga qo‘ng‘iroq qilishim kerak.
+ have to: qoida yoki vaziyat talab qiladi|I have to wear a uniform at work.|Ishda forma kiyishim shart.
+ should: maslahat|You should see a doctor.|Shifokorga borganingiz ma’qul.
+ mustn’t: taqiq|You mustn’t park here.|Bu yerga mashina qo‘yish mumkin emas.
| |must|have to|should
|Darak|I must go|I have to go, she has to go|I should go
|Inkor|mustn’t (mumkin emas)|don’t have to (shart emas)|shouldn’t (yaxshi emas)
|O‘tgan zamon|–|had to|–
|Savol|–|Do I have to go?|Should I go?
x You must to stop.|You must stop.|must va should dan keyin to yo‘q.
x She have to work.|She has to work.|she bilan has to.
x I must work late yesterday.|I had to work late yesterday.|O‘tgan zamonda had to.
= A. To‘g‘ri javobni tanlang
? You ___ smoke in the hospital. It’s not allowed.|mustn’t|don’t have to|shouldn’t to
? Tomorrow is a holiday. We ___ go to school.|don’t have to|mustn’t|haven’t to
? You look ill. You ___ go home.|should|should to|ought
? My brother ___ get up at five for work.|has to|have to|must to
? ___ I have to bring my passport?|Do|Must|Should
= B. must, mustn’t, have to (kerakli shaklda), should yoki shouldn’t yozing
_ The tickets are free, so you ___ pay. (shart emas)|don’t have to / do not have to / needn’t / don’t need to
_ Yesterday we ___ walk home because there were no buses. (majbur bo‘ldik)|had to
_ You ___ eat so many sweets. It’s bad for your teeth. (maslahat)|shouldn’t / should not
_ She ___ wear glasses to read. (majbur)|has to / must
_ You ___ touch that wire! It’s dangerous. (taqiq)|mustn’t / must not
_ I think you ___ talk to your teacher. (maslahat)|should
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ It isn’t necessary for him to come. → He ___ come. (have)|doesn’t have to / does not have to
_ It was necessary for me to wait. → I ___ wait. (have)|had to
_ My advice is to take a taxi. → You ___ take a taxi.|should
~ He musts finish it today. (xatoni tuzating)|He must finish it today.
~ Did you must work last weekend? (xatoni tuzating)|Did you have to work last weekend?`,
'grammar-question-tags': `Question tag gap oxiridagi qisqa savol: “shunday emasmi?”, “to‘g‘rimi?”. O‘zbekchada bitta ibora hamma gapga mos keladi, inglizchada esa u gapning fe’liga qarab o‘zgaradi.
+ Gap bo‘lishli, tag inkor|You are tired, aren’t you?|Charchagansan, shunday emasmi?
+ Gap inkor, tag bo‘lishli|He doesn’t drive, does he?|U mashina haydamaydi, to‘g‘rimi?
+ Yordamchi fe’l yo‘q bo‘lsa do, does, did|She sings well, doesn’t she?|U yaxshi kuylaydi, a?
|Gapdagi fe’l|Tag
|is, are, was, were|isn’t he, aren’t they, wasn’t it
|can, will, should, have (+3-shakl)|can’t you, won’t she, shouldn’t we, haven’t they
|works / work / worked|doesn’t he / don’t you / didn’t she
|I am …|aren’t I?
|Let’s …|shall we?
|Open the door …|will you?
x She likes tea, isn’t she?|She likes tea, doesn’t she?|likes fe’liga does mos keladi.
x Your brother is here, isn’t your brother?|Your brother is here, isn’t he?|Tagda doim olmosh.
x You never eat meat, don’t you?|You never eat meat, do you?|never gapni inkor qiladi, tag bo‘lishli.
= A. To‘g‘ri tagni tanlang
? It’s a lovely day, ___?|isn’t it|is it|doesn’t it
? You can’t swim, ___?|can you|can’t you|do you
? They went home early, ___?|didn’t they|weren’t they|don’t they
? Let’s have a break, ___?|shall we|will we|don’t we
? Your parents live in Khiva, ___?|don’t they|aren’t they|doesn’t they
= B. Tagni yozing
_ She has finished her exams, ___?|hasn’t she
_ You will help me, ___?|won’t you
_ He wasn’t at school, ___?|was he
_ Laylo speaks Turkish, ___?|doesn’t she
_ I’m your best friend, ___?|aren’t I
_ There isn’t any milk, ___?|is there
= C. Tagni yozing yoki xatoni tuzating
_ Nobody called, ___?|did they
_ You’ve never been to Paris, ___?|have you
_ Close the window, ___?|will you / would you / can you / could you / won’t you
~ He plays tennis, isn’t he? (xatoni tuzating)|He plays tennis, doesn’t he?
~ Your sister can drive, can’t your sister? (xatoni tuzating)|Your sister can drive, can’t she?`,
'grammar-zero-and-first-conditional': `Ikkalasi ham haqiqiy, bo‘lishi mumkin bo‘lgan shart haqida. Zero doim shunday bo‘ladigan narsa, First esa kelajakdagi bitta aniq vaziyat.
+ Zero: doimiy haqiqat|If you heat ice, it melts.|Muzni isitsangiz, eriydi.
+ First: kelajakdagi natija|If it rains, we will stay at home.|Yomg‘ir yog‘sa, uyda qolamiz.
+ unless = if not|You’ll be late unless you hurry.|Shoshmasang, kechikasan.
+ Buyruq bilan|If you see Ali, tell him to call me.|Alini ko‘rsang, menga qo‘ng‘iroq qilsin.
| |If qismi|Natija
|Zero|if + Present Simple|Present Simple
|First|if + Present Simple|will / can / may + fe’l
|Vergul|if boshida bo‘lsa vergul bor|if o‘rtada bo‘lsa vergul yo‘q
x If it will rain, I’ll stay at home.|If it rains, I’ll stay at home.|if dan keyin will qo‘yilmaydi.
x Unless you don’t study, you’ll fail.|Unless you study, you’ll fail.|unless ning o‘zi inkor.
x When you will come, call me.|When you come, call me.|when, before, after, until dan keyin ham will yo‘q.
= A. To‘g‘ri javobni tanlang
? If you ___ now, you’ll catch the bus.|leave|will leave|left
? Plants die if they ___ water.|don’t get|won’t get|didn’t get
? I ___ you if I hear any news.|’ll call|call|called
? We can’t start ___ everybody is here.|unless|if|when
? If you ___ red and white, you get pink.|mix|will mix|mixed
= B. Qavsdagi fe’lni to‘g‘ri shaklda yozing
_ If she ___ the exam, her parents will be proud. (pass)|passes
_ I ___ very sad if you don’t come. (be)|will be
_ If you ___ too much, you feel sick. (eat)|eat
_ He won’t come unless you ___ him. (invite)|invite
_ If we don’t hurry, we ___ the beginning of the film. (miss)|will miss
_ What will you do if the shop ___ closed? (be)|is
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ If you don’t wear a coat, you’ll be cold. → You’ll be cold ___ you wear a coat.|unless
_ Study hard and you’ll pass. → If you ___ hard, you’ll pass.|study
_ Don’t touch it or you’ll burn your hand. → If you touch it, you ___ your hand.|will burn / 'll burn
~ If I will see her, I’ll tell her. (xatoni tuzating)|If I see her, I’ll tell her.
~ I’ll wait here until you will come back. (xatoni tuzating)|I’ll wait here until you come back.`,
'grammar-second-conditional': `Second Conditional hozirgi yoki kelajakdagi xayoliy vaziyat: aslida bunday emas yoki bo‘lishi qiyin. Fe’l o‘tgan zamonda turadi, lekin gap o‘tmish haqida emas.
+ Xayoliy vaziyat|If I had wings, I would fly.|Qanotim bo‘lsa, uchardim.
+ Bo‘lishi qiyin narsa|If I won a million, I’d buy an island.|Million yutsam, orol sotib olardim.
+ Maslahat|If I were you, I’d apologise.|O‘rningda bo‘lsam, uzr so‘rardim.
| |If qismi|Natija
|Tuzilishi|if + Past Simple|would + fe’l
|To be|if I / he / she were|would be
|Ehtimol|if + Past Simple|could / might + fe’l
|First bilan farqi|If I have time (bo‘lishi mumkin)|If I had time (vaqtim yo‘q)
x If I would have money, I would travel.|If I had money, I would travel.|if qismida would bo‘lmaydi.
x If I was you, I will go.|If I were you, I would go.|Maslahatda were va would.
x If he knew, he would told us.|If he knew, he would tell us.|would dan keyin fe’l asl holida.
= A. To‘g‘ri javobni tanlang
? If I ___ more time, I would learn Chinese.|had|have|would have
? She ___ happier if she changed her job.|would be|will be|was
? If I ___ you, I wouldn’t buy it.|were|am|would be
? What would you do if you ___ a wolf?|met|meet|would meet
? If we lived by the sea, we ___ every day.|could swim|can swim|swam
= B. Qavsdagi fe’lni to‘g‘ri shaklda yozing
_ If he ___ so far away, we would see him more often. (not live)|didn’t live / did not live
_ I ___ you if I knew the answer. (tell)|would tell
_ If you ___ a car, you wouldn’t need the bus. (have)|had
_ Where ___ if you could live anywhere? (you, live)|would you live
_ If they ___ harder, they’d win more games. (train)|trained
_ She ___ so tired if she went to bed earlier. (not be)|wouldn’t be / would not be
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ I don’t have a garden, so I can’t grow tomatoes. → If I ___ a garden, I could grow tomatoes.|had
_ He is shy, so he doesn’t talk to people. → If he ___ shy, he would talk to people.|weren’t / wasn’t / were not / was not
_ My advice is to sell the car. → If I were you, I ___ the car.|would sell
~ If I would be rich, I would help people. (xatoni tuzating)|If I were rich, I would help people. / If I was rich, I would help people.
~ I would come if you will invite me. (xatoni tuzating)|I would come if you invited me.`,
'grammar-passive-voice': `Majhul nisbatda ishni kim qilgani emas, narsaga nima bo‘lgani muhim: The window was broken – deraza singan, kim sindirgani noma’lum yoki muhim emas.
+ Bajaruvchi noma’lum|My bike was stolen.|Velosipedimni o‘g‘irlab ketishdi.
+ Bajaruvchi aniq, aytish shart emas|English is spoken here.|Bu yerda inglizcha gaplashiladi.
+ Bajaruvchi muhim bo‘lsa by|The song was written by my friend.|Bu qo‘shiqni do‘stim yozgan.
|Zamon|Faol|Majhul
|Present Simple|They clean it.|It is cleaned.
|Past Simple|They cleaned it.|It was cleaned.
|Present Continuous|They are cleaning it.|It is being cleaned.
|Present Perfect|They have cleaned it.|It has been cleaned.
|will, can, must|They will clean it.|It will be cleaned.
x The house built in 1990.|The house was built in 1990.|to be tushib qolgan.
x The letter was wrote by Tom.|The letter was written by Tom.|3-shakl kerak.
x The accident was happened at night.|The accident happened at night.|happen, die, arrive majhul bo‘lmaydi.
= A. To‘g‘ri javobni tanlang
? This cheese ___ in Holland.|is made|makes|is making
? The thief ___ last night.|was caught|caught|is caught
? The bridge ___ next year.|will be repaired|will repair|is repaired
? My car ___ at the moment, so I came by bus.|is being fixed|is fixing|has fixed
? The room hasn’t ___ yet.|been cleaned|cleaned|be cleaned
= B. Qavsdagi fe’lni majhul nisbatda yozing
_ These phones ___ in Korea. (make, hozirgi oddiy)|are made
_ America ___ in 1492. (discover)|was discovered
_ All the tickets ___. There are none left. (sell, Present Perfect)|have been sold
_ The results ___ tomorrow. (announce)|will be announced
_ Medicines must ___ in a cool place. (keep)|be kept
_ We ___ to the party, so we stayed at home. (not invite)|weren’t invited / were not invited
= C. Majhul shaklga o‘tkazing yoki xatoni tuzating
_ They grow cotton here. → Cotton ___ here.|is grown
_ A dog bit my brother. → My brother ___ by a dog.|was bitten
_ Someone has taken my pen. → My pen ___.|has been taken
~ This book was wrote in 1950. (xatoni tuzating)|This book was written in 1950.
~ The film was made from a young director. (xatoni tuzating)|The film was made by a young director.`,
'grammar-relative-clauses-who-which-that': `Bu gaplar otni aniqlashtiradi: qaysi odam? qaysi narsa? O‘zbekchada aniqlovchi oldin keladi (qo‘shnida yashaydigan odam), inglizchada esa keyin: the man who lives next door.
+ who, that: odam|The girl who sits next to me is from Nukus.|Yonimda o‘tiradigan qiz Nukusdan.
+ which, that: narsa|This is the bag which I bought.|Bu men sotib olgan sumka.
+ where: joy|That’s the park where we met.|Bu biz uchrashgan park.
+ whose: kimning|I know a boy whose father is a pilot.|Otasi uchuvchi bo‘lgan bolani taniyman.
|Vergulsiz|Vergul bilan
|Aynan qaysi biri ekanini aytadi|Qo‘shimcha ma’lumot, olib tashlasa bo‘ladi
|The man who called is my uncle.|My uncle, who is 50, called.
|that ishlatsa bo‘ladi|that ishlatilmaydi
|who / which tushishi mumkin: the film (that) I saw|Tushib qolmaydi
x The man which called you is here.|The man who called you is here.|Odamga which emas.
x The book that I read it was good.|The book that I read was good.|it ortiqcha.
x My dad, that is a chef, cooks well.|My dad, who is a chef, cooks well.|Verguldan keyin that yo‘q.
= A. To‘g‘ri so‘zni tanlang
? The woman ___ lives upstairs is a singer.|who|which|whose
? I like stories ___ have a happy ending.|which|who|where
? Is this the shop ___ you bought your shoes?|where|which|that
? He’s the student ___ phone was stolen.|whose|who|who’s
? Paris, ___ is the capital of France, is very beautiful.|which|that|where
= B. who, which, where yoki whose yozing
_ That’s the hotel ___ we stayed last summer.|where
_ I have a neighbour ___ dog never stops barking.|whose
_ My cousin, ___ lives in Canada, is visiting us.|who
_ The laptop ___ is on the desk is mine.|which / that
_ The people ___ work here are very friendly.|who / that
_ This cake, ___ my sister made, is delicious.|which
= C. Ikki gapni bitta qilib to‘ldiring yoki xatoni tuzating
_ I met a man. He speaks six languages. → I met a man ___ six languages.|who speaks / that speaks
_ This is the house. I was born there. → This is the house ___ born.|where I was
_ She has a friend. Her mother is a judge. → She has a friend ___ a judge.|whose mother is
~ The film which I saw it was boring. (xatoni tuzating)|The film which I saw was boring. / The film that I saw was boring. / The film I saw was boring.
~ I know the boy which won the race. (xatoni tuzating)|I know the boy who won the race. / I know the boy that won the race.`,
'grammar-gerund-or-infinitive': `Ikki fe’l yonma-yon kelsa, ikkinchisi yo -ing, yo to bilan bo‘ladi. Buni birinchi fe’l hal qiladi. Umumiy qoida kam, shuning uchun eng ko‘p uchraydiganlarini guruhlab yodlang.
+ enjoy, finish, avoid, mind + -ing|I enjoy cooking.|Ovqat pishirishni yoqtiraman.
+ Predlogdan keyin -ing|She is good at drawing.|U rasm chizishga usta.
+ want, decide, hope, promise + to|I decided to stay.|Qolishga qaror qildim.
+ Maqsad: to + fe’l|I went out to buy bread.|Non olgani chiqdim.
|Fe’l|-ing bilan|to bilan
|stop|stop smoking (chekishni tashlamoq)|stop to smoke (chekish uchun to‘xtamoq)
|remember|remember locking (qulflaganini eslamoq)|remember to lock (qulflashni unutmaslik)
|try|try calling (sinab ko‘rmoq)|try to call (harakat qilmoq)
|like, love, start|like swimming|like to swim (ma’no deyarli bir xil)
x I enjoy to read.|I enjoy reading.|enjoy dan keyin -ing.
x She is interested in learn Korean.|She is interested in learning Korean.|Predlogdan keyin -ing.
x I went to the shop for buy milk.|I went to the shop to buy milk.|Maqsad to bilan aytiladi.
= A. To‘g‘ri javobni tanlang
? Would you mind ___ the window?|closing|to close|close
? We hope ___ you soon.|to see|seeing|see
? He left without ___ goodbye.|saying|to say|say
? Remember ___ your medicine tonight.|to take|taking|take
? It stopped ___, so we went out.|raining|to rain|rain
= B. Qavsdagi fe’lni -ing yoki to bilan yozing
_ They agreed ___ us. (help)|to help
_ I can’t imagine ___ without music. (live)|living
_ My sister is afraid of ___. (fly)|flying
_ He promised ___ late again. (not be)|not to be
_ Have you finished ___ the newspaper? (read)|reading
_ She’s learning ___ a car. (drive)|to drive
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ I don’t smoke any more. → I’ve stopped ___.|smoking
_ I will definitely call, he said. → He promised ___.|to call
_ Swimming is something I love. → I’m very fond of ___.|swimming
~ I look forward to meet you. (xatoni tuzating)|I look forward to meeting you.
~ I want that you help me. (xatoni tuzating)|I want you to help me.`,
'grammar-be-used-to-and-get-used-to': `Uchta o‘xshash qolip bor va ularni ko‘pchilik adashtiradi. Used to + fe’l ilgarigi odat. Be used to ko‘nikib bo‘lgan holat. Get used to esa ko‘nikish jarayoni.
+ be used to: ko‘nikkanman|I’m used to getting up early.|Erta turishga o‘rganganman.
+ get used to: ko‘nikyapman|I’m getting used to my new job.|Yangi ishimga ko‘nikib boryapman.
+ used to + fe’l: ilgari|I used to get up early.|Ilgari erta turardim (hozir emas).
|Qolip|Keyin nima keladi|Misol
|be used to|ot yoki -ing|She is used to the noise.
|get used to|ot yoki -ing|He got used to living alone.
|used to|fe’lning o‘zi|They used to live here.
|Inkor|–|I’m not used to it. / I can’t get used to it.
x I’m used to drive at night.|I’m used to driving at night.|be used to dan keyin -ing.
x I used to living here now.|I’m used to living here now.|am, is, are tushib qolgan.
x I’m get used to it.|I’m getting used to it.|Jarayon: am getting.
= A. To‘g‘ri javobni tanlang
? Nurses are used to ___ at night.|working|work|worked
? I didn’t like the food at first, but I soon ___ it.|got used to|used to|was used
? He ___ play the violin when he was a boy.|used to|is used to|gets used to
? Don’t worry. You’ll ___ used to the cold.|get|be got|getting
? We aren’t used to ___ so much traffic.|having|have|had
= B. be used to, get used to yoki used to ni to‘g‘ri shaklda yozing
_ My uncle is a baker, so he ___ waking up at four. It’s normal for him.|is used to
_ It took me months to ___ driving on the left.|get used to
_ I ___ have a cat, but she died last year.|used to
_ They are from Siberia, so they ___ cold winters.|are used to
_ Slowly I am ___ my new glasses.|getting used to
_ I ___ eating so late. At home we have dinner at six. (inkor)|am not used to
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ Living alone is normal for me. → I ___ alone.|am used to living
_ Speaking in public is still strange for her. → She ___ in public.|isn’t used to speaking / is not used to speaking
_ He worked in a bank in the past. → He ___ in a bank.|used to work
_ At first the noise was difficult, but now it’s OK. → I have ___ the noise.|got used to / gotten used to
_ I can’t accept this weather as normal. → I can’t ___ this weather.|get used to
~ She is used to work with children. (xatoni tuzating)|She is used to working with children.
~ I am used to have a motorbike when I was twenty. (xatoni tuzating)|I used to have a motorbike when I was twenty.`,
'grammar-reported-speech': `Birovning gapini o‘z so‘zimiz bilan yetkazsak, zamon odatda bir qadam orqaga suriladi. Olmosh va vaqt so‘zlari ham o‘zgaradi, chunki endi boshqa odam boshqa vaqtda gapiryapti.
+ Darak gap|“I’m tired.” → He said (that) he was tired.|U charchaganini aytdi.
+ Umumiy savol: if|“Do you smoke?” → She asked if I smoked.|U chekish-chekmasligimni so‘radi.
+ So‘roq so‘zli savol|“Where is it?” → He asked where it was.|U qayerdaligini so‘radi.
+ Buyruq va iltimos|“Sit down.” → She told me to sit down.|U o‘tirishimni aytdi.
|To‘g‘ridan to‘g‘ri|O‘zlashtirma
|am / is / are|was / were
|do / does (Present Simple)|Past Simple
|did, have done|had done
|will, can, may|would, could, might
|today, tomorrow, yesterday|that day, the next day, the day before
|here, this, ago|there, that, before
x He said me he was ill.|He told me he was ill.|tell + kimga, say esa odamsiz.
x She asked where did I live.|She asked where I lived.|Savolda darak gap tartibi, did yo‘q.
x He told me to don’t go.|He told me not to go.|Inkor buyruq: not to.
= A. To‘g‘ri javobni tanlang
? He ___ me that he was busy.|told|said|asked
? She asked me ___ I could swim.|if|that|do
? Mum told us ___ make a noise.|not to|don’t|to not do
? They said they ___ the film the day before.|had seen|have seen|see
? I asked him where ___.|he worked|did he work|does he work
= B. O‘zlashtirma gapni to‘ldiring
_ “I live in Rome.” → She said she ___ in Rome.|lived
_ “We’ll help you.” → They said they ___ me.|would help
_ “I can’t find my bag.” → He said he ___ his bag.|couldn’t find / could not find
_ “Have you eaten?” → She asked if I ___.|had eaten
_ “Open your books.” → The teacher told us ___ our books.|to open
_ “I’m leaving tomorrow.” → He said he was leaving ___.|the next day / the following day
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ “What time is it?” → He asked me what time ___.|it was
_ “I didn’t break it.” → She said she ___ it.|hadn’t broken / had not broken
_ “Please don’t tell anyone.” → He asked me ___ anyone.|not to tell
_ “Why are you laughing?” → She asked why ___.|I was laughing / we were laughing
_ “You should rest,” said the doctor. → The doctor ___ me to rest. (advise)|advised
~ She said me that she was hungry. (xatoni tuzating)|She told me that she was hungry. / She said that she was hungry. / She said to me that she was hungry.
~ He asked me how old was I. (xatoni tuzating)|He asked me how old I was.`,
'grammar-past-perfect': `O‘tmishda ikki ish bo‘lsa, Past Perfect ulardan oldinroq bo‘lganini ko‘rsatadi. “O‘tmishning o‘tmishi” deb eslab qoling. Tuzilishi: had + 3-shakl, hamma shaxsda bir xil.
+ Oldinroq bo‘lgan ish|The train had left when we arrived.|Biz kelganimizda poyezd ketib bo‘lgan edi.
+ Sababini tushuntirish|I was hungry because I hadn’t eaten.|Och edim, chunki ovqat yemagan edim.
+ O‘sha paytgacha tajriba|She had never flown before.|U ilgari hech uchmagan edi.
+ Davom etgan ish: had been + -ing|He was tired because he had been running.|U yugurgani uchun charchagan edi.
|Darak|Inkor|Savol
|I had seen it.|I hadn’t seen it.|Had you seen it?
|by the time|already, just|before, after
|… gacha bo‘lib|allaqachon, hozirgina|oldin, keyin
x When I got home, they already ate.|When I got home, they had already eaten.|Ovqat avval yeyilgan.
x I had went there before.|I had gone there before.|had + 3-shakl.
x Yesterday I had met Ali.|Yesterday I met Ali.|Bitta ish bo‘lsa, Past Simple yetadi.
= A. To‘g‘ri javobni tanlang
? The film ___ by the time we got there.|had started|has started|starts
? I didn’t recognise him because he ___ so much.|had changed|has changed|changes
? She ___ the door and went out.|locked|had locked|has locked
? He failed because he ___ enough.|hadn’t studied|didn’t studied|hasn’t studied
? My clothes were wet because it ___ all morning.|had been raining|has been raining|is raining
= B. Past Simple yoki Past Perfect da yozing
_ I couldn’t get in because I ___ my keys at work. (leave)|had left
_ When we arrived, everybody ___ to bed. The house was dark. (go)|had gone
_ She ___ me after she had read the letter. (call)|called
_ They ___ such a big city before, so they were amazed. (never see)|had never seen
_ By the age of ten, he ___ three languages. (learn)|had learned / had learnt
_ The garden was dry because it ___ for weeks. (not rain)|hadn’t rained / had not rained / hadn’t been raining
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ First she finished work. Then she went home. → She went home after she ___ work.|had finished
_ We arrived too late to see the show. → The show ___ when we arrived. (already, finish)|had already finished
_ It was my first time on a ship. → I ___ on a ship before. (never, be)|had never been
_ He started waiting at two. I came at four. → When I came, he ___ for two hours. (wait)|had been waiting / had waited
_ I ate, and then I washed the dishes. → I didn’t wash the dishes until I ___.|had eaten / ate
~ She told me she has lost her ring. (xatoni tuzating)|She told me she had lost her ring.
~ After he had ate, he fell asleep. (xatoni tuzating)|After he had eaten, he fell asleep.`,
'grammar-third-and-mixed-conditionals': `Third Conditional bo‘lib o‘tgan, endi o‘zgartirib bo‘lmaydigan ish haqida: “agar … ganimda, … gan bo‘lardim”. Mixed Conditional esa o‘tmishdagi shartning hozirgi natijasini aytadi.
+ Third: afsus|If I had studied, I would have passed.|O‘qiganimda, imtihondan o‘tgan bo‘lardim.
+ Third: yengil tortish|If you hadn’t told me, I would have forgotten.|Aytmaganingda, unutgan bo‘lardim.
+ Mixed: hozirgi natija|If I had slept well, I wouldn’t be tired now.|Yaxshi uxlaganimda, hozir charchamagan bo‘lardim.
+ if siz: Had bilan|Had I known, I would have come.|Bilganimda, kelgan bo‘lardim.
| |If qismi|Natija
|Third|if + had + 3-shakl|would have + 3-shakl
|Mixed: o‘tmish → hozir|if + had + 3-shakl|would + fe’l (now)
|Mixed: doimiy → o‘tmish|if + Past Simple|would have + 3-shakl
|Ehtimol|if + had + 3-shakl|could / might have + 3-shakl
x If I would have known, I would have helped.|If I had known, I would have helped.|if qismida would have bo‘lmaydi.
x If she had left earlier, she would caught the bus.|If she had left earlier, she would have caught the bus.|have tushib qolgan.
x If I had taken the job, I would have been rich now.|If I had taken the job, I would be rich now.|now bor: natija hozirgi.
= A. To‘g‘ri javobni tanlang
? If we ___ a taxi, we wouldn’t have been late.|had taken|took|would have taken
? She would have called if she ___ your number.|had had|has had|would have
? If you had listened, you ___ what to do now.|would know|would have known|knew
? If I ___ afraid of flying, I would have gone with them.|weren’t|hadn’t|wouldn’t be
? ___ I seen the sign, I would have stopped.|Had|If|Have
= B. Qavsdagi fe’lni to‘g‘ri shaklda yozing
_ If it hadn’t rained, we ___ to the beach yesterday. (go)|would have gone / could have gone / might have gone
_ I ___ the mistake if you hadn’t shown me. (not notice)|wouldn’t have noticed / would not have noticed
_ If he ___ so fast, he wouldn’t have had an accident. (not drive)|hadn’t driven / had not driven / hadn’t been driving
_ If they had saved money, they ___ a house now. (have)|would have / could have / might have
_ We would have won if our best player ___ his leg. (not break)|hadn’t broken / had not broken
_ If I ___ French, I would have understood them. (speak, umuman bilmayman)|spoke
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ I didn’t have your address, so I didn’t write. → If I ___ your address, I would have written.|had had
_ He ate too much, so he feels sick now. → If he hadn’t eaten so much, he ___ sick now.|wouldn’t feel / would not feel / wouldn’t be feeling
_ She helped me, so I finished on time. → If she hadn’t helped me, I ___ on time.|wouldn’t have finished / would not have finished
_ If you had asked, I would have said yes. → ___ asked, I would have said yes.|Had you
_ We got lost because we didn’t have a map. → We ___ lost if we had had a map.|wouldn’t have got / would not have got / wouldn’t have gotten
~ If I would have seen her, I would have told her. (xatoni tuzating)|If I had seen her, I would have told her.
~ If you had called, I would came. (xatoni tuzating)|If you had called, I would have come.`,
'grammar-modals-of-deduction': `Bu modallar bilan dalilga qarab taxmin qilamiz. Qanchalik ishonchimiz komilligiga qarab tanlaymiz: must deyarli aniq, might ehtimol, can’t bo‘lishi mumkin emas.
+ must: ishonchim komil|The lights are on. They must be at home.|Chiroq yoniq. Ular uyda bo‘lsa kerak.
+ might, may, could: ehtimol|She might be asleep.|U uxlayotgan bo‘lishi mumkin.
+ can’t: mumkin emas|That can’t be Tom. He’s in Spain.|Bu Tom bo‘lishi mumkin emas. U Ispaniyada.
+ O‘tmish haqida taxmin|He must have forgotten.|U unutgan bo‘lsa kerak.
|Ishonch|Hozir|O‘tmish
|Deyarli aniq ha|must + fe’l|must have + 3-shakl
|Ehtimol|might / may / could + fe’l|might / may / could have + 3-shakl
|Deyarli aniq yo‘q|can’t + fe’l|can’t / couldn’t have + 3-shakl
|Hozir davom etyapti|must be + -ing|must have been + -ing
x He mustn’t be at home. (taxmin)|He can’t be at home.|Taxminda must ning inkori can’t.
x She must forgot.|She must have forgotten.|O‘tmishda have + 3-shakl.
x It can be Ali at the door. (taxmin)|It could be Ali at the door.|Bitta aniq taxminga can emas, could yoki might.
= A. To‘g‘ri javobni tanlang
? You’ve been travelling all day. You ___ be tired.|must|can’t|mustn’t
? He ___ be rich. He can’t even pay his rent.|can’t|must|mustn’t
? I’m not sure where Lola is. She ___ be in the library.|might|must|can’t
? The road is wet. It ___ last night.|must have rained|must rain|can’t have rained
? She didn’t answer. She ___ heard me.|can’t have|mustn’t have|can’t
= B. Modal va qavsdagi fe’l bilan yozing
_ Look at that huge house! They ___ a lot of money. (have, aniq)|must have
_ That ___ the right answer. It’s far too big. (be, mumkin emas)|can’t be / cannot be / couldn’t be
_ He’s late. He ___ the bus. (miss, aniq, o‘tmish)|must have missed
_ I can’t find my phone. I ___ it at the café. (leave, ehtimol, o‘tmish)|might have left / may have left / could have left
_ Shh! The baby ___. (sleep, ehtimol, hozir davom etyapti)|might be sleeping / may be sleeping / could be sleeping
_ They ___ the test already! It’s only been five minutes. (finish, mumkin emas)|can’t have finished / cannot have finished / couldn’t have finished
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ I’m sure he is a doctor. → He ___ a doctor.|must be
_ I’m sure she isn’t thirty. → She ___ thirty.|can’t be / cannot be / couldn’t be
_ Perhaps they got lost. → They ___ lost.|might have got / may have got / could have got / might have gotten / may have gotten / could have gotten
_ I’m certain you left it at school. → You ___ it at school.|must have left
_ It’s impossible that he stole it. → He ___ it.|can’t have stolen / cannot have stolen / couldn’t have stolen
~ She must went home early. (xatoni tuzating)|She must have gone home early.
~ He mustn’t be hungry. He’s just had lunch. (taxmin, xatoni tuzating)|He can’t be hungry. He’s just had lunch. / He can’t be hungry.`,
'grammar-future-continuous-and-future-perfect': `Ikkalasi kelajakdagi bir nuqtadan qaraydi. Future Continuous o‘sha paytda ish davom etayotganini, Future Perfect esa o‘sha paytgacha tugab bo‘lishini aytadi.
+ will be + -ing: davom etadi|At ten tomorrow I’ll be flying to Dubai.|Ertaga soat o‘nda Dubayga uchayotgan bo‘laman.
+ Muloyim savol|Will you be using the car tonight?|Bugun kechqurun mashina sizga kerakmi?
+ will have + 3-shakl: tugaydi|I’ll have finished by six.|Oltigacha tugatib bo‘laman.
+ Muddat to‘lishi|In May we’ll have been married for ten years.|Mayda turmush qurganimizga o‘n yil bo‘ladi.
| |Future Continuous|Future Perfect
|Darak|I will be working|I will have worked
|Inkor|I won’t be working|I won’t have worked
|Savol|Will you be working?|Will you have finished?
|Vaqt belgisi|at 5 tomorrow, this time next week|by Friday, by then, by the time
x I will have finish by noon.|I will have finished by noon.|have dan keyin 3-shakl.
x This time tomorrow I will lie on the beach.|This time tomorrow I will be lying on the beach.|O‘sha payt davom etadi.
x By the time you will arrive, I’ll have cooked.|By the time you arrive, I’ll have cooked.|by the time dan keyin will yo‘q.
= A. To‘g‘ri javobni tanlang
? Don’t phone at nine. I ___ the match.|’ll be watching|’ll have watched|watch
? By the end of the year, she ___ fifty books.|will have read|will be reading|reads
? This time next week we ___ in the mountains.|’ll be walking|’ll have walked|walk
? The shop ___ by the time we get there.|will have closed|will be closing|closes
? ___ you be coming to the party?|Will|Are|Do
= B. Future Continuous yoki Future Perfect da yozing
_ At midnight I ___, so please be quiet. (sleep)|will be sleeping
_ They ___ the bridge by next June. (build)|will have built
_ I ___ at my desk all day tomorrow. (sit)|will be sitting
_ Come at eight. We ___ dinner by then. (finish)|will have finished
_ In ten years’ time, people ___ electric cars everywhere. (drive)|will be driving
_ She ___ the report by Friday. She needs more time. (not write)|won’t have written / will not have written
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ My exam starts at 9 and ends at 11. → At 10 I ___ my exam. (take)|will be taking
_ They will arrive before noon. → By noon they ___. (arrive)|will have arrived
_ The film ends at 10.30. → By 11 the film ___. (end)|will have ended
_ We leave on Monday and drive for three days. → On Tuesday we ___. (drive)|will be driving
_ I moved here in 2016. In 2026 I ___ here for ten years. (live)|will have lived / will have been living
~ By tomorrow I will be finished the book. (xatoni tuzating)|By tomorrow I will have finished the book.
~ At six I will have working. (xatoni tuzating)|At six I will be working.`,
'grammar-i-wish-and-if-only': `I wish va If only bilan “koshki” deymiz. Asosiy qoida: haqiqat hozir bo‘lsa, fe’l bir zamon orqaga ketadi; haqiqat o‘tmishda bo‘lsa, had + 3-shakl.
+ Hozirgi holatdan afsus|I wish I had a brother.|Koshki akam bo‘lsa (yo‘q).
+ O‘tmishdan afsus|I wish I hadn’t said that.|Koshki buni aytmagan bo‘lsam.
+ Birovdan norozilik: would|I wish you would stop shouting.|Baqirishni bas qilsang edi.
+ Kuchliroq his: If only|If only I knew!|Qaniydi bilsam!
|Haqiqat|Istak
|I don’t know.|I wish I knew.
|I am short.|I wish I were / was taller.
|I can’t swim.|I wish I could swim.
|I went there.|I wish I hadn’t gone there.
|He makes noise.|I wish he wouldn’t make noise.
x I wish I have more time.|I wish I had more time.|Hozirgi istak: Past Simple.
x I wish I would be taller.|I wish I were taller.|O‘zimiz haqimizda would ishlatilmaydi.
x I wish I studied harder last year.|I wish I had studied harder last year.|O‘tmish: had studied.
= A. To‘g‘ri javobni tanlang
? I wish I ___ play the piano.|could|can|will
? She wishes she ___ that dress. It was too expensive.|hadn’t bought|didn’t buy|doesn’t buy
? I wish it ___ raining. We’ve waited for an hour.|would stop|will stop|stops
? If only I ___ more money!|had|have|would have
? He wishes he ___ to the party last night.|had gone|went|would go
= B. Qavsdagi fe’lni to‘g‘ri shaklda yozing
_ I wish I ___ the answer, but I don’t. (know)|knew
_ I wish you ___ your clothes on the floor every day! It’s annoying. (not leave)|wouldn’t leave / would not leave / didn’t leave
_ I feel sick. I wish I ___ so much cake. (not eat)|hadn’t eaten / had not eaten
_ We wish we ___ in a bigger flat. This one is tiny. (live)|lived / were living
_ If only they ___ us about the meeting! We missed it. (tell)|had told
_ I wish I ___ to work today, but I do. (not have)|didn’t have / did not have
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ I’m sorry I can’t come. → I wish I ___.|could come / could
_ It’s a pity you didn’t see it. → I wish you ___ it.|had seen
_ I regret selling my car. → I wish I ___ my car.|hadn’t sold / had not sold
_ My room is so small. → I wish my room ___ so small.|weren’t / wasn’t / were not / was not
_ Why won’t he listen to me? → I wish he ___ to me.|would listen / listened
~ I wish I can fly. (xatoni tuzating)|I wish I could fly.
~ If only I didn’t lose my phone yesterday. (xatoni tuzating)|If only I hadn’t lost my phone yesterday. / If only I had not lost my phone yesterday.`,
'grammar-causative-have-something-done': `Ishni o‘zimiz emas, boshqa odam (ko‘pincha usta) qilsa, have + narsa + 3-shakl deymiz. I cut my hair – sochimni o‘zim oldim. I had my hair cut – sartaroshda oldirdim.
+ Xizmatdan foydalanish|I’m having my car repaired.|Mashinamni tuzattiryapman.
+ Og‘zaki nutqda get|She got her nails done.|U tirnoqlarini qildirdi.
+ Kimga qildirganini aytish: have + odam + fe’l|I had the plumber fix the tap.|Santexnikka jo‘mrakni tuzattirdim.
+ Boshga tushgan noxush voqea|He had his wallet stolen.|Uning hamyonini o‘g‘irlashdi.
|Zamon|Misol
|Present Simple|I have my teeth checked every year.
|Present Continuous|We are having the roof repaired.
|Past Simple|She had her eyes tested.
|Present Perfect|They have had the house painted.
|will, must|You must have this translated.
x I had cut my hair at the salon.|I had my hair cut at the salon.|Narsa 3-shakldan oldin turadi.
x I had the car repair.|I had the car repaired.|3-shakl kerak.
x I got my brother help me.|I got my brother to help me.|get + odam + to + fe’l.
= A. To‘g‘ri javobni tanlang
? I need to have my passport ___.|renewed|renew|renewing
? We ___ our kitchen painted last month.|had|did|were
? She got her son ___ the dishes.|to wash|wash|washed
? Where do you have your hair ___?|cut|cutted|to cut
? The teacher had us ___ the text twice.|read|to read|reading
= B. have va qavsdagi fe’lni to‘g‘ri shaklda yozing
_ I can’t drive to work today. I ___ my car serviced. (hozir davom etyapti)|am having / am getting
_ We should have the carpets ___. They’re very dirty. (clean)|cleaned
_ She ___ a dress made for her wedding last spring.|had / got
_ They want to have a swimming pool ___ in the garden. (build)|built
_ I ___ my eyes tested every year. (odat)|have / get
_ He had his phone ___ on the bus yesterday. (steal)|stolen
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ A photographer took our picture. → We ___ taken. (picture)|had our picture / got our picture
_ Somebody cleans her office every day. → She ___ cleaned every day.|has her office / gets her office
_ A mechanic is checking my brakes. → I am having ___.|my brakes checked
_ The dentist took out his tooth. → He had his tooth ___.|taken out
_ I asked my dad to drive me there and he did. → I got ___ me there.|my dad to drive
~ She had painted her house by a professional. (xatoni tuzating)|She had her house painted by a professional.
~ I must have fix my watch. (xatoni tuzating)|I must have my watch fixed.`,
'grammar-inversion': `Inkor yoki cheklovchi ibora gap boshiga chiqsa, yordamchi fe’l egadan oldin turadi, xuddi savoldagidek. Bu gapga urg‘u beradi va ko‘proq yozma yoki rasmiy nutqda uchraydi.
+ Never, rarely, seldom|Never have I seen such a view.|Bunday manzarani hech ko‘rmaganman.
+ Not only … but also|Not only did he lie, but he also stole.|U nafaqat yolg‘on gapirdi, balki o‘g‘irladi ham.
+ No sooner … than, hardly … when|Hardly had I sat down when the phone rang.|O‘tirgan ham edimki, telefon jiringladi.
+ Shart gapda if o‘rniga|Should you need help, call me.|Yordam kerak bo‘lsa, qo‘ng‘iroq qiling.
|Oddiy tartib|Inversiya
|I have never felt so tired.|Never have I felt so tired.
|She rarely complains.|Rarely does she complain.
|I understood only later.|Only later did I understand.
|You must not open it under any circumstances.|Under no circumstances must you open it.
|If I had known …|Had I known …
x Never I have seen this.|Never have I seen this.|Yordamchi fe’l egadan oldin.
x Not only he sings, but he also dances.|Not only does he sing, but he also dances.|do, does, did qo‘shiladi.
x Only when did I arrive I saw it.|Only when I arrived did I see it.|Inversiya bosh gapda bo‘ladi.
= A. To‘g‘ri javobni tanlang
? Rarely ___ such a talented student.|have I met|I have met|I met
? No sooner had we left ___ it started to snow.|than|when|that
? Not until I got home ___ my bag was missing.|did I notice|I noticed|I did notice
? ___ you change your mind, let us know.|Should|Would|If should
? Under no circumstances ___ leave the building.|should you|you should|you shouldn’t
= B. Qavsdagi so‘zlarni to‘g‘ri tartib va shaklda yozing
_ Seldom ___ out in the evening. (she, go, hozirgi oddiy)|does she go
_ Never before ___ so nervous. (I, be, had bilan)|had I been
_ Not only ___ late, but he also forgot the tickets. (he, arrive)|did he arrive
_ Only then ___ how serious it was. (we, realise)|did we realise / did we realize
_ Hardly ___ the door when the dog ran out. (I, open)|had I opened
_ Little ___ that everyone was waiting for him. (he, know, o‘tgan)|did he know
_ On no account ___ this button. (you, must, press)|must you press
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ I have never read a better book. → Never ___ a better book.|have I read
_ As soon as he sat down, the lights went out. → No sooner ___ than the lights went out.|had he sat down
_ If I had seen you, I would have stopped. → ___ you, I would have stopped.|Had I seen
_ They didn’t apologise at any time. → At no time ___.|did they apologise / did they apologize
_ She speaks Arabic and she also writes poems in it. → Not only ___ Arabic, but she also writes poems in it.|does she speak
_ You can enter only with a ticket. → Only with a ticket ___.|can you enter
~ Rarely he makes mistakes. (xatoni tuzating)|Rarely does he make mistakes.
~ Not until the end I understood the plot. (xatoni tuzating)|Not until the end did I understand the plot.`,
'grammar-cleft-sentences': `Cleft sentence gapni ikkiga bo‘lib, bitta bo‘lagini ta’kidlaydi. O‘zbekchada buni “aynan” yoki urg‘u bilan qilamiz: Aynan Ali qo‘ng‘iroq qildi – It was Ali who called.
+ It is / was … who, that|It was my sister who found it.|Uni aynan singlim topdi.
+ What … is / was|What I need is a holiday.|Menga kerak narsa – ta’til.
+ All … is|All I want is some peace.|Yagona xohlaganim – tinchlik.
+ The reason why …|The reason why I left was the noise.|Ketganimning sababi shovqin edi.
|Oddiy gap|Ta’kidlangan gap
|Tom broke the vase.|It was Tom who broke the vase.
|I met her in May.|It was in May that I met her.
|I love the silence here.|What I love here is the silence.
|He complained.|What he did was (to) complain.
|I came to help.|The reason (why) I came was to help.
x It was in 2010 when we met.|It was in 2010 that we met.|Vaqt va joy ta’kidlansa ham that.
x What I need it is a rest.|What I need is a rest.|it ortiqcha.
x It were my parents who helped.|It was my parents who helped.|It dan keyin doim is yoki was.
= A. To‘g‘ri javobni tanlang
? It was the noise ___ woke me up.|that|what|who it
? ___ surprised me was his honesty.|What|That|Which
? It ___ my cousins who organised the party.|was|were|been
? All you have to do ___ press this button.|is|are|does
? It was only yesterday ___ I heard the news.|that|which|what
= B. Bitta yoki ikki so‘z yozing
_ ___ was in Bukhara that they got married.|It
_ ___ I don’t understand is why he left.|What
_ The person ___ helped me most was my aunt.|who / that
_ The ___ why she resigned was her health.|reason
_ What he did ___ sell the house and move abroad.|was
_ ___ I know is that he lives in Berlin. (faqat shuni bilaman)|All
_ It ___ until midnight that they came home. (inkor)|wasn’t / was not
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ Dilshod wrote the song. (Dilshodni ta’kidlang) → It ___ the song.|was Dilshod who wrote / was Dilshod that wrote
_ I miss the food most. → What I ___ the food.|miss most is
_ We only need ten minutes. → All we ___ ten minutes.|need is
_ She was angry because of his tone. → It ___ that made her angry.|was his tone
_ They met at university. → It was ___ they met.|at university that
_ I came here to say sorry. → The reason why I came here ___ say sorry.|was to / is to
~ It was Tom which called. (xatoni tuzating)|It was Tom who called. / It was Tom that called.
~ What I want it is a cup of tea. (xatoni tuzating)|What I want is a cup of tea.`,
'grammar-participle-clauses': `Ikki gapning egasi bir xil bo‘lsa, birini qisqartirib, fe’lning -ing yoki 3-shakli bilan aytish mumkin. O‘zbekchadagi “-ib”, “-gach”, “-gan” shakllariga o‘xshaydi: Feeling tired, she went to bed – charchab, uxlagani yotdi.
+ -ing: bir vaqtda yoki sabab|Feeling ill, he stayed at home.|O‘zini yomon his qilib, uyda qoldi.
+ 3-shakl: majhul ma’no|Built in 1900, the house is still strong.|1900-yilda qurilgan uy hali mustahkam.
+ having + 3-shakl: oldin bo‘lgan|Having locked the door, she left.|Eshikni qulflagach, ketdi.
+ Otni aniqlash|The man sitting there is my boss.|U yerda o‘tirgan odam boshlig‘im.
|To‘liq gap|Qisqargan shakl
|Because I didn’t know …|Not knowing …
|When she saw me, …|Seeing me, …
|After he had eaten, …|Having eaten, …
|The car which was stolen …|The car stolen …
|If it is used carefully, …|Used carefully, …
x Walking home, the rain started.|Walking home, I got caught in the rain.|Yomg‘ir uyga yurmaydi, ega bir xil bo‘lsin.
x Having not eaten, I was hungry.|Not having eaten, I was hungry.|not oldinga chiqadi.
x Writing in 1850, the book is a classic.|Written in 1850, the book is a classic.|Kitob yozilgan, majhul ma’no.
= A. To‘g‘ri javobni tanlang
? ___ by the news, she sat down.|Shocked|Shocking|Having shocked
? ___ the instructions, he couldn’t open the box.|Not understanding|Not understood|Understanding not
? The people ___ outside are waiting for tickets.|standing|stood|having stood
? ___ all his money, he had to walk home.|Having spent|Spent|Having been spend
? The bridge ___ in 1890 is being repaired.|built|building|having built
= B. Qavsdagi fe’lni -ing, 3-shakl yoki having + 3-shaklda yozing
_ ___ from the plane, the city looks tiny. (see)|Seen
_ ___ her homework, she went out to play. (finish, avval tugatgan)|Having finished / Finishing
_ ___ what to say, I just smiled. (not know)|Not knowing
_ The letters ___ in this box belong to my grandfather. (keep)|kept
_ He fell asleep ___ TV. (watch)|watching
_ ___ in French, the menu was difficult for us. (write)|Written
_ ___ in Japan for years, she speaks the language well. (live, avval yashagan)|Having lived
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ Because he was tired, he went home. → ___ tired, he went home.|Being / Feeling
_ After we had seen the film, we discussed it. → ___ the film, we discussed it.|Having seen
_ The boy who is wearing a red cap is my son. → The boy ___ a red cap is my son.|wearing
_ The food which was left on the table went bad. → The food ___ on the table went bad.|left
_ As I didn’t have an umbrella, I got wet. → ___ an umbrella, I got wet.|Not having
_ If it is looked after well, this plant lives for years. → ___ well, this plant lives for years.|Looked after
~ Having not slept, he was angry. (xatoni tuzating)|Not having slept, he was angry.
~ Painting by a child, the picture won a prize. (xatoni tuzating)|Painted by a child, the picture won a prize.`,
'grammar-contrast-although-despite-whereas': `Bu so‘zlarning ma’nosi o‘xshash: “… bo‘lsa ham, … ga qaramay”. Farqi grammatikada: qaysi biridan keyin to‘liq gap, qaysi biridan keyin ot keladi.
+ although + gap|Although it was late, we stayed.|Kech bo‘lsa ham, qoldik.
+ despite + ot yoki -ing|Despite the rain, we went out.|Yomg‘irga qaramay, tashqariga chiqdik.
+ however: yangi gap|It’s old. However, it works.|U eski. Shunga qaramay, ishlaydi.
+ whereas: solishtirish|She is tall, whereas her brother is short.|U baland bo‘yli, ukasi esa past.
|So‘z|Keyin nima keladi|Misol
|although, even though|ega + fe’l|although he was ill
|despite, in spite of|ot, -ing|despite being ill
|despite the fact that|ega + fe’l|despite the fact that he was ill
|however, nevertheless|vergul + yangi gap|However, he came.
|whereas, while|ega + fe’l|whereas I prefer tea
x Despite of the cold, we swam.|Despite the cold, we swam.|of faqat in spite of da.
x Despite he was tired, he worked.|Although he was tired, he worked.|despite dan keyin to‘liq gap kelmaydi.
x Although it was cold, but we swam.|Although it was cold, we swam.|although bilan but birga kelmaydi.
= A. To‘g‘ri javobni tanlang
? ___ she was nervous, she sang beautifully.|Although|Despite|However
? We enjoyed the trip ___ the bad weather.|in spite of|although|even though
? I love spicy food, ___ my wife hates it.|whereas|despite|however
? The hotel was cheap. ___, it was very clean.|However|Although|Whereas
? ___ having a map, they got lost.|Despite|Although|Even though
= B. Bitta so‘z yozing
_ ___ though he practises every day, he isn’t improving.|Even
_ In ___ of the noise, the baby slept.|spite
_ ___ the fact that it was expensive, she bought it.|Despite
_ He went to work despite ___ ill. (be)|being / feeling
_ Cities are noisy, ___ villages are usually quiet.|whereas / while
_ The film had great reviews. ___, I found it boring.|However / Nevertheless / Nonetheless / Still
_ ___ I like him, I don’t trust him.|Although / Though / While / Whilst
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ Although it was raining, they played. → Despite ___, they played.|the rain / the fact that it was raining / it raining
_ Despite his age, he runs marathons. → Even though he ___, he runs marathons.|is old / is elderly
_ Although she had little money, she was happy. → In spite of ___ little money, she was happy.|having / having had / her having
_ He is rich, but he lives simply. → ___ being rich, he lives simply.|Despite
_ Although I was tired, I couldn’t sleep. → I was tired. ___, I couldn’t sleep.|However / Nevertheless / Nonetheless / Still
_ They won even though they had only ten players. → They won in spite of the ___ they had only ten players.|fact that / fact
~ Despite of being late, he didn’t hurry. (xatoni tuzating)|Despite being late, he didn’t hurry. / In spite of being late, he didn’t hurry.
~ Although he studied hard, but he failed. (xatoni tuzating)|Although he studied hard, he failed. / He studied hard, but he failed.`,
'grammar-needn-t-have-and-didn-t-need-to': `Ikkalasi ham “shart emas edi” degani. Farqi: ish qilinganmi? Needn’t have done – qilingan, lekin bekorga. Didn’t need to do – shart emas edi, odatda qilinmagan ham.
+ needn’t have + 3-shakl: bekorga qilindi|You needn’t have cooked. We’ve eaten.|Bekorga ovqat pishiribsan. Biz yeb bo‘lganmiz.
+ didn’t need to + fe’l: shart bo‘lmagan|I didn’t need to cook, so I rested.|Ovqat pishirish shart emas edi, dam oldim.
+ needn’t + fe’l: hozir shart emas|You needn’t wait.|Kutishingiz shart emas.
|Vaqt|Shakl|Ish bo‘ldimi?
|Hozir|needn’t + fe’l / don’t need to + fe’l|–
|O‘tmish|needn’t have + 3-shakl|Ha, bekorga
|O‘tmish|didn’t need to + fe’l|Odatda yo‘q
|O‘tmish|didn’t have to + fe’l|Odatda yo‘q
x You needn’t to come.|You needn’t come.|needn’t dan keyin to yo‘q.
x I needn’t have go.|I needn’t have gone.|have dan keyin 3-shakl.
x I needn’t have got up early, so I slept till ten.|I didn’t need to get up early, so I slept till ten.|Ish qilinmagan, shuning uchun didn’t need to.
= A. To‘g‘ri javobni tanlang
? You ___ all this food. Only three people came.|needn’t have made|didn’t need to making|needn’t make
? It was Sunday, so I ___ up early. I stayed in bed.|didn’t need to get|needn’t have got|needn’t get
? You ___ shout. I can hear you.|needn’t|needn’t to|didn’t need
? We ___ a taxi. Dad was there to meet us, so we went with him.|didn’t need to take|needn’t have taken|needn’t take
? She ___ worried. Everything was fine in the end.|needn’t have|didn’t need|needn’t
= B. needn’t have, didn’t need to yoki needn’t bilan yozing
_ I ___ my umbrella. It was sunny all day, and I carried it for nothing. (take)|needn’t have taken / need not have taken
_ The museum was free, so we ___. (pay)|didn’t need to pay / did not need to pay / didn’t have to pay
_ You ___ me a present, but thank you, it’s lovely! (buy)|needn’t have bought / need not have bought
_ There’s plenty of time. We ___. (hurry, hozir)|needn’t hurry / don’t need to hurry / need not hurry / don’t have to hurry
_ He had the key, so he ___ the bell. He just walked in. (ring)|didn’t need to ring / did not need to ring / didn’t have to ring
_ I ___ for the exam so hard. It was very easy! (study)|needn’t have studied / need not have studied
_ She was well again, so she ___ to the doctor. She stayed at home. (go)|didn’t need to go / did not need to go / didn’t have to go
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ You washed the car, but it wasn’t necessary. → You ___ the car.|needn’t have washed / need not have washed
_ It wasn’t necessary for us to book, so we didn’t. → We ___ book.|didn’t need to / did not need to / didn’t have to
_ It isn’t necessary for you to sign it. → You ___ sign it.|needn’t / don’t need to / need not / don’t have to
_ I bought milk, but there was already some in the fridge. → I ___ milk.|needn’t have bought / need not have bought
_ They waited for me for nothing. → They ___ for me.|needn’t have waited / need not have waited
_ School was closed, so there was no need for her to wear a uniform. → She ___ wear a uniform.|didn’t need to / did not need to / didn’t have to
~ You needn’t have came so early. (xatoni tuzating)|You needn’t have come so early.
~ You needn’t to help me. (xatoni tuzating)|You needn’t help me. / You don’t need to help me.`,
'grammar-future-in-the-past': `Hikoya o‘tmishda, lekin o‘sha paytda ish hali oldinda edi: “ketmoqchi edim”, “keyin mashhur bo‘ladi”. Buning uchun kelasi zamon shakllarini bir qadam orqaga suramiz: will o‘rniga would, am going to o‘rniga was going to.
+ was going to: niyat, ko‘pincha amalga oshmagan|I was going to call you, but I forgot.|Qo‘ng‘iroq qilmoqchi edim, unutibman.
+ would: o‘tmishdan qaralgan kelajak|She said she would help.|U yordam berishini aytdi.
+ was about to: endigina|We were about to eat when he came.|Endi ovqatlanmoqchi edik, u keldi.
+ was to: taqdir yoki rasmiy reja|He was to become president.|U keyinchalik prezident bo‘ladi (bo‘lgan).
|Hozirdan qarasak|O‘tmishdan qarasak
|I will|I would
|I am going to|I was going to
|I am leaving (reja)|I was leaving
|I am about to|I was about to
|I will have finished|I would have finished
x I knew he will come.|I knew he would come.|O‘tmishdan qaraganda would.
x I was going call you.|I was going to call you.|to tushib qolmasin.
x I was about leaving.|I was about to leave.|about to + fe’l.
= A. To‘g‘ri javobni tanlang
? I ___ to text you, but my phone died.|was going|am going|would
? They promised they ___ us a postcard.|would send|will send|send
? We were just ___ to start when the lights went out.|about|going|nearly
? She packed because she ___ the next morning.|was leaving|is leaving|leaves
? The young actor was ___ become a star ten years later.|to|about|going
= B. Qavsdagi fe’lni to‘g‘ri shaklda yozing
_ I thought the exam ___ easy, but it was awful. (be, will)|would be
_ He ___ a new car, but he spent the money on a trip. (buy, going to)|was going to buy
_ I was about ___ the door when it opened. (knock on)|to knock on
_ She told me she ___ back later. (call, will)|would call
_ We ___ in May, but the wedding was moved to June. (get married, going to)|were going to get married
_ They bought food because friends ___ that evening. (come, kelishilgan reja, -ing)|were coming
_ In 1905 he met the woman he ___ later marry. (will)|would
= C. Ma’nosini saqlab, gapni to‘ldiring yoki tuzating
_ My plan was to study law, but I changed my mind. → I ___ law, but I changed my mind. (going)|was going to study
_ I was on the point of leaving when she arrived. → I was ___ when she arrived. (about)|about to leave
_ “It will rain,” he thought. → He thought it ___.|would rain
_ Later she became a famous writer. → She ___ become a famous writer. (was)|was to
_ “We are flying at six.” → They said they ___ at six.|were flying
_ He intended to tell you, but he didn’t have time. → He ___ you, but he didn’t have time. (going)|was going to tell
~ I was about to going out when it started to rain. (xatoni tuzating)|I was about to go out when it started to rain.
~ We knew it will be difficult. (xatoni tuzating)|We knew it would be difficult.`,
'grammar-ellipsis-and-substitution': `Tabiiy ingliz tilida hamma so‘z takrorlanmaydi. Tushunarli bo‘lgan qism tushirib qoldiriladi (ellipsis) yoki so, one, do kabi qisqa so‘z bilan almashtiriladi (substitution).
+ so, not: butun gap o‘rniga|Is it open? – I think so.|Ochiqmi? – Shunday bo‘lsa kerak.
+ one, ones: ot o‘rniga|I like the blue one.|Menga ko‘ki yoqadi.
+ do, does, did: fe’l o‘rniga|She sings better than I do.|U mendan yaxshi kuylaydi.
+ to: fe’lni qaytarmaslik|Come with us. – I’d love to.|Biz bilan yur. – Jon deb.
|Vaziyat|Shakl|Misol
|Men ham (bo‘lishli)|So + yordamchi + ega|I’m tired. – So am I.
|Men ham (inkor)|Neither / Nor + yordamchi + ega|I don’t smoke. – Neither do I.
|Umid qilamanki yo‘q|I hope not|Will it rain? – I hope not.
|Menimcha yo‘q|I don’t think so|Is he here? – I don’t think so.
|Afsuski ha / yo‘q|I’m afraid so / not|Is it broken? – I’m afraid so.
x I like tea. – So I do. (men ham)|I like tea. – So do I.|Yordamchi fe’l egadan oldin.
x I don’t hope so.|I hope not.|hope va be afraid bilan inkor: not.
x I want to come, but I can’t to.|I want to come, but I can’t.|Modal fe’ldan keyin to yo‘q.
= A. To‘g‘ri javobni tanlang
? Is Anna coming? – I hope ___.|so|it|to
? I’ve never been abroad. – ___ have I.|Neither|So|Either
? These apples are bad. Take the other ___.|ones|one|them
? Will we be late? – I’m afraid ___.|so|yes|it
? You don’t have to come if you don’t want ___.|to|it|so
= B. Bitta yoki ikki so‘z yozing
_ I love this song. – So ___ I.|do
_ Is the bank open on Sunday? – I don’t think ___.|so
_ My old phone was better than this ___.|one
_ He runs faster than his brother ___. (hozirgi zamon)|does
_ We went to the concert, and so ___ our neighbours.|did
_ I can’t drive. – ___ can my wife.|Neither / Nor
_ Did they win? – I’m afraid ___. They lost 3–0.|not
= C. Takrorni yo‘qotib, gapni to‘ldiring yoki tuzating
_ I’m from Khiva. My friend is from Khiva too. → I’m from Khiva, and so ___.|is my friend / is he / is she
_ She hasn’t eaten, and he hasn’t eaten. → She hasn’t eaten, and neither ___.|has he
_ Which shoes do you want, the black shoes or the brown shoes? → …the black shoes or the brown ___?|ones
_ I asked him to help, but he didn’t want to help. → I asked him to help, but he didn’t ___.|want to
_ You should call her. If you don’t call her, she’ll be angry. → You should call her. If you ___, she’ll be angry.|don’t / do not
_ Will it be cold? I hope it won’t be cold. → Will it be cold? I hope ___.|not
~ I was late. – So I was. (men ham, faqat javobni to‘g‘rilab yozing)|So was I.
~ Is it true? – I don’t hope so. (faqat javobni to‘g‘rilab yozing)|I hope not.`,
'grammar-hedging': `Hedging fikrni ehtiyotkorlik bilan aytish: “hamma shunday” emas, “odatda shunday bo‘lishi mumkin”. Insho, hisobot va muloyim suhbatda juda kerak, chunki qat’iy gapni bitta misol bilan rad etish oson.
+ may, might, could|This may cause problems.|Bu muammo tug‘dirishi mumkin.
+ tend to: moyillik|People tend to eat more in winter.|Odamlar qishda ko‘proq yeyishga moyil.
+ seem, appear: ko‘rinishicha|The results appear to be correct.|Natijalar to‘g‘riga o‘xshaydi.
+ Umumlashtirish|In general, prices are higher here.|Umuman olganda, bu yerda narxlar balandroq.
|Qat’iy|Ehtiyotkor
|Phones damage sleep.|Phones may damage sleep.
|Children love sugar.|Children tend to love sugar.
|This proves that …|This suggests that …
|It is true.|It is likely to be true.
|All teachers agree.|Most teachers seem to agree.
x It seems that he to be ill.|He seems to be ill.|seem to + fe’l yoki It seems that + gap.
x People tends to forget.|People tend to forget.|people ko‘plikda.
x This may perhaps possibly help.|This may help.|Bitta ehtiyotkor so‘z yetadi.
= A. Ehtiyotkorroq variantni tanlang
? Social media ___ affect sleep.|may|does|must always
? The data ___ that exercise helps memory.|suggest|prove|order
? Older people ___ to wake up earlier.|tend|always|must
? It is ___ that prices will rise.|likely|certain|sure
? ___, students prefer shorter lessons.|Generally|Without exception|Always
= B. Qavsdagi so‘zdan foydalanib to‘ldiring
_ Young drivers ___ take more risks. (tend)|tend to
_ There ___ to be a problem with the machine. (seem, birlik)|seems
_ The new law ___ some small businesses. (hurt, might)|might hurt
_ It ___ that the plan has failed. (appear)|appears
_ The drug is ___ to have side effects. (likely)|likely
_ To some ___, the author is right. (extent)|extent
_ It could be ___ that schools give too much homework. (argue)|argued
= C. Ehtiyotkor shaklga o‘tkazing yoki xatoni tuzating
_ Coffee makes people nervous. → Coffee ___ make people nervous. (can / may)|can / may / might / could
_ He doesn’t understand. → He doesn’t ___ understand. (seem)|seem to
_ Tourists spend more in summer. → Tourists ___ more in summer. (tend)|tend to spend
_ This proves that the method works. → This ___ that the method works. (suggest)|suggests
_ The company will probably close. → The company is ___ close. (likely)|likely to
_ They are tired. → They ___ to be tired. (appear)|appear
~ Women tends to live longer. (xatoni tuzating)|Women tend to live longer.
~ It seems him to be angry. (xatoni tuzating)|He seems to be angry. / It seems that he is angry. / It seems he is angry.`
};
