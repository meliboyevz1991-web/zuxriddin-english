// Grammatika: yozma tushuntirish va mashqlar (Destination uslubida, hamma gaplar original). Kalit: videos.js dagi grammar id.
// 1-qator: qisqa izoh. + qachon ishlatiladi|misol|tarjima. | jadval qatori (birinchisi sarlavha). x xato|to'g'ri|sabab.
// Mashqlar: = bo'lim sarlavhasi. ? tanlash: gap|to'g'ri|xato|xato. _ yozish: gap|javob / boshqa javob. ~ gapni to'liq yozish: berilgan|javob / boshqa javob.
// Mashqlar soni: A0 – 10, A1 – 12, A2 – 15.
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
~ I’m not enough strong to lift it. (xatoni tuzating)|I’m not strong enough to lift it. / I am not strong enough to lift it.`
};
