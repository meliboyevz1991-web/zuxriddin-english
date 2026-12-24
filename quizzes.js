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
The soup is too thick. Add ___ water.|a little|a few|many
There is an ___ in the fridge. You can have it for breakfast.|egg|rice|milk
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
She ___ hard for the exam last week.|studied|studyed|studies
The bus ___ in front of the school five minutes ago.|stopped|stoped|stops
We ___ some bread on the way home yesterday.|bought|buyed|buy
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
This phone is ___ than my old one, so I use it every day.|better|gooder|best
It was ___ film I have ever seen. We left after ten minutes.|the worst|the baddest|worse
We need a ___ house because we have three children now.|bigger|biggest|more big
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
She has ___ three books, and a new one is coming out soon.|written|wrote|writed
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
We’ll miss the train ___ we leave right now.|unless|if|when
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
I haven’t got wings, but if I had them, I ___ to you right now.|would fly|will fly|flew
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
When we got to the cinema, the film ___, so we missed the beginning.|had already started|already starts|has already started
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
Nobody told me about the party. If I had known, I ___.|would have come|would come yesterday|had come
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
The ground is wet this morning. It ___ during the night.|must have rained|must rain|can’t have rained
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
Subjunktiv ishlatilgan gapni toping.|We propose that the plan be changed.|We know that the plan is changed.|We think that the plan was changed.`,
'grammar-object-pronouns-me-him-them': `Fe’l va predlogdan keyin keladi: I – me, you – you, he – him, she – her, it – it, we – us, they – them.
I love my mum. I love ___.|her|she|him
This is Tom. Do you know ___?|him|he|his
Where are my keys? I can’t find ___.|them|they|it
Can you help ___? I’m lost.|me|I|my
We are here! Can you see ___?|us|we|our
I like this song. I listen to ___ every day.|it|its|them
She sits next to ___.|me|I|my
___ don’t like coffee.|They|Them|Their
My parents live in Bukhara. I call ___ every week.|them|they|their
Give the book to ___, please.|him|he|his
To‘g‘ri gapni toping.|He knows us.|He knows we.|Him knows us.
Anna loves Ben, but does he love ___?|her|she|hers`,
'grammar-someone-anything-nowhere': `some- darak gapda, any- inkor va savolda, no- o‘zi inkor (ikkinchi inkor kerak emas), every- hamma. Ular bilan fe’l birlikda.
There is ___ at the door.|someone|anyone|anywhere
I don’t know ___ here.|anyone|no one|someone
Is there ___ in the box?|anything|nothing at|anywhere
I’m bored. There’s ___ to do.|nothing|anything|nowhere
___ is here, so we can start the lesson.|Everyone|Anyone|No one
I can’t find my phone ___.|anywhere|nowhere|somewhere
Let’s go ___ warm this summer.|somewhere|nowhere|someone
___ knows the answer. It’s a secret!|No one|Anyone|Someone
Everybody ___ happy today.|is|are|be
I want to tell you ___ important.|something|someone|anywhere
She said ___. She was silent.|nothing|anything|something
To‘g‘ri gapni toping.|I didn’t see anybody.|I didn’t see nobody.|I saw anybody not.`,
'grammar-too-and-enough': `too + sifat – haddan ortiq; sifat + enough – yetarli; enough + ot. Keyin ko‘pincha to + fe’l keladi.
This bag is ___ heavy. I can’t carry it.|too|enough|too much
He isn’t old ___ to drive.|enough|too|much
We don’t have ___ money for a taxi.|enough|too|too many
There are ___ people here. Let’s go.|too many|too much|enough of
Don’t eat ___ sugar.|too much|too many|too
It’s ___ to swim today.|too cold|cold enough too|enough cold
Is your tea ___?|sweet enough|enough sweet|sweet too many
She is ___ tired to work.|too|enough|too much
Are there ___ chairs for everyone?|enough|too|too much
He runs very fast, so he is ___ to play for the school team.|good enough|enough good|too good
The coffee is too hot ___.|to drink|drinking|for drink it
To‘g‘ri gapni toping.|The box is light enough to carry.|The box is enough light to carry.|The box is light enough for carry.`,
'grammar-used-to': `used to + fe’l: ilgari bo‘lgan, hozir yo‘q odat yoki holat. Inkor: didn’t use to. Savol: Did you use to…?
I ___ play with dolls when I was little.|used to|use to|am used to
She used to ___ long hair.|have|had|having
We ___ to live in a village, but now we live in the city.|used|use|were used
He didn’t ___ to like vegetables.|use|used|using
Did you ___ to walk to school?|use|used|uses
There ___ a cinema here, but it closed.|used to be|use to be|used to being
He ___ smoke, but he stopped five years ago.|used to|is used to|uses to
What games ___ you use to play?|did|do|were
My grandfather ___ tell us stories every night.|would|will|is used to
Qaysi gapda would ishlatib bo‘lmaydi (holat)?|I used to have a dog.|I used to visit her on Sundays.|I used to read before bed.
They didn’t use to ___ a car.|own|owned|owning
To‘g‘ri gapni toping.|Did she use to play the piano?|Did she used to playing the piano?|Used she play the piano?`,
'grammar-present-perfect-continuous': `have/has been + fe’l-ing: o‘tmishda boshlanib hozirgacha davom etayotgan ish. for – davomiylik, since – boshlangan vaqt.
I have been ___ for two hours.|waiting|wait|waited for
She ___ been studying since morning.|has|have|is
How long have you ___ English?|been learning|be learning|learning
It has been raining ___ three days.|for|since|from
They have been working here ___ May.|since|for|during
Your eyes are red. ___ you been crying?|Have|Are|Did
He ___ sleeping well recently.|hasn’t been|isn’t been|hasn’t being
We’ve been ___ for you everywhere!|looking|look|looked at
I’m tired because I ___ all day.|have been running|am running|run
Bu fe’l davomli shaklda ishlatilmaydi: I ___ him for years.|have known|have been knowing|am knowing
Natija va son muhim: I ___ three emails today.|have written|have been writing|been writing
To‘g‘ri gapni toping.|She has been cooking since noon.|She is cooking since noon.|She has been cook since noon.`,
'grammar-question-tags': `Gap bo‘lishli bo‘lsa – tag inkor, gap inkor bo‘lsa – tag bo‘lishli. Yordamchi fe’l takrorlanadi va olmosh ishlatiladi.
You are a student, ___?|aren’t you|are you|don’t you
She isn’t here, ___?|is she|isn’t she|does she
They like pizza, ___?|don’t they|aren’t they|do they
He can swim, ___?|can’t he|can he|doesn’t he
You didn’t call me, ___?|did you|didn’t you|do you
Laylo has finished, ___?|hasn’t she|isn’t she|doesn’t she
It was cold yesterday, ___?|wasn’t it|was it|didn’t it
Tom works here, ___?|doesn’t he|isn’t he|works he
You won’t tell anyone, ___?|will you|won’t you|do you
Let’s go home, ___?|shall we|will we|don’t we
I’m late, ___?|aren’t I|amn’t I|am not I
Nobody came, ___?|did they|didn’t they|did nobody`,
'grammar-be-used-to-and-get-used-to': `be used to + ot / fe’l-ing: ko‘nikkan bo‘lmoq; get used to + ot / fe’l-ing: ko‘nikib bormoq. Used to + fe’l esa ilgarigi odat.
I live near the airport, so I ___ the noise.|am used to|used to|use to
She is used to ___ early.|getting up|get up|got up
It’s hard at first, but you will ___ it.|get used to|be use to|used to
He isn’t used to ___ on the left.|driving|drive|drove
I’m slowly ___ used to my new job.|getting|get|being got
Ilgarigi odat: I ___ live in London.|used to|am used to|get used to
We ___ used to the cold when we lived in Norway.|got|get to|were get
Are you used to ___ spicy food?|eating|eat|ate
They ___ used to working at night. They hate it.|aren’t|don’t|didn’t
I’ve cooked for my family for ten years, so I ___ cooking for many people.|am used to|used to|use to
I can’t get used to ___ glasses.|wearing|wear|wore
To‘g‘ri gapni toping.|She has got used to living alone.|She has got used to live alone.|She has get used to living alone.`,
'grammar-future-continuous-and-future-perfect': `will be + -ing: kelajakdagi ma’lum paytda davom etadi. will have + 3-shakl: kelajakdagi muddatgacha tugab bo‘ladi (by).
This time tomorrow I ___ to London.|will be flying|will have fly|am flown
By next June she ___ from university.|will have graduated|will be graduating by|graduates
Don’t call at 8. We ___ dinner.|’ll be having|’ll have have|had
By 2030 they ___ the bridge.|will have finished|will be finish|finish
What ___ you be doing at 10 tonight?|will|are|have
I will have read the book ___ Friday.|by|until|since
At midnight everyone ___.|will be sleeping|will have sleep|is slept
In May we will have ___ married for ten years.|been|be|being
She won’t ___ finished by then.|have|be|has
Will you ___ using the car tonight?|be|have|been
You can have the computer at six. I ___ my work by then.|will have finished|will be finishing|finish
To‘g‘ri gapni toping.|This time next week we’ll be lying on the beach.|This time next week we’ll have lie on the beach.|This time next week we’ll lying on the beach.`,
'grammar-i-wish-and-if-only': `Hozirgi afsus: wish + Past Simple. O‘tmishdagi afsus: wish + had + 3-shakl. Birovning odatidan norozilik: wish + would.
I wish I ___ a bigger flat. (hozir yo‘q)|had|have|will have
I wish I ___ harder at school. (o‘tmish)|had studied|studied now|have studied
If only it ___ raining!|would stop|will stop|stops
She wishes she ___ speak French.|could|can|will
I wish you ___ make so much noise.|wouldn’t|won’t|don’t
If only we ___ the last bus!|hadn’t missed|haven’t missed|don’t miss
He wishes he ___ taller.|were|is|be
I wish I ___ that. Now she’s angry.|hadn’t said|didn’t said|haven’t said
“Where’s Tom?” “I wish I ___, but I have no idea.”|knew|know|had known
We’re lost! If only we ___ a map with us this morning.|had taken|took|have taken
We wish we ___ to your party, but we were ill.|could have come|can come|could came
To‘g‘ri gapni toping.|I wish I didn’t have to work today.|I wish I don’t have to work today.|I wish I wouldn’t had to work today.`,
'grammar-causative-have-something-done': `have / get + narsa + 3-shakl: ishni o‘zingiz emas, boshqa odam qiladi. have somebody do, get somebody to do.
I had my hair ___ yesterday.|cut|cutted|cutting it
She is having her car ___.|repaired|repair|to repair
We ___ the house painted last year.|had|did|were
Where do you get your clothes ___?|cleaned|clean|to clean
He needs to have his eyes ___.|tested|test|to test
I went to the hairdresser’s yesterday and ___.|had my hair cut|cut my hair myself|had cut my hair
They’re going to ___ a pool built.|have|be|make it
I’ll have my assistant ___ you.|call|to call|called
I got my brother ___ me.|to help|help|helped
She had her bag ___ on the bus.|stolen|stole|steal
Have you ___ your passport renewed yet?|had|have|having
To‘g‘ri gapni toping.|We’re having the kitchen redone.|We’re having redone the kitchen by them.|We’re have the kitchen redone.`,
'grammar-contrast-although-despite-whereas': `although / even though + gap; despite / in spite of + ot yoki -ing; however – yangi gap boshida; whereas – ikki narsani solishtirish.
___ it was raining, we went out.|Although|Despite|However
___ the rain, we went out.|Despite|Although|Even though
He passed the exam ___ not studying much.|despite|although|whereas
She is tall, ___ her sister is quite short.|whereas|despite|in spite of
The hotel was cheap. ___, it was very clean.|However|Although|Despite
In spite ___ the noise, she slept well.|of|to|from
___ he is rich, he lives simply.|Even though|Despite|In spite
Despite ___ tired, he kept working.|being|he was|was
Despite the ___ that it was late, nobody left.|fact|thing|reason
The food was good. It was a bit expensive, ___.|though|although|despite
Although I like him, ___ I don’t trust him. Ortiqcha so‘z bormi? To‘g‘ri variant:|Although I like him, I don’t trust him.|Although I like him, but I don’t trust him.|Although I like him, however I don’t trust him.
To‘g‘ri gapni toping.|In spite of feeling ill, she went to work.|In spite of she felt ill, she went to work.|In spite feeling ill, she went to work.`,
'grammar-needn-t-have-and-didn-t-need-to': `needn’t have + 3-shakl: qilingan, lekin keraksiz bo‘lgan ish. didn’t need to + fe’l: shart emas edi (odatda qilinmagan). needn’t + fe’l: hozir shart emas.
You ___ have cooked. We’ve already eaten.|needn’t|mustn’t|don’t need
I ___ to get up early, so I stayed in bed.|didn’t need|needn’t|mustn’t
You needn’t have ___ an umbrella. It didn’t rain.|taken|took|take
You ___ worry. Everything is fine.|needn’t|needn’t to|don’t need
She needn’t ___ bought milk; we had plenty.|have|had|has
We didn’t need to ___, so we saved the money.|pay|paid|have pay
You ___ for me, but thank you. It was kind of you to stay.|needn’t have waited|didn’t need wait|mustn’t have waited
Ann had a spare ticket, so I ___ one and saved £20.|didn’t need to buy|needn’t have bought|mustn’t buy
You ___ to come if you’re busy.|don’t need|needn’t|mustn’t
Taqiq bildiring: You ___ touch that wire. It’s dangerous!|mustn’t|needn’t|don’t need to
Thanks for the flowers, but you really ___ have.|needn’t|don’t need|mustn’t
To‘g‘ri gapni toping.|He needn’t have hurried; the train was late.|He needn’t to have hurried; the train was late.|He didn’t needed to hurry; the train was late.`,
'grammar-future-in-the-past': `O‘tmishdagi nuqtadan kelajakka qarash: was/were going to, would, was/were + -ing, was about to, was to.
I ___ call you, but I forgot.|was going to|am going to|will
She said she ___ be late.|would|will to|is
We were ___ to leave when the phone rang.|about|going|near
They ___ going to get married, but they changed their minds.|were|are|would
He promised he ___ help us.|would|will be|is
I didn’t know then that we ___ become best friends.|would|will|are
She was ___ the next morning, so she packed her bag.|leaving|leave|left to
The meeting ___ to start at nine, but it was cancelled.|was|would|has
Later he ___ to become president.|was|would|did
I ___ that jacket, but someone else took the last one.|was going to buy|am going to buy|would have bought it
I thought it was going to ___, so I took a coat.|rain|raining|rained
To‘g‘ri gapni toping.|We knew the journey would take hours.|We knew the journey will took hours.|We knew the journey would taking hours.`,
'grammar-ellipsis-and-substitution': `Takrordan qochish: so / not (I think so), do / did, one / ones, so do I / neither do I, to (I’d love to).
Is it going to rain? – I think ___.|so|it|yes that
I like coffee. – So ___ I.|do|am|like
I can’t swim. – Neither ___ I.|can|can’t|do
Which shoes do you want? – The red ___.|ones|one|them ones
Will they win? – I hope ___.|not|don’t|no
Would you like to come? – I’d love ___.|to|it to|to it
She works harder than I ___.|do|am|work do
He said he would call, but he ___.|didn’t|hasn’t call|wasn’t
I need a pen. Have you got ___?|one|it|ones
Some people agreed, but others ___.|didn’t|weren’t|not
Is she coming? – I’m afraid ___.|not|no|don’t
Eng tabiiy qisqartirish: “I have seen it and she has seen it too.”|I have seen it and so has she.|I have seen it and so she has seen.|I have seen it and so did she have.`,
'grammar-hedging': `Fikrni ehtiyotkor aytish: may, might, tend to, seem to, appear to, it is likely that, to some extent, generally.
Qaysi gap eng ehtiyotkor?|This may cause problems.|This always causes problems.|This will cause problems.
The results ___ to support this idea.|seem|must|are
Children ___ to learn faster than adults.|tend|always|may
It is ___ that prices will rise.|likely|probably|maybe
There ___ to be a link between the two.|appears|appear it|is appear
This is, to some ___, true.|extent|size|amount of
The data ___ that sleep affects memory.|suggest|prove for ever|are suggest
It could be ___ that schools need more funding.|argued|argue|arguing
We need more data, but the results are ___ linked to age.|possibly|definitely|undoubtedly
It is ___ believed that exercise improves mood.|generally|always must|certain
Ehtiyotkor qilib yozing: “Social media harms teenagers.”|Social media may harm some teenagers.|Social media harms all teenagers.|Social media certainly harms teenagers.
To‘g‘ri gapni toping.|This would seem to indicate a problem.|This would seems indicate a problem.|This would to seem indicate a problem.`,
'grammar-impersonal-passive-is-said-to': `It is said that he is rich = He is said to be rich. Oldinroq bo‘lgan ish: to have + 3-shakl; davom etayotgan ish: to be + -ing.
It ___ said that the house is haunted.|is|has|does
He is said ___ very rich.|to be|being|that he is
She is believed ___ the country last week.|to have left|to leave|leaving
The painting is thought ___ stolen in 1990.|to have been|to be being|having
They are reported ___ in a secret place now.|to be living|to have live|living to
It is expected ___ prices will fall.|that|to|for
The bridge is known ___ over 500 years old.|to be|that is|being
“People say that he works hard.” =|He is said to work hard.|He is said that he works hard.|He says to work hard.
“They think she was a spy.” =|She is thought to have been a spy.|She is thought to be a spy yesterday.|She was thinking to be a spy.
There ___ thought to be ten survivors.|are|is it|have
The company was ___ to be losing money.|rumoured|rumour|rumouring
To‘g‘ri gapni toping.|The suspect is alleged to have taken the money.|The suspect alleges to have been taken the money by.|It is alleged the suspect to have taken the money.`,
'grammar-conditional-inversion-had-i-were-i-to': `If tushib qoladi, yordamchi fe’l oldinga chiqadi: Should you need…, Were I you…, Were he to ask…, Had we known… Inkorda not egadan keyin turadi.
___ I known, I would have helped.|Had|If|Were
___ you need help, just call.|Should|Had|Were
___ I in your position, I’d resign.|Were|Had|Should
Were he ___ apologise, I would forgive him.|to|for|that
Had it ___ for you, we would have failed.|not been|been not|weren’t
Had she ___ earlier, she’d have met him.|arrived|arrive|arriving
Should the alarm ___, leave the building.|ring|rings|rang
“If they had asked” =|Had they asked|Had asked they|They had asked if
“If you should change your mind” =|Should you change your mind|Should change you your mind|Would you change your mind
Were the plan to fail, we ___ in trouble.|would be|will have been|had been
Inkorni to‘g‘ri toping.|Had we not left early, we’d have missed it.|Hadn’t we left early, we’d have missed it.|Not had we left early, we’d have missed it.
To‘g‘ri gapni toping.|Were it not for his help, I would be lost.|Weren’t it for his help, I would be lost.|Was it not for his help, I will be lost.`,
'grammar-fronting': `Ta’kid uchun gap bo‘lagi oldinga chiqadi. O‘rin-joy bo‘lagi va harakat fe’li bilan ot ega fe’ldan keyin keladi; olmosh ega bilan tartib o‘zgarmaydi.
On the hill ___ an old castle.|stood|it stood|did stand it
Here ___ the bus!|comes|come|is come
Here ___!|he comes|comes he|does he come
Down ___ the rain.|came|it came|did came
Strange ___ it may seem, I enjoyed it.|as|so|than
Ta’kidlang: “I can’t stand his attitude.”|His attitude I can’t stand.|His attitude can’t I stand.|Can’t stand his attitude I.
Attached ___ the documents you requested.|are|is|they are
So tired ___ that he fell asleep at once.|was he|he was being|did he
Such ___ the noise that we couldn’t talk.|was|it was|did
Try ___ he might, he couldn’t open it.|as|so|than
Among the guests ___ two ministers.|were|was|they were
To‘g‘ri gapni toping.|Away ran the thief.|Away ran he.|Away did the thief ran.`,
'grammar-nominalisation': `Fe’l yoki sifatni otga aylantirish: decide – decision, fail – failure, able – ability. Matn ixcham va rasmiyroq bo‘ladi.
After hours of discussion, the committee finally reached a ___.|decision|decidement|decide
The ___ of the engine caused the accident.|failure|failment|failing of
Her ___ to learn languages quickly impressed everyone.|ability|ableness|able
The rapid ___ of the city has led to housing problems.|growth|growment|grown
His ___ to answer the question made the police suspicious.|refusal|refusement|refuse
“They arrived late” → Their late ___|arrival|arrivement|arrive
The ___ of the law caused protests.|introduction|introduce|introducing it
There has been a sharp ___ in prices.|rise|raising|rose
“The team analysed the data.” → The team carried out an ___ of the data.|analysis|analyse|analytic
“Because he was absent…” → Because of his ___|absence|absentness|absent
Eng rasmiy variantni toping.|The destruction of the forest led to floods.|They destroyed the forest and so it flooded.|The forest got destroyed, then floods happened.
The ___ to act quickly is essential.|ability|able|ably`,
'grammar-advanced-relative-clauses-whereby-of-which': `Rasmiy uslubda predlog oldinda: to whom, in which. Shuningdek: most of whom, none of which, whereby (shu orqali), whose.
The person to ___ I spoke was helpful.|whom|who|that
The house in ___ we live is old.|which|that|where
She has three brothers, all of ___ are doctors.|whom|them|who
He made ten claims, none of ___ were true.|which|them|that
They have a system ___ staff can work from home.|whereby|which|whose
A company ___ profits have doubled is hiring.|whose|which|of which
He failed the test, ___ surprised everyone.|which|that|what
The speed at ___ it moves is amazing.|which|that|whom
There may come a time ___ we need this.|when|which|whereby which
Take ___ seat you like.|whichever|whoever|which that
Rasmiy variantni toping.|the colleague with whom I work|the colleague with who I work|the colleague with that I work
To‘g‘ri gapni toping.|He wrote two books, both of which I’ve read.|He wrote two books, both of them which I’ve read.|He wrote two books, both of that I’ve read.`,
'grammar-modal-verbs-advanced-meanings': `will – odatdagi yoki qaysar xatti-harakat; would – o‘tmishdagi odat; can – nazariy imkoniyat; may/might as well – boshqa yaxshi chora yo‘q; shall – rasmiy majburiyat.
He ___ sit for hours staring at the sea. (hozirgi odat)|will|shall|must
As a child, I ___ spend summers with my aunt.|would|will|may
The car ___ start. I’ve tried everything! (o‘tmish)|wouldn’t|mustn’t|shouldn’t
Winters here ___ be very cold. (ba’zan shunday bo‘ladi)|can|shall|need
There’s nothing on TV. We ___ as well go to bed.|might|must|will
The tenant ___ pay the rent monthly. (shartnoma)|shall|might|would
___ you succeed in all you do! (tilak)|May|Can|Shall
You ___ have told me! I’ve been waiting for hours. (ta’na)|might|must|will
How ___ you speak to me like that!|dare|need|ought
It’s strange that he ___ say that.|should|shall|ought
He may be old, ___ he’s very fit.|but|so|because
That ___ be Dad at the door. (ishonchli taxmin)|will|shall|dare`,
'grammar-discourse-markers': `Nutqni bog‘laydi: mind you (biroq), as for (…ga kelsak), by the way (aytgancha), in other words, having said that, after all.
___, did you call Anna? (mavzuni o‘zgartirish)|By the way|In other words|As a result
He’s rich. ___, he’s a millionaire.|In fact|On the other hand|By the way
___ the price, it’s very reasonable.|As for|Mind|After all
He’s often late. ___, he works hard. (biroq)|Having said that|In other words|For instance
It’s not free. ___, you have to pay.|In other words|By the way|Mind you
Don’t be hard on him. He’s only five, ___.|after all|as for|above all of
I’d like to visit many places, Japan ___.|in particular|as a result|on the contrary
Is it easy? – ___, it’s extremely difficult.|On the contrary|Similarly|Moreover
The roads were icy. ___, the match was cancelled.|Consequently|Nevertheless|Likewise
It was risky. ___, they went ahead.|Nevertheless|Therefore|For example
___, I’d like to thank you all. (yakunda)|To conclude|To begin with|By contrast
Suhbatda o‘ylab olish uchun qaysi biri tabiiy?|Well, let me see…|Furthermore, …|Notwithstanding, …`
};
