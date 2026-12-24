// IELTS: mock va practice testlar. Hamma matn, audio matni va savollar original, kitobdan ko'chirilmagan.
// Savol qatori: "_" bo'sh joy, "*" variantli (birinchi javob to'g'ri), "t" True/False/Not Given, "y" Yes/No/Not Given, "m" ro'yxatdan harf, "g" matn ichiga yoziladigan bo'sh joy (matnda "(1) ______"), ">" ko'rsatma.
// "#" dan keyin matndagi aynan shu dalil yoki "!" bilan boshlangan izoh.
window.ZA_EXAMS = window.ZA_EXAMS || {};
window.ZA_EXAMS.ielts = {
mock: {
listening: {min: 32, plays: 1, parts: [
{t: 'Harbour Community Kitchen', script: `W: Good morning, Harbour Community Kitchen, Janet speaking.
M: Oh, hello. I'd like to ask about your evening cooking classes. A friend of mine did one last year and loved it.
W: Lovely. Let me take a few details first. What's your name?
M: Peter Marlow. That's M, A, R, L, O, W.
W: Thank you, Mr Marlow. And do you mind if I ask what you do? We like to know who our students are.
M: Not at all. I used to be a driver, but these days I'm a nurse at the city hospital. That's why I need evening classes, really.
W: I see. Well, the course for beginners is called Simple Suppers. It runs for six weeks. The next one was going to start on the seventh of March, but the kitchen is being painted that week, so it now begins on the 14th of March.
M: That's fine. Is it still on Tuesdays?
W: It was Tuesdays last year. We've moved it to Thursday, because the teacher has another class.
M: Even better. And what time?
W: Doors open at half past six and the class itself begins at 6.45. We finish at about nine.
M: Good. How much is it?
W: The full price is ninety-five pounds, but if you book before the end of this month, it's only 85 pounds.
M: I'll do it today, then. Do I need to bring anything? A knife, an apron?
W: We have knives and aprons for everyone. Just bring a container, because there's always food to take home.
M: Great. I should say, I can't eat nuts. I'm allergic to them. Fish and milk are no problem.
W: Thank you for telling me. I'll make a note for the teacher. Will you be driving here?
M: Yes, probably.
W: Then don't try to park on Harbour Street, you'll get a ticket. There's a free car park behind the library, two minutes away.
M: Perfect.
W: And one more thing. In the final week we cook a three-course dinner, and every student can invite one friend to come and eat it.
M: Oh, I know exactly who to ask!`, q: `> Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.
_ Name: Peter ___|Marlow # Peter Marlow
_ Job: ___|nurse # I'm a nurse at the city hospital
_ Course begins on ___ March|14/14th/the 14th/fourteenth # it now begins on the 14th of March
_ Day of the class: ___|Thursday/Thursdays # We've moved it to Thursday
_ Class begins at ___|6.45/6:45/18.45/18:45/6.45 pm/6:45 pm # the class itself begins at 6.45
_ Price if booked this month: £___|85 # it's only 85 pounds
_ Students should bring a ___|container # Just bring a container
_ Peter is allergic to ___|nuts # I can't eat nuts
_ Free car park behind the ___|library # behind the library
_ In the final week each student can invite one ___|friend # every student can invite one friend`},
{t: 'Volunteering at Millfield City Farm', script: `W: Good morning, everybody, and welcome to Millfield City Farm. My name's Carol and I look after our volunteers. I'll keep this short, because I know you all want to meet the animals.
First, a little history. People often think the farm was started by the council, or by the school next door. In fact, it began when a group of neighbours cleaned up an empty piece of land in 1982 and put three chickens on it. We've grown a bit since then.
We're open to visitors every day except Monday. Entrance is free, and it always will be. Most of our money comes from the café, which is busy all year round. We do get some donations, and we sell a few eggs, but without the café we would have to close.
Now, what do we ask of you? We don't mind if you've never touched a sheep in your life. You don't have to be especially strong either. What matters is that you come when you say you will. Animals can't wait until you feel like getting up.
Please wear old clothes and strong boots. We'll give you gloves and a green jacket, so that visitors know who to ask for help. The jackets stay here at the end of the day, please. They have a habit of walking away.
And a word about safety. The most common accident here isn't a bite or a kick. It's people slipping on wet ground, so walk, don't run, even when the goats have escaped. And they will escape.
Right, let me tell you who does what, so that you know who to look for.
Tom is our oldest volunteer and he takes care of the vegetable garden. If you'd like to plant something, he's your man.
Aisha is in charge of school visits. She needs helpers on Wednesdays and Fridays, when we have up to sixty children here.
If you're good with your hands, talk to George. He repairs the fences and the old tractor, and he's always short of people.
Then there's Mei. She writes our newsletter and takes the photographs for the website, so smile when you see her.
And finally Ben, who feeds the animals first thing in the morning. He starts at half past six, and he says it's the best part of the day. I've never been awake to check.`, q: `> Choose the correct answer.
* Who started the farm?|People who lived nearby|The city council|A local school # it began when a group of neighbours cleaned up an empty piece of land
* Where does most of the farm's money come from?|The café|Entrance tickets|Selling eggs # Most of our money comes from the café
* What is most important in a volunteer?|Being reliable|Being strong|Having experience with animals # What matters is that you come when you say you will
* What must volunteers leave at the farm?|Their jackets|Their boots|Their gloves # The jackets stay here at the end of the day
* What is the most common accident at the farm?|Falling on wet ground|Being kicked|Being bitten # It's people slipping on wet ground
> What is each person responsible for? Choose the correct letter, A–G.
m Tom|E # he takes care of the vegetable garden
m Aisha|B # Aisha is in charge of school visits
m George|D # He repairs the fences and the old tractor
m Mei|G # She writes our newsletter and takes the photographs
m Ben|A # who feeds the animals first thing in the morning`, box: ['feeding the animals', 'groups of children', 'the café', 'repairs', 'growing vegetables', 'selling tickets', 'news and pictures']},
{t: 'A project on second-hand clothes', script: `T: Come in, both of you. So, Emma, Daniel, how is the project on second-hand clothes going?
W: Quite well, I think. We've done most of the reading, and we finished the survey last week.
T: Good. Remind me why you chose this topic. It wasn't on my list.
M: No. We were going to do something on supermarkets, but then Emma's sister opened a second-hand shop, and we started asking her questions. After that we couldn't stop.
T: That's the best kind of reason. And how did you find people for your survey?
W: We planned to do it online, but hardly anyone answered. So we stood outside the station for two mornings and asked people as they waited for the bus.
M: It was freezing, but we got a hundred and twenty answers.
T: Well done. What surprised you most?
M: I expected people to say they buy used clothes because they're cheap, or because it's better for the planet. Some did. But the most common answer was that they wanted something nobody else has.
W: Yes, they enjoy looking different. Price came second.
T: Interesting. Now, I read your first draft. The introduction is clear and I liked the graphs. My worry is the section on history. It's nearly half of the report!
W: Oh. Too long?
T: Much too long. Two paragraphs would be enough. Your own results are far more interesting than the history of trousers.
M: That was my section. I got a bit carried away.
T: It happens. What are you going to do next?
W: We thought we'd interview somebody from a charity shop, to hear the other side.
T: Do that first, before you change anything else, because it may change your conclusion.
M: OK. We'll ring them this afternoon.
T: Now, who's doing what for the presentation? You've only got ten minutes.
W: We talked about that. I'll do the introduction, because I'm less nervous at the start than Daniel is.
M: That's true. I'll explain the method, how we did the survey and so on.
T: And the results?
W: We'll do those together. There are a lot of numbers, so it's nicer with two voices.
T: Good idea. What about the slides?
M: I'll make those. I enjoy it, and Emma always uses too many colours.
W: Rude, but fair. And I'll answer the questions at the end.
T: Are you sure? Sometimes they're difficult.
W: I know, but I've read more than Daniel has. Sorry, Daniel.
M: No, no, please, take them all!`, q: `> Choose the correct answer.
* Why did the students choose this topic?|Someone in the family has a shop|It was on the tutor's list|They enjoy buying used clothes # Emma's sister opened a second-hand shop
* Where did they do their survey?|Near a bus stop|On the internet|Inside a shop # asked people as they waited for the bus
* What was the most common reason for buying used clothes?|To look different from others|To save money|To protect the environment # they wanted something nobody else has
* What does the tutor say about the draft?|One section is too long|The graphs are not clear|The introduction is weak # My worry is the section on history. It's nearly half of the report!
* What should the students do first?|Speak to someone at a charity shop|Rewrite the conclusion|Ask more people # Do that first, before you change anything else
> Who will do each part of the presentation? A = Emma, B = Daniel, C = both of them.
m introduction|A # I'll do the introduction
m method|B # I'll explain the method
m results|C # We'll do those together
m slides|B # I'll make those. I enjoy it
m questions|A # And I'll answer the questions at the end`, box: ['Emma', 'Daniel', 'both']},
{t: 'Seagrass: the forgotten forest', script: `M: Good afternoon. Today I'd like to talk about a plant that most people have swum over without noticing, and that is seagrass.
Let's start with what it is. Many people think it's a kind of seaweed, but it isn't. Seaweed has no real roots. Seagrass does, and it also produces flowers, just like plants on land. In fact its ancestors did live on land, and moved back into the sea around a hundred million years ago.
It grows in shallow water, because it needs light. If the water becomes dirty, less light gets through, and the plants die. So scientists often use seagrass as a sign of how healthy a coast is.
Why should we care about it? There are three main reasons.
First, it's a home. One hectare of seagrass can hold tens of thousands of fish. Many of them are very young, so biologists call these places nurseries. Larger animals depend on it too. A green turtle, for example, can eat around two kilos of it a day.
Second, seagrass protects us from storms. The leaves slow the waves down, and the roots hold the sand in place, so beaches disappear more slowly.
And third, and this is what has made seagrass famous recently, it stores carbon. It covers a tiny part of the sea floor, but it holds a surprisingly large share of the carbon that is buried in the ocean. And it can stay there for thousands of years, because there is very little oxygen in the mud, so dead leaves don't break down.
Unfortunately, we're losing it. In some countries, more than half has gone since the 1930s. There are several causes. Pollution from farms is one. Building harbours is another. But the one you can see most clearly from the air is damage from boats. When an anchor is pulled up, it leaves a hole that may take years to close.
So, can we bring it back? People have tried to move adult plants by hand, but this is slow and expensive. A newer method uses seeds. In one project in Wales, volunteers collected about a million of them, put them into small bags made of natural cloth, and tied the bags to a rope on the sea bed. The bags were filled with sand to keep them in place. After a year, new plants were growing on most of the site.
The biggest problem, strangely, turned out to be crabs. They cut the bags open and ate what was inside. The team now plants in winter, when crabs are less active.
Next week we'll look at how local people can be involved in projects like this one.`, q: `> Complete the notes. Write ONE WORD ONLY for each answer.
_ Unlike seaweed, seagrass has real roots and produces ___.|flowers # it also produces flowers
_ It grows in shallow water because it needs ___.|light # because it needs light
_ Areas with many young fish are called ___.|nurseries # biologists call these places nurseries
_ A green ___ can eat two kilos of seagrass a day.|turtle # A green turtle
_ The roots hold the ___, so beaches are protected.|sand # the roots hold the sand in place
_ Carbon stays in the mud because there is little ___.|oxygen # there is very little oxygen in the mud
_ Damage from ___ can be seen from the air.|boats # damage from boats
_ A newer method uses ___ instead of adult plants.|seeds # A newer method uses seeds
_ Small bags were tied to a ___ on the sea bed.|rope # tied the bags to a rope
_ The team now plants in ___ because of crabs.|winter # The team now plants in winter`}
]},
reading: {min: 60, parts: [
{t: 'Under the Umbrella', text: `Few objects are as ordinary as the umbrella. We buy it in a hurry, leave it on a train and forget it. Yet for most of its long life the umbrella was not ordinary at all, and it had little to do with rain.
The oldest umbrellas we know of were made more than three thousand years ago in Egypt and the Middle East, and their job was to keep off the sun. Pale skin was a sign that a person did not have to work outdoors, so shade was a luxury. In ancient Assyria only the king was allowed to have one. Pictures cut in stone show him walking under it while a servant holds the handle.
It was in China that the umbrella learned to deal with water. Craftsmen there covered paper with wax and oil, so that rain ran off it. They also gave the umbrella a frame that could be folded. A folding umbrella with metal joints was found in a tomb that is about two thousand years old, and its design is not so different from the one in your bag.
Europe was slow to follow. In ancient Rome women carried light sunshades, but after the fall of the empire the umbrella almost disappeared from the continent for a thousand years. People who had to go out in the rain wore heavy cloaks and hats. When umbrellas came back, in the sixteenth century, they arrived in Italy as a fashion for rich ladies. They were made of leather or silk, and could weigh several kilos.
In England, the man usually given credit for changing this is Jonas Hanway, a traveller and writer who began to carry an umbrella in London around 1750. At that time an Englishman with an umbrella was thought to be weak, or too poor to pay for a carriage. Boys threw rubbish at him. The drivers of carriages were the angriest of all. Rainy days were their best days, and they saw at once what would happen to their business if people could stay dry without them. One is even said to have tried to run Hanway over. He took no notice and carried his umbrella for about thirty years. By the time he died, in 1786, other men were doing the same.
These early models still had serious faults. Their frames were made of wood or whalebone, which cracked when it dried, and the oiled cloth stuck together. The answer came from an unexpected place. In 1852 Samuel Fox, who owned a steel wire factory in the north of England, designed a light steel frame. It is often said that he was looking for a way to use up wire left over from making women's skirts, though the story may not be true. What is certain is that his frames were strong and cheap, and that within a few years umbrellas were no longer only for the rich.
The next great step was a matter of size. In the 1920s Hans Haupt, a German engineer who had been injured in the war and walked with a stick, found it hard to manage a stick and a long umbrella at once. He designed one that could be made short enough to fit in a pocket. It went on sale under the name Knirps, and in Germany the word is still used for any folding umbrella.
Since then thousands of inventors have tried to improve the umbrella. There are models that close upside down, models with two layers that let the wind through, and even one that uses a stream of air instead of cloth. Most have failed to sell. An umbrella, it seems, has to be cheap, because its owner expects to lose it. In London alone, thousands are handed in to the transport lost property office every year, and only a small number of people come to ask for them back.`, q: `> Do these statements agree with the text? True, False or Not Given.
t The first umbrellas were used as protection from the sun.|True # their job was to keep off the sun
t In Assyria, rich families were allowed to own umbrellas.|False # only the king was allowed to have one
t Chinese umbrellas were sold to other countries in Asia.|Not Given # !Matnda Xitoy soyabonlari sotilgani haqida hech narsa yo'q.
t Umbrellas were rarely seen in Europe for many centuries after the Roman Empire.|True # the umbrella almost disappeared from the continent for a thousand years
t Hanway stopped using his umbrella because people laughed at him.|False # He took no notice and carried his umbrella for about thirty years
t Carriage drivers were afraid of losing customers.|True # they saw at once what would happen to their business
t Samuel Fox became the richest man in his town.|Not Given # !Foxning boyligi haqida ma'lumot berilmagan.
> Complete the notes. Write ONE WORD from the text for each answer.
_ China: paper was covered with oil and ___.|wax # covered paper with wax and oil
_ Italy, 16th century: umbrellas were made of silk or ___.|leather # They were made of leather or silk
_ Early frames: made of whalebone or ___.|wood # Their frames were made of wood or whalebone
_ 1852: Fox designed a frame made of ___.|steel # designed a light steel frame
_ 1920s: Haupt's umbrella could be carried in a ___.|pocket # short enough to fit in a pocket
_ One modern design uses ___ instead of cloth.|air # uses a stream of air instead of cloth`},
{t: 'Why Names Slip Away', letters: true, text: `You meet someone at a party. She tells you her name, her job and where she grew up. Ten minutes later you can remember that she is a baker from Leeds, but her name has gone. Almost everyone knows this feeling, and most people believe it means their memory is getting worse. Researchers who study memory think otherwise. Forgetting names, they say, tells us less about the person than about names.
In a well-known experiment, two groups of people were shown the same photographs of faces. One group was told that a man's surname was Baker. The other was told that he was a baker. Later, those who had learned the job remembered it far more often than those who had learned the name, although the word was exactly the same. A baker brings pictures to mind: bread, a white hat, an early morning. Mr Baker brings nothing. The name is a label, and nothing about the man's face explains why he has it.
There is a second difficulty. If you forget the word for a sofa, you can say couch instead, and nobody notices. With a name there is only one right answer. Psychologist Deborah Lane argues that this is why we feel the problem so strongly. We forget ordinary words just as often, she says, but we step around the hole without seeing it.
Attention matters as well. Marcus Oyelaran, who has studied conversations between strangers, believes that in many cases the name is never forgotten, because it was never learned. At the moment of meeting, people are busy with something else: how they look, whether to shake hands, what they are going to say next. When he asked people to repeat a name only thirty seconds after hearing it, almost a third could not do so. That, he points out, is too soon for forgetting.
Age does play a part, but perhaps not the one we fear. Older adults do have more moments when a name is on the tip of the tongue. Yet Ingrid Solheim, who has followed the same four hundred people for twenty years, found that most of these names come back within a day. The information is still there. It simply takes longer to reach it, in the same way that it takes longer to find a book in a large library than on a single shelf. Older people, after all, know many more names.
What can be done? The advice on which researchers agree is simple. Use the name aloud as soon as you hear it. Then make it mean something. It does not matter whether the link is sensible. If you meet a Rose, imagine her holding one. Lane suggests asking a question about the name itself, such as how it is spelled, because this gives the brain a few more seconds with it. Testing yourself also helps. Trying to recall a name after a minute, then after ten, does far more than repeating it twenty times in a row. And if all this fails, Oyelaran recommends honesty. In his studies, people who were asked to repeat their name were hardly ever offended. Most were relieved, because they had forgotten the other person's name too.`, box: ['Names have no substitute', 'A label without a picture', 'Practical ways to remember', 'Slower, but not lost', 'A common experience, wrongly explained', 'Not listening in the first place', 'How children learn names', 'The danger of bad memory'], q: `> Choose the correct heading (A–H) for each paragraph.
m Paragraph A|E # most people believe it means their memory is getting worse
m Paragraph B|B # The name is a label
m Paragraph C|A # With a name there is only one right answer
m Paragraph D|F # it was never learned
m Paragraph E|D # It simply takes longer to reach it
m Paragraph F|C # The advice on which researchers agree is simple
> Who has this idea or finding?
* Many names are not heard with enough attention.|Marcus Oyelaran|Deborah Lane|Ingrid Solheim # believes that in many cases the name is never forgotten, because it was never learned
* We do not notice when we forget other words.|Deborah Lane|Marcus Oyelaran|Ingrid Solheim # we step around the hole without seeing it
* Forgotten names usually return after a short time.|Ingrid Solheim|Deborah Lane|Marcus Oyelaran # most of these names come back within a day
* People do not mind being asked for their name again.|Marcus Oyelaran|Ingrid Solheim|Deborah Lane # people who were asked to repeat their name were hardly ever offended
> Complete the summary. Write ONE WORD from the text for each answer.
_ To remember a name, say it ___ immediately.|aloud # Use the name aloud as soon as you hear it
_ Connect it with something, even if the ___ is a strange one.|link # It does not matter whether the link is sensible
_ Ask how the name is ___.|spelled/spelt # such as how it is spelled
_ ___ yourself after one minute and again after ten.|Test/Testing # Testing yourself also helps`},
{t: 'The Trouble with Helpful Machines', text: `In 2009 an airliner flying over the Atlantic lost its speed readings for less than a minute. The autopilot did what it was designed to do: it switched itself off and gave the aircraft back to the pilots. They were experienced and well trained, but they had very rarely flown a plane by hand at that height. Within a few minutes a small problem had become a disaster. The accident is often described as a failure of technology. I would say it was something more uncomfortable. It was a failure that technology had been quietly preparing for years.
The psychologist Lisanne Bainbridge saw it coming. In a short paper published in 1983 she described what she called the ironies of automation. Engineers, she wrote, give machines the parts of a job that are easy to describe, and leave people with whatever remains. What remains is the difficult part. At the same time, because the machine now does the routine work, people lose the daily practice that once made them good at it. So we ask a person to do nothing for hours, and then to do something very hard, very quickly, with skills that have gone rusty.
Her paper was about factories and power stations, yet it reads as if it had been written about our own lives. Drivers who follow a satellite map arrive on time, but many could not draw the route afterwards. Doctors who used a program that marks suspicious areas on a scan became, in one study, less likely to find the areas which the program missed. None of these people are lazy. They are behaving in a perfectly reasonable way. When a tool is right ninety-nine times, checking it feels like a waste of effort, and it is exactly this feeling that makes the hundredth time so dangerous.
The usual answer is to demand better machines. If the autopilot had never failed, the argument goes, nobody would have needed the pilots. I find this unconvincing. No system meets every situation its makers imagined, still less those they did not. Moreover, the better a machine becomes, the less often its human partner has to act, and the worse he or she will be when that moment comes. Improvement does not solve the problem. It hides it.
Nor do I believe, as some writers do, that we should give our tools up. Flying is far safer than it was before autopilots, and I have no wish to return to paper maps. The question is not whether we use machines but how the work is shared. Some airlines now ask pilots to fly by hand for part of every trip, not because it is needed but because it is practice. Certain hospitals have doctors write down their own opinion before the computer shows its answer. Both ideas cost a little time. Managers tend to dislike them for that reason, and they are wrong to do so. The time is not lost. It is the price of having someone in the room who still knows what to do.
There is a lesson here for those of us who will never fly a plane. Each time we hand a task to a machine, we should ask a question that is almost never printed in the instructions: what will I slowly forget? Often the answer will not matter. I am happy to have forgotten how to wash clothes by hand. But some abilities, such as finding our way, doing simple sums or putting an argument into our own words, are worth keeping even when we no longer need them, because we use them to think. These we should practise on purpose, as others go to the gym, and for the same reason. Nobody lifts weights because the weights need to be moved.`, q: `> Choose the correct answer.
* What does the writer say about the 2009 accident?|Pilots had lost practice because of technology|The autopilot did not work as designed|The pilots had not been trained # they had very rarely flown a plane by hand at that height
* According to Bainbridge, which tasks are left to people?|The ones that are hard to describe|The ones that are dangerous|The ones that are routine # give machines the parts of a job that are easy to describe, and leave people with whatever remains
* Why does the writer mention doctors?|To show that good tools can make us less careful|To show that computers make many mistakes|To show that some workers are lazy # less likely to find the areas which the program missed
* What is the point of the example of the gym?|Some skills need exercise even if we do not need them|Machines have made people less healthy|Hard work should be given to machines # Nobody lifts weights because the weights need to be moved
> Do these statements agree with the views of the writer? Yes, No or Not Given.
y Bainbridge's ideas are still useful outside factories.|Yes # it reads as if it had been written about our own lives
y More reliable machines will remove the problem.|No # Improvement does not solve the problem. It hides it.
y We should stop using autopilots.|No # Nor do I believe, as some writers do, that we should give our tools up
y Airlines should pay pilots more for flying by hand.|Not Given # !Muallif uchuvchilarning maoshi haqida gapirmaydi.
y Managers are right to worry about lost time.|No # Managers tend to dislike them for that reason, and they are wrong to do so
> Complete the sentences. Write ONE WORD from the text for each answer.
_ The 2009 flight lost its ___ readings for a short time.|speed # lost its speed readings
_ Drivers with a satellite map often cannot draw the ___.|route # many could not draw the route afterwards
_ Some doctors must write their own ___ before they see the computer's answer.|opinion # write down their own opinion before the computer shows its answer
_ The writer is glad to have forgotten how to wash ___ by hand.|clothes # how to wash clothes by hand`}
]},
writing: {min: 60, tasks: [
{id: 'mock-ielts-1-task-1', t: 'IELTS Mock 1: Task 1', min: 150, about: '20 daqiqa', table: [['How people travelled to work in Norbury (%)', '1990', '2005', '2020'], ['Car', '58', '61', '43'], ['Bus', '25', '18', '15'], ['Bicycle', '6', '9', '24'], ['On foot', '11', '12', '18']], task: 'The table shows how people in the town of Norbury travelled to work in 1990, 2005 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.', sample: [`The table compares four ways of getting to work in the town of Norbury in 1990, 2005 and 2020.`, `Overall, the car was the most popular choice in all three years, but it lost a lot of ground after 2005. Cycling grew faster than anything else, while the bus became steadily less popular.`, `In 1990, 58% of people drove to work, and this rose slightly to 61% in 2005. Over the next fifteen years, however, the figure fell sharply to 43%. The share of people who took the bus went down in both periods, from a quarter of all workers at the start to 15% at the end.`, `The picture for the other two is quite different. Only 6% of people cycled in 1990, which made it the least common way to travel. By 2020 the figure was four times higher, at 24%, and the bicycle had overtaken the bus. Walking hardly changed between 1990 and 2005, at around 11 or 12%, but then climbed to 18%, so by the end of the period more people walked than took a bus.`]},
{id: 'mock-ielts-1-task-2', t: 'IELTS Mock 1: Task 2', min: 250, about: '40 daqiqa', task: 'In many countries, people are moving from villages to large cities. Some people think this is good for a country, while others believe it causes more problems than it solves. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.', sample: [`Every year millions of people leave a village for a city, usually because they want a better life. Some see this as a sign of progress, and others as a warning. I think the movement itself is healthy, but only if cities are ready for it.`, `It is easy to understand why some people welcome it. Cities offer jobs that simply don't exist in a village, and a person who earns more can also send money home. My own uncle moved to the capital to work as an electrician, and his salary paid for his sister's studies. Companies benefit as well, because they can find workers with different skills in one place. When schools, hospitals and businesses are close together, they are also cheaper to run.`, `On the other hand, the problems are real. When a city grows too quickly, rents go up, roads fill with traffic and new families end up living far from the centre in poor housing. The villages suffer too. It is usually the young who go, so the people who stay behind are often old, and sooner or later the local school closes. At that point even those who would like to stay have a reason to leave.`, `In my view, the answer is not to stop people from moving, which has never worked anyway. Governments should do two things at the same time. They should build homes and public transport before new people arrive, not ten years later. And they should give smaller towns good internet, decent schools and a hospital, so that moving becomes a choice and not the only option.`, `To sum up, cities do help a country to grow, but the price can be high for both the city and the village. With some planning, I believe that price can be much lower.`]}
]},
speaking: [
{p: 'Part 1', sec: 30, en: `Where do you live now?`, uz: 'Hozir qayerda yashaysiz?', s: [`I live in a small town about an hour from the capital. We've got a flat on the third floor, and from the kitchen you can see the mountains on a clear day. I moved there with my family when I was six, so it's the only place I really call home.`]},
{p: 'Part 1', sec: 30, en: `What do you like about your area?`, uz: 'Yashash joyingizning nimasi yoqadi?', s: [`I'd say the people. If I leave my keys at home, I can sit at the neighbour's place and she'll make me tea. It's quiet as well. The only thing I miss is a decent cinema.`]},
{p: 'Part 1', sec: 30, en: `Do you prefer to get up early or late?`, uz: 'Erta turishni yoqtirasizmi yoki kech?', s: [`Late, if I'm honest! But I've started getting up at six because the house is quiet then, and I can study without anyone asking me for something. At weekends I go back to my old habits and sleep until ten.`]},
{p: 'Part 1', sec: 30, en: `How often do you use public transport?`, uz: 'Jamoat transportidan qanchalik tez-tez foydalanasiz?', s: [`Almost every day. I take the bus to college, and it takes about twenty-five minutes. I don't mind it, because I listen to podcasts on the way. When it's crowded in the summer, though, I'd rather walk.`]},
{p: 'Part 2', sec: 120, prep: 60, title: 'Describe a person who taught you something useful.', en: `Part 2\nWho this person is\nWhat they taught you\nHow they taught you\nAnd explain why it was useful to you`, uz: `Sizga foydali narsa o'rgatgan odamni tasvirlang: u kim, nimani va qanday o'rgatgan, nega bu foydali bo'lgan.`, s: [`I'd like to talk about my grandfather, who taught me how to repair things. He wasn't a teacher or an engineer. He worked in a bakery all his life. But he couldn't stand throwing anything away, so his garage was full of old radios, clocks and bits of bicycles.`, `When I was about ten, the chain on my bike broke, and I asked my dad to buy me a new bike. My grandfather heard this and said, "Come with me." I thought he was going to fix it. Instead, he gave me the tools, sat down on a chair and told me to have a look at it. Every time I asked what to do, he answered with a question, like "What do you think this part is for?" It drove me mad! It took me the whole afternoon, and my hands were black, but in the end it worked.`, `After that I spent a lot of Saturdays there. We repaired a lamp, a kettle and once even a neighbour's sewing machine. Some things we broke completely, and he just laughed.`, `Why was it useful? Well, I do save money, because I can fix small things at home. But the bigger thing is that I'm not afraid of a problem any more. If something doesn't work, I don't panic. I take it apart, in my head at least, and look for the piece that's causing the trouble. I do the same when I study. He died three years ago, and I've still got his toolbox. I use it all the time.`]},
{p: 'Part 3', sec: 45, en: `Why do some people enjoy teaching others?`, uz: `Nega ba'zi odamlar boshqalarga o'rgatishni yoqtiradi?`, s: [`I think it's the moment when the other person finally gets it. You can see it in their face, and you feel you've done something real. Some people also like being needed, and there's nothing wrong with that. And you often understand a thing properly only when you have to explain it.`]},
{p: 'Part 3', sec: 60, en: `Can everything be learned online today?`, uz: `Bugun hamma narsani internetdan o'rgansa bo'ladimi?`, s: [`A lot of it can, yes. Languages, programming, history, even cooking, up to a point. But a video can't see what you're doing wrong. If you're learning to swim or play the violin, you need someone next to you who says, "No, lift your arm." There's also the question of discipline. I've started at least five online courses and finished one. So I'd use the internet for information and a real person for practice.`]},
{p: 'Part 3', sec: 60, en: `Should schools teach more practical skills?`, uz: `Maktablar ko'proq amaliy ko'nikma o'rgatishi kerakmi?`, s: [`Yes, I think so, though not instead of the usual subjects. I left school knowing the dates of a lot of battles, but I had no idea how a bank loan works or how to cook anything except eggs. A couple of hours a week would be enough. The problem is time, because teachers already say their programme is too full. So something would have to go, and nobody ever agrees on what.`]},
{p: 'Part 3', sec: 60, en: `Do young people still learn from older people as much as they used to?`, uz: `Yoshlar kattalardan avvalgidek ko'p o'rganadimi?`, s: [`Probably less than before. In the past, if you wanted to know how to do something, you asked your parents. Now you look it up. In some ways it even goes in the other direction, because I had to teach my mum how to use her phone. But older people still know things you can't search for, like how to get through a hard year or how to deal with difficult people. I just think we have to ask them, because they won't always offer.`]}
]
},
practice: [
{id: 'ielts-l1', skill: 'listening', t: 'Listening Part 1: renting a bicycle', parts: [{t: 'City Bikes', script: `W: City Bikes, good afternoon. How can I help?
M: Hi. I'd like to hire two bikes for this weekend, for me and my daughter.
W: No problem. Which day do you need them?
M: We were thinking of Saturday, but I see it's going to rain, so let's say Sunday.
W: Sunday it is. Half a day or the whole day?
M: The whole day, please.
W: That's 18 pounds for an adult and ten for a child. How old is your daughter?
M: She's eleven.
W: Then she pays the child's price. And how tall is she? I need it for the size of the bike.
M: She's about 140 centimetres.
W: Good, that'll be a small frame. Helmets are free, and so are locks. If you'd like a basket, that's two pounds extra.
M: Yes, one basket, please. We're taking a picnic.
W: Where are you planning to go?
M: Along the river to the castle, if it isn't too far.
W: It's about nine miles there. It's a nice ride, but be careful near the old bridge. The path is closed there, so you have to use the road for a few minutes.
M: Thanks for telling me. When do we have to be back?
W: We close at six on weekdays, but on Sundays it's half past five.
M: OK. How do I pay?
W: You can pay when you arrive, but by card only. We don't take cash any more. And please bring your passport or another document. We keep a copy until you return the bikes.
M: Fine. The name is Turner. T, U, R, N, E, R.
W: Thank you, Mr Turner. We're on Mill Lane, next to the post office. Everybody looks for us at the station, because that's where we used to be.
M: Good to know. See you on Sunday!`, q: `> Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.
_ Day: ___|Sunday # Sunday it is
_ Price for an adult: £___|18 # That's 18 pounds for an adult
_ Daughter's height: ___ cm|140 # She's about 140 centimetres
_ Extra: one ___|basket # one basket, please
_ They want to ride to the ___.|castle # Along the river to the castle
_ The path is closed near the old ___.|bridge # be careful near the old bridge
_ Bikes must be back on Sunday at ___.|5.30/5:30/17.30/17:30/half past five # on Sundays it's half past five
_ Payment: by ___ only|card # by card only
_ Bring a ___ or another document.|passport # please bring your passport
_ The shop is next to the ___ office.|post # next to the post office`}]},
{id: 'ielts-l2', skill: 'listening', t: 'Listening Part 4: the history of tea bags', parts: [{t: 'A happy accident', script: `W: Today, a short history of something you may have used this morning, the tea bag.
The usual story takes us to New York in 1908 and a tea seller called Thomas Sullivan. He wanted to send samples of his tea to customers. Metal tins were expensive, so to save money he put the tea in small bags made of silk. He expected people to open the bags. Instead, they dropped them straight into hot water, and then they wrote to him to order more.
It's a nice story, but it probably isn't the whole truth. Seven years earlier, two women in Milwaukee, Roberta Lawson and Mary McLaren, had asked for a patent for a tea leaf holder made of cotton. Their problem was waste. If you made a whole pot, you had to throw away whatever you didn't drink. With their holder, you could make a single cup.
The early bags had a weakness. They were closed with glue, and you could taste it. In the 1930s an American company replaced it with heat, and at about the same time bags began to be made from paper, which was far cheaper. The paper contained fibres from a plant related to the banana, which kept it strong when wet.
The British, who drink more tea than almost anyone, were not impressed. They thought tea bags were lazy. During the Second World War tea was limited, and there was little interest in new ways of using it. It was only in 1953 that the company Tetley began to sell bags in Britain. At first sales were slow. What changed people's minds was not the taste but the cleaning. With a tea bag there were no wet leaves in the sink. By the end of the century, more than ninety per cent of the tea in British homes was made with bags.
Shapes have changed too. The first bags were square, then came round ones, and in the 1990s the pyramid. Companies say that a pyramid gives the leaves more space, so the flavour is better.
The latest question is about plastic. Many bags contain a small amount of it, to keep them closed, and it does not disappear in the garden. Several companies have now moved to a material made from corn. So the tea bag, which began as a way to save money, is now being redesigned to save the soil.`, q: `> Complete the notes. Write ONE WORD ONLY for each answer.
_ Sullivan's first bags were made of ___.|silk # small bags made of silk
_ Lawson and McLaren's holder was made of ___.|cotton # a tea leaf holder made of cotton
_ They wanted to reduce ___.|waste # Their problem was waste
_ Early bags tasted of ___.|glue # They were closed with glue, and you could taste it
_ Later, bags were closed with ___.|heat # replaced it with heat
_ Paper bags contained fibres from a relative of the ___.|banana # a plant related to the banana
_ The British thought tea bags were ___.|lazy # They thought tea bags were lazy
_ People began to like them because ___ was easier.|cleaning # not the taste but the cleaning
_ In the 1990s bags in the shape of a ___ appeared.|pyramid # in the 1990s the pyramid
_ Some companies now use a material made from ___.|corn # a material made from corn`}]},
{id: 'ielts-r1', skill: 'reading', t: 'Reading: The Night Shift of the City', min: 20, parts: [{t: 'The Night Shift of the City', text: `When the last trains stop, a different city wakes up. Bakers light their ovens, cleaners cross empty offices and nurses begin the longest part of their day. In Britain alone about one worker in nine regularly works at night, and the number has been growing for years. Until recently, however, city planners had very little to say about them. Maps of public transport, opening hours and even street lighting were designed around people who work from nine to five.
The port city of Haverdam decided to try something new. In 2014 it turned the post of night mayor into a real job. The night mayor is an independent person who speaks for those who live and work after dark. Joost Verhagen, who held the post at the time, had spent years organising clubs. Many people expected him to fight for louder parties. He surprised them by talking about toilets, street lights and polite staff. One of his best-known ideas concerned closing times. When all bars closed at the same hour, thousands of people came out into the streets together, and there was trouble. Some clubs outside the centre were therefore given permission to stay open for twenty-four hours. Visitors went home a few at a time, and complaints about noise fell.
More than forty cities have since created a similar post, though the details differ. In London the job was paid by the mayor's office. In some American cities it belongs to the police or to the department of business. Critics say that a night mayor without a budget can do little except talk. Supporters answer that talking is exactly what was missing. Residents, bar owners and the police had been writing angry letters to each other for years, but they had never sat at one table.
Most night workers, of course, have nothing to do with music. Studies in several countries have shown that people who work nights for many years are more likely to suffer from heart disease and poor sleep. Part of the problem is biological and cannot be solved by a mayor. But part of it is simply practical. A nurse who finishes at five may wait an hour for a bus. A cleaner may find nothing to eat except crisps from a machine. Small changes can make a real difference. One hospital in Denmark installed special lights that become warmer towards morning, and its staff reported sleeping better at home.
There is also an economic argument. A building that is used only in the day is empty for more than half of its life. In Seoul, buses that run through the night follow routes which were planned by studying millions of late mobile phone calls. The city discovered where people actually were at two in the morning, rather than where officials imagined they were. Within a year the buses were full.
Not everyone is pleased. Some doctors worry that a city which never closes will push even more people into night work. People who live above busy streets have a simpler wish, which is to sleep. A good night policy, then, is not one that keeps everything open. It is one that remembers the night has citizens too, and that some of them are in bed.`, q: `> Do these statements agree with the text? True, False or Not Given.
t The number of night workers in Britain is falling.|False # the number has been growing for years
t Before he became night mayor, Verhagen worked in the club business.|True # had spent years organising clubs
t Verhagen's main goal was to make parties louder.|False # He surprised them by talking about toilets, street lights and polite staff
t The night mayor of Haverdam earned more than the day mayor.|Not Given # !Maosh haqida hech narsa aytilmagan.
t Complaints about noise fell after some clubs could stay open all night.|True # complaints about noise fell
> Complete the sentences. Write ONE WORD from the text for each answer.
_ Critics say that a night mayor needs a ___.|budget # a night mayor without a budget can do little except talk
_ Long-term night work may lead to ___ disease.|heart # more likely to suffer from heart disease
_ A Danish hospital installed special ___ for its staff.|lights # installed special lights
_ Seoul planned its night buses with the help of mobile phone ___.|calls # studying millions of late mobile phone calls
> Choose the correct answer.
* What is the writer's main point?|A night policy should serve both workers and sleepers|Cities should stay open all night|Night work should be stopped # It is one that remembers the night has citizens too`}]},
{id: 'ielts-r2', skill: 'reading', t: 'Reading: Paper Maps, Digital Minds', min: 20, parts: [{t: 'Paper Maps, Digital Minds', letters: true, text: `For most of history, a map was a rare thing. It took years to make, belonged to kings and captains, and was sometimes kept as a state secret. Today nearly everyone carries one, and it is updated every few seconds. It seems obvious that we must be better at finding our way than any people before us. Yet the evidence points in the opposite direction.
Our brains build maps of their own. In the 1970s scientists found cells in the brains of rats that became active only when the animal was in a particular place. Later work showed that humans have them too, in an area called the hippocampus. When we explore a new town, these cells slowly join streets and corners into a picture we can use from any direction. The process needs effort, and small mistakes are part of it.
The most famous proof comes from London. To get a licence, drivers of the city's black taxis must learn around twenty-five thousand streets by heart, which usually takes three or four years. Brain scans have shown that part of the hippocampus is larger in these drivers than in other people, and that it grows during the training. Those who begin the course and give up do not show the same change. It is the learning, not the driving, that makes the difference.
A phone asks nothing of this kind. It turns a journey into a list of orders: left, right, straight on. In a Japanese experiment, people walked through a town with a phone, with a paper map or after being shown the way once. Those with phones walked further, stopped more often and later drew poorer maps of where they had been. Following an arrow, it seems, is not the same as knowing a place.
Should we be worried? Some researchers point out that the hippocampus is also one of the first areas to suffer in old age, and wonder whether using it more might protect it. So far nobody has proved this. What can be said is that the ability does not disappear for ever. When people switch the phone off, even for short trips, their sense of direction improves within weeks.
Nobody needs to throw the phone away. Look at the whole route before you leave, and try to keep it in your head. Turn the sound off. Come home by a different street. Getting slightly lost, in a safe place and with time to spare, may be one of the healthiest things you can do for your mind.`, box: ['Simple habits to try', 'Following is not learning', 'What training does to the brain', 'From secret to everyday object', 'How the mind draws a place', 'An open question, but some good news', 'Why taxis are disappearing', 'The best phone for travellers'], q: `> Choose the correct heading (A–H) for each paragraph.
m Paragraph A|D # sometimes kept as a state secret
m Paragraph B|E # Our brains build maps of their own
m Paragraph C|C # it grows during the training
m Paragraph D|B # Following an arrow, it seems, is not the same as knowing a place
m Paragraph E|F # So far nobody has proved this
m Paragraph F|A # Come home by a different street
> Complete the sentences. Write ONE WORD OR A NUMBER from the text for each answer.
_ The first place cells were found in ___.|rats # cells in the brains of rats
_ London taxi drivers must learn about 25,000 ___.|streets # twenty-five thousand streets by heart
_ In Japan, people with phones drew ___ maps than the others.|poorer # later drew poorer maps
_ Without a phone, a sense of direction gets better within ___.|weeks # improves within weeks`}]},
{id: 'ielts-w1', skill: 'writing', t: 'Writing Task 1: bar chart', tasks: [{id: 'practice-ielts-task-1', t: 'IELTS Practice: Task 1', min: 150, about: '20 daqiqa', bars: {title: 'Hours a week spent on free-time activities, by age', sets: ['16–24', '65+'], rows: [['Watching TV', 9, 24], ['Gaming', 11, 2], ['Reading', 3, 8], ['Sport', 5, 3]]}, task: 'The chart shows how many hours a week two age groups spend on four free-time activities. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.', sample: [`The bar chart shows how much time people aged 16 to 24 and people over 65 spend on four free-time activities in a week.`, `Overall, older people spend far more time watching television than on anything else, while younger people divide their time between gaming and TV. Sport is not very popular with either group.`, `The biggest difference is in television. People over 65 watch it for 24 hours a week, which is almost three times as much as the younger group, at 9 hours. They also read more, with 8 hours a week compared with only 3 for young people.`, `Gaming shows the opposite pattern. It is the favourite activity of the younger group, who play for about 11 hours a week, but it takes up just 2 hours for people over 65. Young people are a little more active as well. They spend 5 hours a week on sport, two hours more than the older group.`, `If we add the figures together, the older group has 37 hours of these activities a week and the younger one 28, so people over 65 seem to have more free time.`]}]},
{id: 'ielts-w2', skill: 'writing', t: 'Writing Task 2: agree or disagree', tasks: [{id: 'practice-ielts-task-2', t: 'IELTS Practice: Task 2', min: 250, about: '40 daqiqa', task: 'Some people believe that children should not be given homework. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.', sample: [`Few things cause as many arguments at home as homework. Some parents would like to see it disappear completely. I agree that young children get too much of it, but I don't think that a total ban would help older students.`, `For children in primary school, I am mostly on the side of the parents. A child of eight has already spent five or six hours in class. What that child needs in the afternoon is to run around, talk to the family and go to bed on time. My younger brother used to sit over his maths until nine in the evening, and by then he was not learning anything. He was just copying numbers so that he could stop. Reading together for twenty minutes would have done him far more good.`, `With teenagers, however, the situation is different. Sooner or later they will have to study alone, at university or at work, and nobody learns to do that in a single day. Homework gives them a chance to plan their time and to find out what they don't understand. In a class of thirty, it is easy to nod and stay silent. In front of an empty page, it is not.`, `What matters most, in my opinion, is the kind of work. Copying ten exercises from a book is a waste of an evening. Preparing a short talk, interviewing a grandparent or correcting your own mistakes is not. Teachers should also check what they set, because students quickly notice when nobody reads it.`, `In short, I would remove homework for the youngest pupils and keep it, in smaller and more interesting pieces, for the rest. The question is not really whether children should have homework, but whether it is worth their time.`]}]},
{id: 'ielts-s1', skill: 'speaking', t: 'Speaking: Part 1, 2 va 3', speaking: [
{p: 'Part 1', sec: 30, en: `Do you work or are you a student?`, uz: 'Ishlaysizmi yoki o‘qiysizmi?', s: [`I'm a student. I'm in my second year, and I'm studying economics. I also help in my uncle's shop on Saturdays, so I suppose I do a bit of both.`]},
{p: 'Part 1', sec: 30, en: `What kind of music do you listen to?`, uz: 'Qanday musiqa tinglaysiz?', s: [`It depends on what I'm doing. When I study, I need something without words, usually piano. In the car it's my dad who chooses, so I know an awful lot of songs from the eighties.`]},
{p: 'Part 1', sec: 30, en: `Did you enjoy cooking as a child?`, uz: 'Bolaligingizda ovqat pishirishni yoqtirarmidingiz?', s: [`I enjoyed eating! My grandmother let me help with the bread, but I think I ate more dough than I baked. I only really started cooking when I moved away from home and got tired of pasta.`]},
{p: 'Part 2', sec: 120, prep: 60, title: 'Describe a place near water that you enjoyed visiting.', en: `Part 2\nWhere it is\nWho you went with\nWhat you did there\nAnd explain why you enjoyed it`, uz: 'Suv bo‘yidagi sizga yoqqan joyni tasvirlang: qayerda, kim bilan borgansiz, nima qilgansiz, nega yoqqan.', s: [`The place I want to describe is a lake in the mountains, about two hours from my city. It isn't a famous one. I couldn't even find it on the map at first.`, `I went there last summer with three friends from university. We'd just finished our exams and we were all exhausted. One of them, Timur, said his family used to camp there, so we borrowed a car, bought some bread and tomatoes, and left at five in the morning.`, `When we got there, there was nobody around, just a man with two horses. The water was so clear that you could count the stones at the bottom. It was also freezing. We'd planned to swim, but I lasted about ten seconds. So we mostly sat on the rocks, cooked potatoes in the fire and talked. In the afternoon it rained, and all four of us sat in the car and laughed at Timur, who had promised perfect weather.`, `I think I enjoyed it so much because there was no signal. Nobody could check their phone, so we actually listened to each other. It was also the first trip I'd organised without my parents, and even the small disasters felt like part of the fun. We've said we'll go back every year. I hope we do, because next year we'll all be working and it won't be so easy to find a free day.`]},
{p: 'Part 3', sec: 45, en: `Why do people like being near water?`, uz: 'Nega odamlar suv yaqinida bo‘lishni yoqtiradi?', s: [`I think it slows us down. The sound is regular, there's a lot of open space, and nobody is asking you for anything. For children it's simply fun. And in a hot country like mine, there's a very practical reason as well: it's cooler.`]},
{p: 'Part 3', sec: 60, en: `Does tourism do more harm than good to natural places?`, uz: 'Turizm tabiatga foydadan ko‘ra ko‘proq zarar keltiradimi?', s: [`It can do both. If a thousand people a day walk around a small lake and leave their bottles there, it won't be beautiful for long. On the other hand, when a village earns money from visitors, people have a reason to look after the place. So I'd limit the number of visitors and make sure the money stays local. The worst thing is a big hotel that belongs to someone far away.`]},
{p: 'Part 3', sec: 60, en: `How could cities bring people closer to nature?`, uz: 'Shaharlar odamlarni tabiatga qanday yaqinlashtirishi mumkin?', s: [`It doesn't have to be expensive. A row of trees changes a street completely, especially in the summer. I'd also like to see small parks that you can reach on foot, not one huge park on the other side of the city. In my area they turned an old car park into a garden, and now it's full of grandparents and children every evening. Before, it was just cars.`]}
]}
]
};
