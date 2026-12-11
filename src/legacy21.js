
const STAGES=[{n:1,name:"첫걸음",sub:"기본 생활 회화"},{n:2,name:"일상 대화",sub:"경험과 계획 말하기"},{n:3,name:"생각 말하기",sub:"의견과 직장 회화"}];
const LEVEL=["beginner (CEFR A2)","pre-intermediate (CEFR A2-B1)","intermediate (CEFR B1)"];
const DAYS=[
{t:"자기소개",e:"Introducing yourself",
 p:[["Nice to meet you. I'm ___.","만나서 반가워요. 저는 ___예요."],["I'm from ___.","저는 ___ 출신이에요."],["I work at ___.","저는 ___에서 일해요."]],
 s:[["Hi, nice to meet you. I'm Minji.","안녕하세요, 만나서 반가워요. 저는 민지예요."],["I'm from Seoul, Korea.","저는 한국 서울에서 왔어요."],["I work at a design company.","저는 디자인 회사에서 일해요."],["What do you do for a living?","무슨 일 하세요?"],["It was nice talking to you.","이야기 나눠서 즐거웠어요."]],
 r:{k:"모임에서 처음 만난 Alex와 인사하고 자기소개하기",w:"Alex",l:[["p","Hi, I don't think we've met. I'm Alex."],["m","Hi Alex, nice to meet you. I'm Minji.","안녕하세요 Alex, 만나서 반가워요. 저는 민지예요."],["p","Nice to meet you too. Where are you from?"],["m","I'm from Seoul. How about you?","서울에서 왔어요. 당신은요?"],["p","I'm from Toronto. What do you do?"],["m","I work at a design company.","디자인 회사에서 일해요."]]},
 a:{k:"서울의 모임에서 처음 만난 캐나다인과 자유롭게 자기소개를 나눠요.",s:"You are Alex, a friendly Canadian who just moved to Seoul, meeting the learner for the first time at a casual meetup. Ask about their name, job and hobbies, and share a little about yourself.",o:"Hi there! I'm Alex. I just moved to Seoul. What's your name?"}},
{t:"카페 주문",e:"Ordering coffee",
 p:[["Can I get ___, please?","___ 주시겠어요?"],["I'll have ___.","___로 할게요."],["Could you make it ___?","___로 해 주실 수 있나요?"]],
 s:[["Can I get an iced americano, please?","아이스 아메리카노 한 잔 주시겠어요?"],["I'll have a medium latte.","라떼 미디엄 사이즈로 할게요."],["Could you make it with oat milk?","귀리 우유로 해 주실 수 있나요?"],["It's to go, please.","포장해 주세요."],["Can I pay by card?","카드로 계산해도 되나요?"]],
 r:{k:"카페 직원에게 음료 주문하기",w:"Barista",l:[["p","Hi, what can I get for you?"],["m","Can I get an iced americano, please?","아이스 아메리카노 한 잔 주시겠어요?"],["p","Sure. What size would you like?"],["m","I'll have a medium, please.","미디엄으로 할게요."],["p","For here or to go?"],["m","To go, please. Can I pay by card?","포장이요. 카드로 계산해도 되나요?"]]},
 a:{k:"뉴욕의 붐비는 카페에서 바리스타에게 주문해요. 사이즈, 우유, 디저트도 이야기해요.",s:"You are a barista at a busy coffee shop in New York. Take the learner's order, ask about size and milk, ask if it's for here or to go, and suggest a pastry.",o:"Good morning! What can I get started for you today?"}},
{t:"길 묻기",e:"Asking for directions",
 p:[["Excuse me, how do I get to ___?","실례지만, ___에 어떻게 가나요?"],["Is it far from here?","여기서 먼가요?"],["Go straight and turn ___.","직진하다가 ___로 도세요."]],
 s:[["Excuse me, how do I get to the subway station?","실례합니다, 지하철역에 어떻게 가나요?"],["Is it within walking distance?","걸어갈 수 있는 거리인가요?"],["Go straight and turn left at the corner.","직진하다가 모퉁이에서 왼쪽으로 도세요."],["It's next to the bank.","은행 옆에 있어요."],["Thank you so much for your help.","도와주셔서 정말 고마워요."]],
 r:{k:"낯선 도시에서 지나가는 사람에게 지하철역 가는 길 묻기",w:"Passerby",l:[["m","Excuse me, how do I get to the subway station?","실례합니다, 지하철역에 어떻게 가나요?"],["p","Oh, it's not far. Go straight for two blocks."],["m","Two blocks? And then?","두 블록이요? 그다음에는요?"],["p","Turn right at the coffee shop. It's next to the bank."],["m","Is it within walking distance?","걸어갈 수 있는 거리인가요?"],["p","Yes, about five minutes on foot."],["m","Thank you so much for your help.","도와주셔서 정말 고마워요."]]},
 a:{k:"런던에서 길을 잃었어요. 현지인에게 길을 묻고 어디에 가는지도 이야기해요.",s:"You are a friendly local in London. The learner is lost. Give simple directions using landmarks, and ask where they're going and why.",o:"You look a little lost. Can I help you find something?"}},
{t:"쇼핑",e:"Shopping for clothes",
 p:[["I'm looking for ___.","___를 찾고 있어요."],["Do you have this in ___?","이거 ___로 있나요?"],["How much is ___?","___는 얼마예요?"]],
 s:[["I'm just looking, thanks.","그냥 구경하는 중이에요, 고마워요."],["I'm looking for a warm winter jacket.","따뜻한 겨울 재킷을 찾고 있어요."],["Do you have this in a smaller size?","이거 더 작은 사이즈로 있나요?"],["Can I try it on?","입어 봐도 되나요?"],["How much is it with the discount?","할인하면 얼마예요?"]],
 r:{k:"옷 가게에서 겨울 재킷 고르기",w:"Clerk",l:[["p","Hi, are you looking for anything special today?"],["m","Yes, I'm looking for a warm winter jacket.","네, 따뜻한 겨울 재킷을 찾고 있어요."],["p","How about this one? It's very popular."],["m","It looks nice. Can I try it on?","멋지네요. 입어 봐도 되나요?"],["p","Of course. The fitting room is over there."],["m","Do you have this in a smaller size?","이거 더 작은 사이즈로 있나요?"]]},
 a:{k:"옷 가게 직원과 사이즈, 색깔, 가격, 세일에 대해 이야기해요.",s:"You are a friendly clerk in a clothing store. Help the learner find something, talk about size, color and price, and mention a sale.",o:"Hi! Welcome in. Are you shopping for anything in particular?"}},
{t:"약속 잡기",e:"Making plans",
 p:[["Are you free on ___?","___에 시간 있어요?"],["How about ___?","___ 어때요?"],["Let's meet at ___.","___에서 만나요."]],
 s:[["Are you free this Saturday?","이번 토요일에 시간 있어요?"],["How about having lunch together?","같이 점심 먹는 거 어때요?"],["Let's meet at the station at noon.","정오에 역에서 만나요."],["Sorry, I already have plans.","미안해요, 이미 약속이 있어요."],["Can we make it a little later?","조금 더 늦게 해도 될까요?"]],
 r:{k:"친구 Sam과 주말 점심 약속 잡기",w:"Sam",l:[["m","Hey Sam, are you free this Saturday?","Sam, 이번 토요일에 시간 있어?"],["p","Saturday? I'm busy in the morning, but free after that."],["m","How about having lunch together?","같이 점심 먹는 거 어때?"],["p","Sounds great. What time?"],["m","Let's meet at the station at one.","1시에 역에서 만나자."],["p","Perfect. See you then!"]]},
 a:{k:"친구와 주말 약속을 잡아요. 서로 일정이 안 맞는 부분을 조율해요.",s:"You are Sam, the learner's friend. Try to make weekend plans together. You have a couple of schedule conflicts, so negotiate a time, place and activity.",o:"Hey! It's been a while. Do you want to hang out this weekend?"}},
{t:"식당",e:"At a restaurant",
 p:[["A table for ___, please.","___명 자리 부탁해요."],["What do you recommend?","뭘 추천하세요?"],["Could we get the check, please?","계산서 주시겠어요?"]],
 s:[["A table for two, please.","두 명 자리 부탁해요."],["What do you recommend?","뭘 추천하세요?"],["I'm allergic to peanuts.","저는 땅콩 알레르기가 있어요."],["Could we get some more water?","물 좀 더 주실 수 있나요?"],["Could we get the check, please?","계산서 주시겠어요?"]],
 r:{k:"식당에서 자리 잡고 추천 메뉴 주문하기",w:"Server",l:[["p","Good evening. How many people?"],["m","A table for two, please.","두 명이요."],["p","Right this way. Are you ready to order?"],["m","Not yet. What do you recommend?","아직이요. 뭘 추천하세요?"],["p","The grilled salmon is very popular."],["m","Great, I'll have that. I'm allergic to peanuts.","좋아요, 그걸로 할게요. 저는 땅콩 알레르기가 있어요."]]},
 a:{k:"미국 식당에서 자리에 앉고, 메뉴를 묻고, 주문하고, 계산까지 해요.",s:"You are a server at a casual American restaurant. Seat the learner, explain a few menu items, take the order, handle one special request, and bring the check when asked.",o:"Good evening, welcome! Just one tonight, or are you waiting for someone?"}},
{t:"하루 일과",e:"Daily routine",
 p:[["I usually ___.","저는 보통 ___해요."],["After that, I ___.","그다음에 ___해요."],["On weekends, I ___.","주말에는 ___해요."]],
 s:[["I usually get up at seven.","저는 보통 7시에 일어나요."],["I take the subway to work.","지하철 타고 출근해요."],["After work, I go to the gym.","퇴근 후에 헬스장에 가요."],["I go to bed around midnight.","자정쯤 자요."],["On weekends, I like to sleep in.","주말에는 늦잠 자는 걸 좋아해요."]],
 r:{k:"동료 Jordan에게 내 하루 일과 설명하기",w:"Jordan",l:[["p","You always look so energetic. What's your daily routine?"],["m","I usually get up at seven.","보통 7시에 일어나요."],["p","That's early! How do you get to work?"],["m","I take the subway to work.","지하철 타고 출근해요."],["p","And what do you do after work?"],["m","After work, I go to the gym.","퇴근 후에 헬스장에 가요."]]},
 a:{k:"호기심 많은 동료에게 아침부터 밤, 주말까지 내 일과를 자세히 이야기해요.",s:"You are Jordan, a curious coworker. Ask about the learner's daily routine in detail: morning, commute, work, evening and weekends. Briefly share your own routine too.",o:"Morning! You're here early. What does a normal day look like for you?"}},
{t:"취미",e:"Talking about hobbies",
 p:[["What do you do in your free time?","시간 날 때 뭐 해요?"],["I'm really into ___.","저는 ___에 푹 빠져 있어요."],["I've been ___ for ___ years.","___한 지 ___년 됐어요."]],
 s:[["What do you do in your free time?","시간 날 때 뭐 하세요?"],["I'm really into music these days.","요즘 음악에 푹 빠져 있어요."],["I've been playing the piano for ten years.","피아노 친 지 10년 됐어요."],["It helps me relax after work.","퇴근 후에 긴장을 푸는 데 도움이 돼요."],["Have you ever tried it?","해 본 적 있어요?"]],
 r:{k:"새로 사귄 친구 Emma와 취미 이야기하기",w:"Emma",l:[["p","So, what do you do in your free time?"],["m","I'm really into music these days.","요즘 음악에 푹 빠져 있어요."],["p","Oh, nice! Do you play any instruments?"],["m","Yes, I've been playing the piano for ten years.","네, 피아노 친 지 10년 됐어요."],["p","Wow, that's a long time. Why do you like it?"],["m","It helps me relax after work.","퇴근 후에 긴장을 푸는 데 도움이 돼요."]]},
 a:{k:"등산을 좋아하는 새 친구와 서로의 취미, 시작한 계기, 좋아하는 이유를 이야기해요.",s:"You are Emma, a new friend who loves hiking. Ask what the learner enjoys doing, how long they've done it and why. Share your hiking hobby and ask follow-up questions.",o:"I just got back from a hiking trip. Do you have any hobbies you're into these days?"}},
{t:"주말 이야기",e:"Your weekend",
 p:[["How was your weekend?","주말 어땠어요?"],["I went to ___.","___에 갔어요."],["It was ___.","___했어요."]],
 s:[["How was your weekend?","주말 어땠어요?"],["I went to the beach with my family.","가족이랑 바닷가에 갔어요."],["We had seafood for dinner.","저녁으로 해산물을 먹었어요."],["It was a little cold, but really fun.","좀 추웠지만 정말 재미있었어요."],["What did you do over the weekend?","주말에 뭐 했어요?"]],
 r:{k:"월요일 아침, 동료 Chris와 주말 이야기 나누기",w:"Chris",l:[["p","Hey, how was your weekend?"],["m","It was great. I went to the beach with my family.","좋았어요. 가족이랑 바닷가에 갔어요."],["p","In December? Wasn't it cold?"],["m","It was a little cold, but really fun.","좀 추웠지만 정말 재미있었어요."],["p","Sounds nice. What did you eat?"],["m","We had seafood for dinner. What did you do over the weekend?","저녁으로 해산물 먹었어요. 당신은 주말에 뭐 했어요?"]]},
 a:{k:"월요일 아침 동료와 지난 주말에 한 일을 과거형으로 이야기해요.",s:"You are Chris, a coworker on Monday morning. Ask about the learner's weekend with past-tense follow-up questions (where, who with, what they ate, how it was) and share your own weekend.",o:"Happy Monday! Did you do anything fun this weekend?"}},
{t:"호텔 체크인",e:"Hotel check-in",
 p:[["I have a reservation under ___.","___ 이름으로 예약했어요."],["Is breakfast included?","조식 포함인가요?"],["What time is check-out?","체크아웃은 몇 시예요?"]],
 s:[["I'd like to check in, please.","체크인하고 싶어요."],["I have a reservation under Kim.","Kim 이름으로 예약했어요."],["Is breakfast included?","조식 포함인가요?"],["What time is check-out?","체크아웃은 몇 시예요?"],["Could I get a room with a view?","전망 좋은 방으로 받을 수 있을까요?"]],
 r:{k:"호텔 프런트에서 체크인하기",w:"Front desk",l:[["p","Good afternoon. How can I help you?"],["m","Hi, I'd like to check in, please. I have a reservation under Kim.","안녕하세요, 체크인하려고요. Kim 이름으로 예약했어요."],["p","Let me see. Yes, three nights. May I see your passport?"],["m","Here you are. Is breakfast included?","여기 있어요. 조식 포함인가요?"],["p","Yes, it's served from seven to ten."],["m","Great. What time is check-out?","좋네요. 체크아웃은 몇 시예요?"]]},
 a:{k:"호텔에 체크인해요. 그런데 방이 아직 준비되지 않았대요. 어떻게 할지 이야기해요.",s:"You are a hotel front desk clerk. Check the learner in, ask for their name, explain breakfast, Wi-Fi and check-out, and handle one small problem: the room isn't ready yet.",o:"Good afternoon and welcome to the Harbor Hotel. Are you checking in?"}},
{t:"약국",e:"At the pharmacy",
 p:[["I have a ___.","___가 있어요. (증상)"],["It started ___.","___부터 시작됐어요."],["Do you have anything for ___?","___에 먹는 약 있나요?"]],
 s:[["I have a sore throat and a runny nose.","목이 아프고 콧물이 나요."],["It started two days ago.","이틀 전부터 그랬어요."],["Do you have anything for a cold?","감기에 먹는 약 있나요?"],["How often should I take it?","얼마나 자주 먹어야 하나요?"],["I feel much better now.","이제 훨씬 나아졌어요."]],
 r:{k:"약국에서 증상을 설명하고 감기약 사기",w:"Pharmacist",l:[["p","Hi there. What seems to be the problem?"],["m","I have a sore throat and a runny nose.","목이 아프고 콧물이 나요."],["p","I'm sorry to hear that. When did it start?"],["m","It started two days ago. Do you have anything for a cold?","이틀 전부터요. 감기약 있나요?"],["p","Yes, this one works well. Please read the directions on the box."],["m","Thank you. I hope I feel better soon.","고마워요. 빨리 나았으면 좋겠어요."]]},
 a:{k:"약사에게 감기 증상과 시작된 때를 설명하고 조언을 들어요.",s:"You are a kind pharmacist. Ask the learner about their cold symptoms, when they started and whether they have allergies. Recommend rest and fluids, tell them to follow the package directions, and suggest seeing a doctor if it gets worse. Never give specific doses.",o:"Hi there, you don't sound too good. How are you feeling?"}},
{t:"부탁·거절",e:"Favors and saying no",
 p:[["Could you do me a favor?","부탁 하나 해도 될까요?"],["Would you mind ___ing?","___해 주실 수 있을까요?"],["I'd love to, but ___.","정말 그러고 싶은데, ___."]],
 s:[["Could you do me a favor?","부탁 하나 해도 될까요?"],["Would you mind closing the window?","창문 좀 닫아 주실 수 있을까요?"],["I'd love to, but I'm busy tonight.","정말 그러고 싶은데, 오늘 밤엔 바빠요."],["Maybe next time?","다음에 하면 어때요?"],["No problem. I'm happy to help.","문제없어요. 기꺼이 도울게요."]],
 r:{k:"이웃의 부탁을 정중하게 거절하기",w:"Neighbor",l:[["p","Hi! Could you do me a favor?"],["m","Sure. What is it?","물론이죠. 뭔데요?"],["p","Would you mind watering my plants this weekend?"],["m","I'd love to, but I'm going out of town.","정말 그러고 싶은데, 제가 다른 지역에 가요."],["p","Oh, that's okay. No worries."],["m","Maybe I can help next time.","다음엔 도와드릴 수 있을 거예요."]]},
 a:{k:"이웃이 몇 가지 부탁을 해요. 들어주거나 정중하게 거절해 보세요.",s:"You are the learner's neighbor. Ask them for a couple of favors, such as feeding your cat or helping you move a couch. Let the learner accept or politely refuse, and react naturally.",o:"Oh, hi! Glad I caught you. Do you have a minute? I need a small favor."}},
{t:"전화 통화",e:"Phone calls",
 p:[["This is ___ speaking.","저 ___입니다. (전화)"],["Could I speak to ___?","___와 통화할 수 있을까요?"],["Could you say that again?","다시 한번 말씀해 주시겠어요?"]],
 s:[["Hello, this is Minji speaking.","여보세요, 저 민지입니다."],["Could I speak to Mr. Brown?","Brown 씨와 통화할 수 있을까요?"],["Sorry, could you say that again?","죄송한데, 다시 한번 말씀해 주시겠어요?"],["Could you ask him to call me back?","다시 전화해 달라고 전해 주시겠어요?"],["I'd like to change my appointment.","예약을 변경하고 싶어요."]],
 r:{k:"치과에 전화해서 예약 날짜 바꾸기",w:"Receptionist",l:[["p","Good morning, Bright Smile Dental. How can I help you?"],["m","Hi, this is Minji Kim. I'd like to change my appointment.","안녕하세요, 김민지입니다. 예약을 변경하고 싶어요."],["p","Sure. Your appointment is on Thursday at three. When would you like to come?"],["m","Sorry, could you say that again?","죄송한데, 다시 한번 말씀해 주시겠어요?"],["p","Your appointment is Thursday at three. What day works for you?"],["m","Is Friday morning available?","금요일 오전 가능한가요?"]]},
 a:{k:"치과 접수처에 전화해 예약을 바꿔요. 이름과 연락처를 말하고 시간을 확정해요.",s:"You are a receptionist at a dental clinic, on the phone. The learner wants to change an appointment. Offer a few times, ask for their name and phone number, and confirm the new time.",o:"Good morning, Bright Smile Dental, this is Karen. How can I help you?"}},
{t:"새해 계획",e:"Plans for next year",
 p:[["I'm planning to ___.","___할 계획이에요."],["I'm going to ___.","___할 거예요."],["I hope to ___ someday.","언젠가 ___하고 싶어요."]],
 s:[["What are your plans for next year?","내년 계획이 뭐예요?"],["I'm planning to travel to Japan.","일본 여행을 갈 계획이에요."],["I'm going to study English every day.","매일 영어 공부를 할 거예요."],["I hope to live abroad someday.","언젠가 해외에서 살고 싶어요."],["What about you? Any big plans?","당신은요? 큰 계획 있어요?"]],
 r:{k:"연말에 친구 Mia와 새해 계획 이야기하기",w:"Mia",l:[["p","It's almost the end of the year! What are your plans for next year?"],["m","I'm planning to travel to Japan.","일본 여행을 갈 계획이야."],["p","Cool! Anything else?"],["m","I'm going to study English every day.","매일 영어 공부를 할 거야."],["p","That's a great goal. Why English?"],["m","I hope to live abroad someday.","언젠가 해외에서 살고 싶거든."]]},
 a:{k:"연말 파티에서 친구와 새해 결심과 앞으로의 계획을 이야기해요.",s:"You are Mia, a friend at a year-end party. Talk about New Year's resolutions and future plans. Ask why, when and how, and share your own plans.",o:"Can you believe the year is almost over? Have you made any New Year's resolutions?"}},
{t:"의견 말하기",e:"Giving opinions",
 p:[["I think ___.","제 생각엔 ___."],["In my opinion, ___.","제 의견으로는 ___."],["The main reason is ___.","주된 이유는 ___예요."]],
 s:[["I think working from home is more efficient.","재택근무가 더 효율적이라고 생각해요."],["In my opinion, it depends on the job.","제 의견으로는 직무에 따라 달라요."],["The main reason is that I save time commuting.","주된 이유는 출퇴근 시간을 아낄 수 있어서예요."],["On the other hand, it can feel lonely.","반면에 외로울 수도 있어요."],["What's your take on this?","이것에 대해 어떻게 생각하세요?"]],
 r:{k:"친구 Taylor와 재택근무에 대한 의견 나누기",w:"Taylor",l:[["p","Do you prefer working from home or at the office?"],["m","I think working from home is more efficient.","재택근무가 더 효율적이라고 생각해요."],["p","Really? Why is that?"],["m","The main reason is that I save time commuting.","주된 이유는 출퇴근 시간을 아낄 수 있어서예요."],["p","But don't you miss talking to people?"],["m","That's true. On the other hand, it can feel lonely.","맞아요. 반면에 외로울 수도 있죠."]]},
 a:{k:"가벼운 토론을 좋아하는 친구가 여러 주제에 대한 내 의견과 이유를 물어요.",s:"You are Taylor, a friend who enjoys friendly debates. Ask the learner's opinion on everyday topics such as city versus countryside, social media or remote work. Ask for reasons and examples, and share your view.",o:"Here's a question for you: would you rather live in a big city or in the countryside?"}},
{t:"동의·반대",e:"Agreeing and disagreeing",
 p:[["I totally agree.","완전히 동의해요."],["I see your point, but ___.","무슨 말인지 알겠지만, ___."],["I'm not sure about that.","그건 잘 모르겠어요."]],
 s:[["I totally agree with you.","완전히 동의해요."],["That's a good point.","좋은 지적이에요."],["I see your point, but I see it differently.","무슨 말인지 알겠지만, 저는 다르게 봐요."],["I'm not sure about that.","그건 잘 모르겠어요."],["Let's find a middle ground.","중간 지점을 찾아봐요."]],
 r:{k:"동료 Ryan과 팀 회식 장소 정하기",w:"Ryan",l:[["p","I think we should have the team dinner at a steak house."],["m","I see your point, but it might be too expensive.","무슨 말인지 알겠지만, 너무 비쌀 수도 있어요."],["p","Hmm, maybe. What about Korean barbecue?"],["m","I totally agree. Everyone likes it.","완전 동의해요. 다들 좋아하잖아요."],["p","But some people don't eat meat."],["m","That's a good point. Let's find a place with more options.","좋은 지적이에요. 메뉴가 다양한 곳을 찾아봐요."]]},
 a:{k:"동료와 연말 팀 행사를 계획해요. 제안에 동의하거나 반대하며 타협점을 찾아요.",s:"You are Ryan, a coworker planning the year-end team party with the learner. Propose ideas the learner may agree or disagree with, push back gently, and work toward a compromise.",o:"Okay, we need to plan the year-end team party. I was thinking karaoke. What do you think?"}},
{t:"스몰토크",e:"Small talk at work",
 p:[["How's it going?","요즘 어때요?"],["Have you been busy lately?","요즘 바빴어요?"],["Did you hear about ___?","___ 소식 들었어요?"]],
 s:[["Hey, how's it going?","안녕하세요, 요즘 어때요?"],["Have you been busy lately?","요즘 바빴어요?"],["It's been a crazy week.","정신없는 한 주였어요."],["Did you hear about the new project?","새 프로젝트 소식 들었어요?"],["Let's grab coffee sometime.","언제 커피 한잔해요."]],
 r:{k:"탕비실에서 동료 Dana와 가볍게 이야기하기",w:"Dana",l:[["p","Hey! How's it going?"],["m","Pretty good. Have you been busy lately?","꽤 좋아요. 요즘 바빴어요?"],["p","So busy. It's been a crazy week. How about you?"],["m","Same here. Did you hear about the new project?","저도요. 새 프로젝트 소식 들었어요?"],["p","Yes! I'm a little nervous about it."],["m","Me too. Let's grab coffee sometime and talk.","저도요. 언제 커피 한잔하면서 얘기해요."]]},
 a:{k:"사무실 탕비실에서 동료와 한 주, 날씨, 주말 계획 같은 가벼운 대화를 해요.",s:"You are Dana, a friendly coworker in the office kitchen. Make light small talk about the week, the weather, weekend plans and work.",o:"Oh, hey! Getting coffee too? How's your week going so far?"}},
{t:"회의",e:"Speaking in meetings",
 p:[["Let me share an update on ___.","___ 진행 상황을 공유할게요."],["Can I add something?","한 가지 덧붙여도 될까요?"],["Just to clarify, ___?","확인차 여쭤보면, ___?"]],
 s:[["Let me share an update on the project.","프로젝트 진행 상황을 공유할게요."],["We're about two days behind schedule.","일정보다 이틀 정도 늦어지고 있어요."],["Can I add something?","한 가지 덧붙여도 될까요?"],["Just to clarify, is the deadline Friday?","확인차 여쭤보면, 마감이 금요일인가요?"],["I'll follow up by email.","이메일로 후속 내용을 보낼게요."]],
 r:{k:"주간 회의에서 매니저에게 업무 진행 보고하기",w:"Manager",l:[["p","Okay, let's start. Can you give us a quick update?"],["m","Sure. Let me share an update on the project.","네. 프로젝트 진행 상황을 공유할게요."],["p","Go ahead. Are we on track?"],["m","We're about two days behind schedule.","일정보다 이틀 정도 늦어지고 있어요."],["p","I see. Can we still finish by the deadline?"],["m","Just to clarify, is the deadline Friday?","확인차 여쭤보면, 마감이 금요일인가요?"]]},
 a:{k:"주간 회의에서 매니저가 진행 상황, 위험 요소, 다음 할 일을 물어요.",s:"You are the learner's manager in a weekly team meeting. Ask for a status update, then about risks and next steps, and ask one or two clarifying questions. Professional but friendly.",o:"Thanks for joining, everyone. Let's start with you. How are things going on your side this week?"}},
{t:"경험 이야기",e:"Sharing experiences",
 p:[["Have you ever ___?","___해 본 적 있어요?"],["I've never ___.","___해 본 적이 없어요."],["The first time I ___, ___.","처음 ___했을 때, ___."]],
 s:[["Have you ever been abroad?","해외에 가 본 적 있어요?"],["I've never tried skydiving.","스카이다이빙은 해 본 적 없어요."],["The first time I went to Paris, I got lost.","파리에 처음 갔을 때 길을 잃었어요."],["It turned out to be a great memory.","결국 좋은 추억이 됐어요."],["What's the most memorable trip you've taken?","가장 기억에 남는 여행이 뭐예요?"]],
 r:{k:"친구 Leo에게 여행에서 있었던 일 이야기하기",w:"Leo",l:[["p","Have you ever been abroad?"],["m","Yes. The first time I went to Paris, I got lost.","네. 파리에 처음 갔을 때 길을 잃었어요."],["p","Oh no! What happened?"],["m","A kind stranger helped me find my hotel.","친절한 사람이 호텔 찾는 걸 도와줬어요."],["p","That's lucky. Were you scared?"],["m","A little, but it turned out to be a great memory.","조금요, 그래도 결국 좋은 추억이 됐어요."]]},
 a:{k:"여행 이야기를 좋아하는 친구에게 기억에 남는 경험을 들려줘요.",s:"You are Leo, a friend who loves stories. Ask the learner about memorable experiences such as trips, first jobs or funny mistakes, using 'Have you ever' questions, and ask for details: when, where, what happened and how they felt.",o:"I just read about someone who traveled to fifty countries. Have you ever had a trip that didn't go as planned?"}},
{t:"조언하기",e:"Giving advice",
 p:[["You should ___.","___하는 게 좋겠어요."],["Why don't you ___?","___해 보는 게 어때요?"],["If I were you, I'd ___.","제가 당신이라면 ___하겠어요."]],
 s:[["You look stressed. What's wrong?","스트레스받아 보여요. 무슨 일 있어요?"],["You should take a short break.","잠깐 쉬는 게 좋겠어요."],["Why don't you talk to your manager?","매니저랑 이야기해 보는 게 어때요?"],["If I were you, I'd ask for help.","제가 당신이라면 도움을 요청하겠어요."],["Don't be too hard on yourself.","너무 자책하지 마세요."]],
 r:{k:"일이 몰려 지친 친구 Nina에게 조언하기",w:"Nina",l:[["p","Ugh, I have so much work. I don't know what to do."],["m","You look stressed. What's wrong?","스트레스받아 보여. 무슨 일이야?"],["p","My boss gave me three projects at once."],["m","Why don't you talk to your manager about it?","매니저한테 그 얘기 해 보는 게 어때?"],["p","I'm afraid she'll think I can't handle it."],["m","If I were you, I'd ask for help. Don't be too hard on yourself.","내가 너라면 도움을 요청하겠어. 너무 자책하지 마."]]},
 a:{k:"친구가 이직, 운동, 업무 같은 고민을 털어놓아요. 조언해 주세요.",s:"You are Nina, a friend who asks for advice about everyday problems: choosing between two job offers, wanting to get fit, having too much work. Let the learner give advice and react to it naturally.",o:"Can I ask your advice on something? I got two job offers and I can't decide."}},
{t:"1분 스피치",e:"One-minute self-introduction",
 p:[["Let me introduce myself.","제 소개를 할게요."],["What I enjoy most is ___.","제가 가장 즐기는 건 ___예요."],["My goal for this year is ___.","올해 제 목표는 ___예요."]],
 s:[["Hello everyone, let me introduce myself.","안녕하세요 여러분, 제 소개를 할게요."],["I've been working in this field for three years.","이 분야에서 3년째 일하고 있어요."],["What I enjoy most is solving problems with my team.","제가 가장 즐기는 건 팀과 함께 문제를 해결하는 거예요."],["My goal for this year is to speak English with confidence.","올해 제 목표는 자신 있게 영어로 말하는 거예요."],["Thank you for listening.","들어 주셔서 감사합니다."]],
 r:{k:"새 팀에 합류해 자기소개하고 질문에 답하기",w:"Team lead",l:[["p","Everyone, we have a new team member. Would you like to introduce yourself?"],["m","Hello everyone, let me introduce myself.","안녕하세요 여러분, 제 소개를 할게요."],["p","Great. What's your background?"],["m","I've been working in this field for three years.","이 분야에서 3년째 일하고 있어요."],["p","What do you enjoy about your work?"],["m","What I enjoy most is solving problems with my team.","제가 가장 즐기는 건 팀과 함께 문제를 해결하는 거예요."]]},
 a:{k:"국제 팀에 새로 합류했어요. 지금까지 배운 표현으로 나를 소개하고 질문에 답해요.",s:"You are a friendly team lead welcoming the learner to a new international team. Ask them to introduce themselves, then ask light interview-style follow-ups about background, strengths, hobbies and goals.",o:"Welcome to the team! We're all excited to have you. Could you tell us a little about yourself?"}}
];
const CT={"i'm":"i am","you're":"you are","we're":"we are","they're":"they are","it's":"it is","that's":"that is","what's":"what is","there's":"there is","here's":"here is","he's":"he is","she's":"she is","where's":"where is","how's":"how is","who's":"who is","let's":"let us","can't":"can not","cannot":"can not","won't":"will not","ok":"okay","alright":"all right"};
const ONES="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS="_ _ twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
function num(n){n=+n;if(n<20)return ONES[n];if(n<100)return TENS[Math.floor(n/10)]+(n%10?" "+ONES[n%10]:"");return String(n)}
function wt(w){
  w=w.toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z0-9':]/g,"").replace(/^'+|'+$/g,"");
  if(!w)return[];
  if(/^\d{1,2}:\d{2}$/.test(w)){const[h,m]=w.split(":");return[...num(h).split(" "),...(+m?num(m).split(" "):[])]}
  w=w.replace(/:/g,"");
  if(/^\d+$/.test(w))return num(w).split(" ");
  if(CT[w])return CT[w].split(" ");
  let m;
  if((m=w.match(/^(.+)n't$/)))return[m[1],"not"];
  if((m=w.match(/^(.+)'(ve|ll|re|d)$/)))return[m[1],{ve:"have",ll:"will",re:"are",d:"would"}[m[2]]];
  return[w.replace(/'/g,"")];
}
const tk=w=>w.split(/[-–—\/]/).flatMap(wt);
function lcs(a,b){
  const n=a.length,m=b.length,dp=[];for(let i=0;i<=n;i++)dp.push(new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  const mask=new Array(n).fill(false);let i=0,j=0;
  while(i<n&&j<m){if(a[i]===b[j]){mask[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
  return mask;
}
function grade(target,said){
  const words=target.split(/\s+/).filter(Boolean),T=[],own=[];
  words.forEach((w,i)=>tk(w).forEach(t=>{T.push(t);own.push(i)}));
  const Y=String(said).split(/\s+/).filter(Boolean).flatMap(tk);
  const mask=lcs(T,Y),hit=mask.filter(Boolean).length;
  const sc=T.length?Math.min(100,Math.round(100*hit/Math.max(T.length,Y.length*.8))):0;
  const ok=words.map(()=>true);own.forEach((wi,ti)=>{if(!mask[ti])ok[wi]=false});
  return{sc,words,ok};
}

module.exports={DAYS,grade,STAGES};