// Grammatika testlari: har bir videodars uchun 12 ta savol, osondan qiyinga.
// Birinchi qator: qoida. Keyingi qatorlar: savol|to'g'ri javob|xato|xato. Javoblar sahifada aralashtiriladi.
window.ZA_QUIZZES = {
'grammar-this-is-that-is': `Yaqindagi bitta narsa: this, uzoqdagi bitta narsa: that. Ko‘p narsa bo‘lsa: these (yaqin), those (uzoq).
Yaqindagi bitta kitob: ___ is a book.|This|These|Those
Uzoqdagi bitta mushuk: ___ is a cat.|That|These|This
Yaqindagi uchta olma: ___ are apples.|These|This|That
Uzoqdagi ko‘p qushlar: ___ are birds.|Those|That|This
This ___ my bag.|is|are|am
These ___ my pens.|are|is|am
“Bu (yaqinda) mening ruchkam” qanday aytiladi?|This is my pen.|That is my pen.|These are my pen.
“Ana u (uzoqda) it” qanday aytiladi?|That is a dog.|This is a dog.|Those is a dog.
What is this? – ___ is a ball.|It|They|He
What are these? – ___ are toys.|They|It|She
To‘g‘ri gapni toping.|Those are my shoes.|Those is my shoes.|That are my shoes.
Is that a car? – Yes, ___.|it is|they are|this is`,
'grammar-subject-pronouns': `I – men, you – sen/siz, he – u (o‘g‘il bola), she – u (qiz bola), it – u (narsa, hayvon), we – biz, they – ular.
“Men” inglizcha qanday?|I|You|We
Ali is a boy. ___ is seven.|He|She|It
Laylo is a girl. ___ is my friend.|She|He|They
This is my book. ___ is new.|It|He|She
Ali and Laylo are friends. ___ are happy.|They|He|We
“Biz” inglizcha qanday?|We|They|You
My mother is a doctor. ___ is kind.|She|He|It
You and I are students. ___ are students.|We|They|You
The dogs are big. ___ are black.|They|It|He
My brother and I play football. ___ play every day.|We|They|He
The school is big. ___ is near my house.|It|She|They
Mr Karimov is a teacher. ___ is in the classroom.|He|She|It`,
'grammar-verb-to-be-am-is-are': `I am, he/she/it is, you/we/they are. Inkorda not qo‘shiladi, savolda am/is/are oldinga chiqadi.
I ___ a student.|am|is|are
She ___ my sister.|is|are|am
They ___ happy.|are|is|am
We ___ from Uzbekistan.|are|am|is
It ___ a cat.|is|are|am
___ you ready?|Are|Is|Am
He ___ not at home.|is|are|am
My friends ___ here.|are|is|am
Are you tired? – Yes, I ___.|am|are|is
Is she a teacher? – No, she ___.|isn’t|aren’t|not
To‘g‘ri gapni toping.|Ali and I are friends.|Ali and I am friends.|Ali and I is friends.
Where ___ your parents?|are|is|am`,
'grammar-a-an': `Undosh tovush oldidan a, unli tovush oldidan an. Harfga emas, tovushga qaraladi: an hour, a uniform.
___ apple|an|a|–
___ cat|a|an|–
___ egg|an|a|–
___ dog|a|an|–
___ orange|an|a|–
It is ___ umbrella.|an|a|–
She has ___ red bag.|a|an|–
I see ___ elephant.|an|a|–
This is ___ old car.|an|a|–
Qaysi biri to‘g‘ri?|a book|an book|a books
Qaysi biri to‘g‘ri? (hour so‘zida h o‘qilmaydi)|an hour|a hour|a hours
Qaysi biri xato?|an banana|an ice cream|a ball`,
'grammar-singular-and-plural-nouns': `Ko‘plikda odatda -s; s, sh, ch, x, o dan keyin ko‘pincha -es; undosh + y bo‘lsa -ies. Ayrimlari o‘zgaradi: child – children.
one cat, two ___|cats|cat|cates
one box, three ___|boxes|boxs|boxies
one baby, two ___|babies|babys|babyes
one bus, four ___|buses|buss|busies
one child, two ___|children|childs|childrens
one man, two ___|men|mans|mens
one tooth, many ___|teeth|tooths|teeths
one leaf, five ___|leaves|leafs|leafes
one toy, six ___|toys|toies|toyes
one mouse, three ___|mice|mouses|mices
one sheep, ten ___|sheep|sheeps|sheepes
To‘g‘ri gapni toping.|There are three women.|There are three womans.|There are three womens.`,
'grammar-have-got-has-got': `I/you/we/they have got, he/she/it has got. Inkor: haven’t got, hasn’t got. Savol: Have you got…?
I ___ got a bike.|have|has|am
She ___ got a dog.|has|have|is
They ___ got a big house.|have|has|are
___ you got a pen?|Have|Has|Do
___ he got a brother?|Has|Have|Is
We ___ got a car. (yo‘q)|haven’t|hasn’t|aren’t
It ___ got a long tail.|has|have|is
Have you got a sister? – Yes, I ___.|have|has|am
Has she got a phone? – No, she ___.|hasn’t|haven’t|isn’t
My parents ___ got two cats.|have|has|is
To‘g‘ri gapni toping.|He hasn’t got a pet.|He haven’t got a pet.|He hasn’t gets a pet.
How many books ___ got?|have you|you have|has you`,
'grammar-can-can-t': `Can – qila olmoq. Hamma shaxsda bir xil, undan keyin fe’l to siz keladi: She can swim.
Birds ___ fly.|can|can’t|are
Fish ___ walk.|can’t|can|isn’t
She can ___.|swim|swims|to swim
___ you ride a bike?|Can|Do can|Are
He ___ speak English very well.|can|cans|can to
Can you help me? – Yes, I ___.|can|do|am
Can he drive? – No, he ___.|can’t|doesn’t|isn’t
A baby ___ read.|can’t|can|cans
To‘g‘ri gapni toping.|My sister can cook.|My sister cans cook.|My sister can cooks.
Savolni toping.|Can they dance?|They can dance?|Do they can dance?
What ___ do?|can you|you can|does you can
Ruxsat so‘rang: ___ I open the window?|Can|Am|Have`,
'grammar-possessive-adjectives-my-your-his': `I – my, you – your, he – his, she – her, it – its, we – our, they – their. Ulardan keyin ot keladi.
I have a cat. ___ cat is white.|My|Your|Me
He has a car. ___ car is fast.|His|Her|He
She has a brother. ___ brother is tall.|Her|His|She
We have a house. ___ house is new.|Our|Their|We
They have a dog. ___ dog is small.|Their|Our|They
What is ___ name? – I’m Anvar.|your|my|you
The bird has a nest. ___ nest is in the tree.|Its|It’s|His
Laylo loves ___ mother.|her|his|she
Tom and Ann do ___ homework.|their|his|her
To‘g‘ri gapni toping.|This is our school.|This is we school.|This is ours school.
Mr Smith and ___ wife are here.|his|her|he
Qaysi gap to‘g‘ri?|The dog is eating its food.|The dog is eating it’s food.|The dog is eating it food.`,
'grammar-there-is-there-are': `Birlikda there is, ko‘plikda there are. Inkor va savolda odatda any ishlatiladi.
There ___ a book on the table.|is|are|am
There ___ three chairs in the room.|are|is|be
There ___ a park near my house.|is|are|has
___ there a bank here?|Is|Are|Do
___ there any shops?|Are|Is|Have
There aren’t ___ eggs.|any|some|a
There are ___ apples in the bag.|some|any|an
There ___ any milk in the fridge.|isn’t|aren’t|not
Is there a cinema? – Yes, ___.|there is|it is|there are
How many students ___ in your class?|are there|there are|is there
There ___ a pen and two books on the desk.|is|are|have
To‘g‘ri gapni toping.|There aren’t any children here.|There isn’t any children here.|There aren’t some children here.`,
'grammar-prepositions-of-place-in-on-under': `In – ichida, on – ustida, under – tagida, next to – yonida, behind – orqasida, between – ikki narsa orasida.
Mushuk quti ichida: The cat is ___ the box.|in|on|under
Kitob stol ustida: The book is ___ the table.|on|in|under
To‘p stul tagida: The ball is ___ the chair.|under|on|in
Bank do‘kon yonida: The bank is ___ the shop.|next to|under|in
It daraxt orqasida: The dog is ___ the tree.|behind|in front of|on
Maktab park va bank orasida: The school is ___ the park and the bank.|between|under|on
The picture is ___ the wall.|on|in|under
The milk is ___ the fridge.|in|on|between
We live ___ Tashkent.|in|on|at
Avtobus uy oldida: The bus is ___ the house.|in front of|behind|under
“Behind” so‘zining aksi qaysi?|in front of|next to|on
To‘g‘ri gapni toping.|My keys are in my bag.|My keys are on in my bag.|My keys in are my bag.`,
'grammar-present-simple': `Odatiy ish-harakat uchun. He/she/it bilan fe’lga -s/-es qo‘shiladi. Inkor va savolda do/does, fe’l esa asl holida.
I ___ English every day.|study|studies|studying
She ___ in a school.|works|work|working
He ___ TV in the evening.|watches|watchs|watch
They ___ coffee.|don’t like|doesn’t like|not like
My father ___ smoke.|doesn’t|don’t|isn’t
___ you play tennis?|Do|Does|Are
___ your sister live here?|Does|Do|Is
Water ___ at 100°C.|boils|boil|is boil
Does he drive? – Yes, he ___.|does|do|drives
My brother ___ to school by bus.|goes|gos|go
Where ___ they live?|do|does|are
To‘g‘ri gapni toping.|She doesn’t eat meat.|She doesn’t eats meat.|She don’t eat meat.`,
'grammar-present-continuous': `Hozir bo‘layotgan ish: am/is/are + fe’l-ing. Belgilari: now, at the moment, Look!, Listen!
I ___ a book now.|am reading|read|reading
Look! She ___.|is dancing|dances|dancing
They ___ football at the moment.|are playing|play|is playing
He ___ sleeping.|isn’t|doesn’t|aren’t
___ you listening to me?|Are|Do|Is
What ___ she doing?|is|does|are
write + ing =|writing|writeing|writting
run + ing =|running|runing|runeing
Are they working? – No, they ___.|aren’t|don’t|isn’t
Listen! The baby ___.|is crying|cries|cry
To‘g‘ri gapni toping.|I usually walk, but today I’m taking the bus.|I usually walk, but today I take the bus now.|I’m usually walking, but today I take the bus.
Qaysi fe’l odatda -ing shaklida ishlatilmaydi?|know|run|cook`,
'grammar-prepositions-of-time-at-on-in': `At – soat va night; on – kun va sana; in – oy, yil, fasl va kun qismlari (in the morning).
I get up ___ 7 o’clock.|at|on|in
We have English ___ Monday.|on|in|at
My birthday is ___ May.|in|on|at
It is cold ___ winter.|in|on|at
She was born ___ 2010.|in|on|at
I do homework ___ the evening.|in|at|on
Owls hunt ___ night.|at|in|on
The party is ___ 5 June.|on|in|at
We don’t work ___ New Year’s Day.|on|in|at
School starts ___ 8:30 ___ the morning.|at / in|in / at|on / in
See you ___ Friday morning.|on|in|at
Qaysi gapda bo‘sh joyga predlog kerak emas?|See you … next week.|See you … Sunday.|See you … July.`,
'grammar-adverbs-of-frequency': `Always 100%, usually, often, sometimes, rarely, never 0%. O‘rni: asosiy fe’ldan oldin, lekin to be dan keyin.
“Har doim” qaysi so‘z?|always|never|sometimes
“Hech qachon” qaysi so‘z?|never|always|often
“Ba’zan” qaysi so‘z?|sometimes|usually|never
To‘g‘ri gapni toping.|I always drink tea.|I drink always tea.|Always I drink tea I.
To‘g‘ri gapni toping.|She is often late.|She often is late.|She is late often always.
He ___ eats meat. He is a vegetarian.|never|always|usually
Qaysi biri eng ko‘p takrorni bildiradi?|usually|sometimes|rarely
Qaysi biri eng kam takrorni bildiradi?|rarely|often|usually
___ do you go to the gym? – Twice a week.|How often|How many|How long
They ___ at home on Sundays.|are usually|usually are be|usually
Do you ___ play chess?|often|never often|much
“Every day” ga yaqin so‘z qaysi?|always|rarely|never`,
'grammar-countable-and-uncountable-nouns-some-any': `Sanaladigan otlar bilan many, a few; sanalmaydiganlar bilan much, a little. Darak gapda some, inkor va savolda odatda any.
Qaysi ot sanalmaydi?|water|apple|chair
Qaysi ot sanaladi?|egg|rice|milk
How ___ sugar do you need?|much|many|few
How ___ books have you got?|many|much|little
There is ___ bread on the table.|some|a|many
We haven’t got ___ money.|any|some|many
I have ___ friends in London.|a few|a little|much
Can I have ___ water, please?|some|a|many
There’s only ___ milk left.|a little|a few|many
She gave me some useful ___.|advice|advices|an advice
There aren’t ___ people here.|many|much|a little
To‘g‘ri gapni toping.|The information is correct.|The informations are correct.|An information is correct.`,
'grammar-past-simple-was-were': `I/he/she/it was, you/we/they were. Inkor: wasn’t, weren’t. Savolda was/were oldinga chiqadi.
I ___ at home yesterday.|was|were|am
They ___ at school last Monday.|were|was|are
She ___ tired last night.|was|were|is
We ___ in Samarkand last summer.|were|was|are
___ you at the party?|Were|Was|Did
___ he ill yesterday?|Was|Were|Is
It ___ cold yesterday. It was hot.|wasn’t|weren’t|isn’t
Were they late? – No, they ___.|weren’t|wasn’t|didn’t
Was the film good? – Yes, it ___.|was|were|did
Where ___ you last night?|were|was|are
There ___ many people in the park yesterday.|were|was|are
To‘g‘ri gapni toping.|Ali and Vali were friends.|Ali and Vali was friends.|Ali and Vali did friends.`,
'grammar-past-simple-regular-and-irregular-verbs': `To‘g‘ri fe’llarga -ed qo‘shiladi, noto‘g‘ri fe’llar yodlanadi. Inkor va savolda did + fe’lning asl shakli.
I ___ my friend yesterday.|visited|visit|visiting
She ___ to school last week.|went|goed|goes
We ___ pizza last night.|ate|eated|eat
study → o‘tgan zamon shakli|studied|studyed|studed
stop → o‘tgan zamon shakli|stopped|stoped|stopt
buy → o‘tgan zamon shakli|bought|buyed|brought
He ___ come to the party.|didn’t|wasn’t|doesn’t came
Did you ___ the film?|see|saw|seen
Where ___ you go last summer?|did|were|do
They didn’t ___ the answer.|know|knew|knows
Did she call you? – Yes, she ___.|did|called|was
To‘g‘ri gapni toping.|I didn’t see him two days ago.|I didn’t saw him two days ago.|I don’t saw him two days ago.`,
'grammar-past-continuous': `Was/were + fe’l-ing: o‘tmishda ma’lum paytda davom etgan ish. Uzun ish – while, uni bo‘lgan qisqa ish – when + Past Simple.
I ___ TV at 8 o’clock last night.|was watching|watched was|am watching
They ___ football when it started to rain.|were playing|was playing|are playing
She ___ sleeping when I called.|was|were|did
What ___ you doing at 6 yesterday?|were|was|did
While I was cooking, the phone ___.|rang|was ringing it|rings
He ___ listening to the teacher.|wasn’t|weren’t|didn’t
I broke my leg while I ___.|was skiing|skied was|am skiing
Were they working? – No, they ___.|weren’t|didn’t|wasn’t
When the teacher came in, we ___.|were talking|are talking|was talking
___ I was walking home, I saw an accident.|While|During|Until
To‘g‘ri gapni toping.|It was raining when we left.|It rained when we were left.|It was rain when we left.
She was reading ___ he was cooking.|while|during|until`,
'grammar-comparatives-and-superlatives': `Qisqa sifat: -er / the -est. Uzun sifat: more / the most. good – better – best, bad – worse – worst.
My brother is ___ than me.|taller|tallest|more tall
This is ___ building in the city.|the tallest|taller|the most tall
English is ___ than maths for me.|easier|easyer|more easy
This book is ___ than that one.|more interesting|interestinger|most interesting
good → qiyosiy daraja|better|gooder|best
bad → orttirma daraja|the worst|the baddest|the worse
big → qiyosiy daraja|bigger|biger|more big
It was the ___ day of my life.|happiest|happier|most happy
Tom is as tall ___ Ben.|as|than|like
A car is faster ___ a bike.|than|then|as
This is the ___ film I’ve ever seen.|most exciting|more exciting|excitingest
To‘g‘ri gapni toping.|Today is hotter than yesterday.|Today is more hotter than yesterday.|Today is hoter than yesterday.`,
'grammar-future-will-and-going-to': `Going to – oldindan rejalashtirilgan ish yoki ko‘rinib turgan natija. Will – shu onda qilingan qaror, va’da, taxmin.
Look at those clouds! It ___ rain.|is going to|will be|goes to
The phone is ringing. – I ___ get it!|’ll|’m going to|do
I’ve bought the tickets. We ___ visit London in May.|are going to|will to|go to
I promise I ___ tell anyone.|won’t|am not|don’t
She is going to ___ a doctor.|be|is|being
I think people ___ live on Mars one day.|will|are|going to
___ you going to buy a car?|Are|Will|Do
It’s heavy. – I ___ help you.|’ll|’m going|do
He ___ study medicine. He has already applied.|is going to|will to|goes
Will you help me? – No, I ___.|won’t|don’t|willn’t
To‘g‘ri gapni toping.|They will be here soon.|They will are here soon.|They will to be here soon.
What are you ___ do tonight?|going to|will|go to`,
'grammar-articles-a-an-the': `A/an – birinchi marta yoki bittasi; the – aniq, ma’lum yoki yagona narsa; umumiy ko‘plik va ko‘p atoqli otlarda artikl yo‘q.
I saw ___ dog in the street. The dog was big.|a|the|–
___ sun rises in the east.|The|A|–
She is ___ engineer.|an|a|the
I love ___ music.|–|the|a
They live in ___ Uzbekistan.|–|the|an
Can you close ___ door, please?|the|a|–
He plays ___ guitar very well.|the|an|a
We go to ___ school by bus.|–|a|the
She’s ___ best student in the class.|the|a|–
It takes ___ hour to get there.|an|a|the
___ Nile is a very long river.|The|A|–
To‘g‘ri gapni toping.|Cats are clever animals.|The cats are the clever animals in general.|A cats are clever animals.`,
'grammar-present-perfect': `Have/has + fe’lning 3-shakli: natijasi hozir muhim yoki vaqti aytilmagan ish. Belgilari: ever, never, already, yet, just, for, since.
I have ___ my homework.|finished|finish|finishing
She ___ been to Paris.|has|have|is
They have ___ the film.|seen|saw|see
Have you ever ___ sushi?|eaten|ate|eat
He hasn’t called me ___.|yet|already|just
I’ve ___ had lunch. I’m full.|already|yet|ever
We have lived here ___ 2015.|since|for|from
I have known him ___ ten years.|for|since|during
She has ___ gone out. You missed her by a minute.|just|yet|ever
How long ___ you worked here?|have|did|are
write → 3-shakli|written|wrote|writed
To‘g‘ri gapni toping.|He has lost his keys, so he can’t get in.|He has lose his keys, so he can’t get in.|He have lost his keys, so he can’t get in.`,
'grammar-present-perfect-or-past-simple': `Tugagan aniq vaqt (yesterday, in 2010, ago) – Past Simple. Vaqti aytilmagan yoki hozirgacha davom etgan ish – Present Perfect.
I ___ him yesterday.|saw|have seen|have saw
I ___ to Italy three times in my life.|have been|was been|went have
She ___ born in 1999.|was|has been|has
They ___ here since Monday.|have been|were|are
When ___ you buy this car?|did|have|has
___ you ever ridden a horse?|Have|Did|Were
We ___ to the cinema last night.|went|have gone|have been
He ___ his leg, so he can’t play today.|has broken|breaks|has broke
Shakespeare ___ many plays.|wrote|has written|has wrote
I ___ my keys! Can you help me find them?|have lost|have lose|lose
How long ago ___ you arrive?|did|have|were
To‘g‘ri gapni toping.|I’ve worked here for five years and I still love it.|I worked here since five years and I still love it.|I’ve worked here five years ago.`,
'grammar-modal-verbs-must-have-to-should': `Must / have to – majburiyat, should – maslahat, mustn’t – taqiq, don’t have to – shart emas.
You look ill. You ___ see a doctor. (maslahat)|should|mustn’t|don’t have to
You ___ smoke here. It’s forbidden.|mustn’t|don’t have to|should
It’s Sunday. I ___ get up early. (shart emas)|don’t have to|mustn’t|must
She ___ wear a uniform at work. It’s the rule.|has to|have to|should to
You should ___ more water.|drink|to drink|drinking
___ to bring anything? – No, it’s not necessary.|Do I have|Must I|Should I
Yesterday I ___ work late.|had to|must|have to
He ___ eat so much sugar. It’s bad for him.|shouldn’t|should|doesn’t should
Do you ___ to go now?|have|must|should
Drivers ___ stop at a red light.|must|should to|don’t have to
The museum is free. You ___ pay.|don’t have to|mustn’t|must
To‘g‘ri gapni toping.|She doesn’t have to come.|She hasn’t to come.|She doesn’t has to come.`,
'grammar-zero-and-first-conditional': `Zero: if + present, present (doim to‘g‘ri). First: if + present, will + fe’l (kelajakdagi real shart). If dan keyin will kelmaydi.
If you heat ice, it ___.|melts|will melted|melt
If it rains tomorrow, we ___ at home.|will stay|stayed|stay will
If I ___ time, I’ll call you.|have|will have|had
Plants die if they ___ water.|don’t get|won’t get|didn’t get
If she studies hard, she ___ the exam.|will pass|passes will|passed
What will you do if you ___ the bus?|miss|will miss|missed
If you mix blue and yellow, you ___ green.|get|got|would get
We won’t go unless the weather ___ better.|gets|will get|won’t get
I’ll tell her when I ___ her.|see|will see|saw
If he ___ hurry, he’ll be late.|doesn’t|won’t|didn’t
“Unless” nimani anglatadi?|if not|if only|even if
To‘g‘ri gapni toping.|If you don’t eat, you’ll be hungry.|If you won’t eat, you’ll be hungry.|If you don’t eat, you would hungry.`,
'grammar-second-conditional': `If + Past Simple, would + fe’l: hozir yoki kelajakdagi xayoliy vaziyat. To be ko‘pincha hamma shaxsda were bo‘ladi.
If I ___ rich, I would travel the world.|were|am|will be
If I had a car, I ___ to work.|would drive|will drive|drove
What would you do if you ___ a million dollars?|won|win|would win
If she ___ harder, she would get better marks.|studied|studies|would study
I ___ do that if I were you.|wouldn’t|won’t|didn’t
If we lived by the sea, we ___ swim every day.|could|can|will
He would help you if you ___ him.|asked|ask|would ask
Where ___ you live if you could choose any country?|would|will|did
If I knew the answer, I ___ you.|would tell|told|will tell
Maslahat: If I ___ you, I’d take a taxi.|were|am|would be
“If I had wings, I would fly.” Bu qanday vaziyat?|xayoliy|doim to‘g‘ri fakt|o‘tmishda bo‘lgan voqea
To‘g‘ri gapni toping.|If it weren’t so cold, we’d go out.|If it wouldn’t be so cold, we’d go out.|If it isn’t so cold, we’d went out.`,
'grammar-passive-voice': `To be (kerakli zamonda) + fe’lning 3-shakli. Bajaruvchi by bilan aytiladi.
English ___ in many countries.|is spoken|speaks|is speaking
This house ___ in 1950.|was built|built|is built
The windows ___ every week.|are cleaned|clean|is cleaned
The letter was written ___ Anna.|by|from|with
My phone ___ yesterday.|was stolen|stole|has stolen
The results ___ tomorrow.|will be announced|will announce|are announced be
A new school ___ at the moment.|is being built|is building|is been built
The work ___ already.|has been done|has done|have been done
___ this book written by Navoi?|Was|Did|Has
Rice ___ in Asia.|is grown|grows by|is grew
Majhul shaklga o‘tkazing: They sell tickets here.|Tickets are sold here.|Tickets sell here by them.|Tickets are sell here.
To‘g‘ri gapni toping.|The car can be repaired.|The car can repaired.|The car can be repair.`,
'grammar-relative-clauses-who-which-that': `Who – odam, which – narsa, that – ikkalasi, where – joy, whose – kimning. Vergul bilan ajratilgan gapda that ishlatilmaydi.
The man ___ lives next door is a doctor.|who|which|where
The book ___ is on the table is mine.|which|who|whose
That’s the school ___ I studied.|where|which|who
The girl ___ brother is my friend is very clever.|whose|who|which
This is the phone ___ I bought yesterday.|that|who|where
Do you know the woman ___ called me?|who|which|whose
My mother, ___ is 60, still works.|who|that|which
Samarkand, ___ is very old, is beautiful.|which|that|where
2020 is the year ___ we met.|when|where|which
Qaysi gapda olmoshni tushirib qoldirish mumkin?|The film that we saw was great.|The man who lives here is old.|The dog that bit me is gone.
The hotel ___ we stayed at was cheap.|which|where|whose
To‘g‘ri gapni toping.|The car which I bought is red.|The car which I bought it is red.|The car who I bought is red.`,
'grammar-gerund-or-infinitive': `enjoy, finish, avoid, mind va predloglardan keyin -ing; want, decide, hope, promise dan keyin to + fe’l.
I enjoy ___ books.|reading|to read|read
She wants ___ a doctor.|to become|becoming|become
He decided ___ early.|to leave|leaving|leave
I’m good at ___.|swimming|to swim|swim
Do you mind ___ the door?|closing|to close|close
They hope ___ us soon.|to visit|visiting|visit
We finished ___ at six.|working|to work|work
You should avoid ___ late.|eating|to eat|eat
I went to the shop ___ some milk.|to buy|for buying to|buy
___ is good for your health.|Walking|Walk|To walking
I stopped ___ ten years ago; I don’t smoke now.|smoking|to smoke|smoke
Remember ___ the door when you leave.|to lock|locking|lock`,
'grammar-reported-speech': `O‘zlashtirma gapda zamon odatda bir qadam orqaga suriladi. Savolda darak gap tartibi, buyruqda told + to fe’l.
“I am tired.” – She said she ___ tired.|was|is|has been being
“I like tea.” – He said he ___ tea.|liked|was like|had like
“I will call you.” – He said he ___ me.|would call|will calls|called would
“We have finished.” – They said they ___.|had finished|have finish|finishing
She ___ me that she was busy.|told|said|asked to
“Where do you live?” – He asked me where I ___.|lived|did live|do live
“Are you ready?” – She asked ___ I was ready.|if|that|what
“Open the window.” – He told me ___ the window.|to open|open|opening
“Don’t run!” – She told us ___.|not to run|to not running|don’t run
“I can swim.” – She said she ___ swim.|could|can to|was able
“I’ll do it tomorrow.” – He said he’d do it ___.|the next day|yesterday|the day before
To‘g‘ri gapni toping.|She asked me what my name was.|She asked me what was my name was.|She said me what my name was.`,
'grammar-past-perfect': `Had + 3-shakl: o‘tmishdagi bir ishdan oldin bo‘lgan ish. Belgilari: before, after, by the time, already.
When I arrived, the train ___.|had left|has left|leaves
She ___ never seen snow before she moved to Moscow.|had|has|was
After he had ___ dinner, he went out.|eaten|ate|eat
I was tired because I ___ well.|hadn’t slept|haven’t slept|don’t sleep
By the time we got there, the film ___.|had started|has started|starts
___ you finished before the bell rang?|Had|Have|Were
He told me he ___ his passport.|had lost|has lose|loses
They ___ each other for years before they got married.|had known|have known|know
I realised that I ___ my wallet at home.|had left|have left|leave
The house was quiet. Everyone ___ to bed.|had gone|has gone|goes
Avval nima bo‘lgan? “When she called, I had finished.”|ishim tugagan|u qo‘ng‘iroq qilgan|ikkalasi bir vaqtda
To‘g‘ri gapni toping.|We hadn’t met before that day.|We hadn’t meet before that day.|We haven’t met before that day last year.`,
'grammar-third-and-mixed-conditionals': `Third: if + had + 3-shakl, would have + 3-shakl (o‘tmishni o‘zgartirib bo‘lmaydi). Aralash: o‘tmishdagi shart, hozirgi natija: would + fe’l.
If I ___ harder, I would have passed.|had studied|studied|would study
If she had left earlier, she ___ the train.|would have caught|would catch|had caught
We wouldn’t have got lost if we ___ a map.|had had|have had|would have
If you had told me, I ___ you.|would have helped|will have helped|had helped
If it hadn’t rained, we ___ to the beach.|would have gone|would went|had gone
Aralash: If I had taken that job, I ___ rich now.|would be|would have been now|will be
Aralash: If she ___ breakfast, she wouldn’t be hungry now.|had eaten|ate yet|has eaten
What ___ you have done if you had been there?|would|will|had
If he weren’t so shy, he ___ to her yesterday.|would have spoken|will speak|had spoken
“If I had known, I would have come.” Aslida nima bo‘lgan?|Bilmaganman va kelmaganman|Bilganman va kelganman|Bilganman, lekin kelmaganman
___ I known, I would have called you.|Had|If|Have
To‘g‘ri gapni toping.|If they had asked, we’d have said yes.|If they would have asked, we’d have said yes.|If they had asked, we’d had said yes.`,
'grammar-modals-of-deduction': `Must – deyarli aniq, might/could – ehtimol, can’t – mumkin emas. O‘tmish uchun: must/might/can’t have + 3-shakl.
She has three jobs. She ___ be tired.|must|can’t|shouldn’t
He ___ be at home; the lights are off and his car is gone.|can’t|must|has to
I’m not sure, but it ___ rain later.|might|must|can’t
The ground is wet. It ___ last night.|must have rained|must rain|can’t have rained
You ___ seen Tom; he’s in Japan.|can’t have|must have|can’t
Where’s my key? I ___ it at work, but I’m not sure.|might have left|must leave|can’t have left
That ___ be the postman. He always comes at this time.|must|can’t|mustn’t
She didn’t answer. She ___ asleep.|may have been|may been|can have be
They got full marks. They ___ studied hard.|must have|can’t have|must
This ___ be Ali’s coat. It’s far too small for him.|can’t|must|might
Must have done ma’nosi qaysi?|O‘tmish haqida ishonchli taxmin|O‘tmishdagi majburiyat|Kelajakdagi reja
To‘g‘ri gapni toping.|He could have missed the bus.|He could has missed the bus.|He could have miss the bus.`,
'grammar-inversion': `Inkor yoki cheklovchi so‘z gap boshida kelsa, yordamchi fe’l egadan oldin turadi: Never have I seen…
Never ___ such a beautiful place.|have I seen|I have seen|I saw
Rarely ___ late.|does she arrive|she arrives|arrives she
Not only ___ rude, but he also lied.|was he|he was|did he
No sooner had we left ___ it started to rain.|than|when|that
Hardly had I sat down ___ the phone rang.|when|than|that
___ should you open this door.|Under no circumstances|In all circumstances|Under any circumstance
Only after the meeting ___ the truth.|did I learn|I learned|I did learn
Little ___ what was about to happen.|did they know|they knew|knew they
___ you need any help, please call us.|Should|Would|If should
___ I you, I would accept the offer.|Were|Was|If
Not until midnight ___ home.|did he get|he got|he did get
To‘g‘ri gapni toping.|Seldom do we see such talent.|Seldom we see such talent.|Seldom we do see such talent.`,
'grammar-cleft-sentences': `It is/was … that/who yoki What … is/was: gapning bir qismini ta’kidlash uchun.
It was Anna ___ broke the window.|who|what|which she
___ I need is a holiday.|What|That|It
It was in 2010 ___ they met.|that|what|which
What he did ___ call the police.|was|is being|did
It’s your attitude ___ annoys me.|that|what|who it
___ surprised me was her reaction.|What|It|That
The reason ___ I came is to apologise.|why|what|because
All I want ___ some peace.|is|are|be
It wasn’t until Friday ___ I got the email.|that|when did|what
The thing ___ I like most is the food.|that|what|who
“John paid the bill.” – John ga urg‘u bering.|It was John who paid the bill.|What John paid was the bill.|It was the bill that John paid.
To‘g‘ri gapni toping.|What matters is your health.|What matters it is your health.|That matters is your health.`,
'grammar-participle-clauses': `-ing – faol yoki bir vaqtda, 3-shakl – majhul, having + 3-shakl – oldin bo‘lgan ish. Ikkala qismning egasi bir xil bo‘lishi kerak.
___ down the street, I met an old friend.|Walking|Walked|Having walk
___ in 1850, the building is now a museum.|Built|Building|Having built
___ finished her work, she went home.|Having|Being|Had
Not ___ what to say, he kept silent.|knowing|known|knew
The man ___ next to Ann is my uncle.|sitting|sat|sits
The goods ___ from China arrived late.|ordered|ordering|having order
___ by the noise, the baby started to cry.|Frightened|Frightening|Having frightened
“Because she felt ill, she left.” – qisqartiring.|Feeling ill, she left.|Felt ill, she left.|Being feel ill, she left.
Having ___ the book, I didn’t want to see the film.|read|reading|been read
___ carefully, the machine will last for years.|Used|Using|Having used
Anyone ___ to join should email us.|wishing|wished|wishes
Qaysi gap mantiqan to‘g‘ri?|Opening the door, I saw a stranger.|Opening the door, the stranger was seen.|Opening the door, there was a stranger.`,
'grammar-the-subjunctive': `suggest, insist, demand, essential kabi so‘zlardan keyin fe’l asl shaklida: that he go, that it be. I wish / as if bilan were ishlatiladi.
I suggest that he ___ a doctor.|see|sees|saw to
It is essential that she ___ on time.|be|is being|been
They demanded that the manager ___.|resign|resigns|resigning
The judge ordered that he ___ released.|be|is|was being
I wish I ___ taller.|were|am|be
It’s vital that he ___ told the truth.|be|is being|being
She insisted that we ___ for dinner.|stay|to stay|staying
He talks as if he ___ the boss, but he isn’t.|were|be|has been being
I recommend that she not ___ alone.|travel|travels|to travel
___ that as it may, we must continue.|Be|Is|Being
Long ___ the Queen!|live|lives|living
Subjunktiv ishlatilgan gapni toping.|We propose that the plan be changed.|We know that the plan is changed.|We think that the plan was changed.`
};
