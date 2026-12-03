window.LISTENING_DATA = {
  durationMin: 30,
  total: 20,
  parts: [
    {
      id: 1,
      title: { uz: "1-qism: Ijtimoiy suhbat", en: "Part 1: Social conversation" },
      instruction: { uz: "1-5 savollar. Bo'sh joylarni to'ldiring. Bir yoki ikki so'z va/yoki raqam yozing.", en: "Questions 1-5. Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER." },
      audioText: `You will hear a telephone conversation between a man and a receptionist at a sports centre. 
Receptionist: Good morning, Riverside Sports Centre. How can I help you?
Man: Hello, I'd like to book a tennis court for this weekend.
Receptionist: Certainly. Can I take your name, please?
Man: Yes, it's Daniel Harper. That's H, A, R, P, E, R.
Receptionist: Thank you, Mr Harper. And what day would you prefer?
Man: Saturday, if possible. The 14th of June.
Receptionist: Let me check... Yes, we have courts available. What time would you like?
Man: Around 10 in the morning.
Receptionist: We have one at 10:30. Would that suit you?
Man: Yes, that's fine. How much is it?
Man: Also, I need to hire two rackets.
Receptionist: Racket hire is £4 each, so £8 in total. And the court is £18 per hour.
Receptionist: Could I have a contact number?
Man: Yes, it's 07745 293 816.
Receptionist: Great. And just to confirm, would you like to pay now by card or on arrival?
Man: I'll pay by card, please.
Receptionist: Perfect. Your booking reference is RS-507. We look forward to seeing you on Saturday at 10:30.`,
      questions: [
        { id:'L1', type:'fill', num:1, text:{uz:"Mijozning familiyasi:", en:"Customer surname:"}, answer:['Harper'] },
        { id:'L2', type:'fill', num:2, text:{uz:"Bron qilingan sana (oy va kun):", en:"Booking date (month and day):"}, answer:['14 June','14th June','June 14','June 14th'] },
        { id:'L3', type:'fill', num:3, text:{uz:"Boshlanish vaqti:", en:"Start time:"}, answer:['10:30','10.30','10 30'] },
        { id:'L4', type:'fill', num:4, text:{uz:"Jami to'lov (funtda):", en:"Total cost (in pounds):"}, answer:['26','£26','26 pounds'] },
        { id:'L5', type:'fill', num:5, text:{uz:"Bron raqami:", en:"Booking reference:"}, answer:['RS-507','RS507','RS 507'] }
      ]
    },
    {
      id: 2,
      title: { uz: "2-qism: Monolog", en: "Part 2: Monologue" },
      instruction: { uz: "6-10 savollar. To'g'ri javobni tanlang (A, B yoki C).", en: "Questions 6-10. Choose the correct letter, A, B or C." },
      audioText: `You will hear a guide giving information about a community museum.
Guide: Welcome to Greenfield Community Museum. Before you start exploring, let me give you a short overview. The museum was originally opened in 1998 in a former railway station building, but it moved to this larger site in 2012 to accommodate more visitors and exhibitions. 
Our main exhibition this month focuses on local farming history. Unlike previous displays, this one includes recorded interviews with elderly farmers who describe how technology changed their work. On the second floor, you will find our art gallery, which is currently showing paintings by students from the local college. 
If you need a break, the café is located behind the gift shop on the ground floor. It serves light meals and stays open until 4:30 p.m., although the museum itself closes at 5 p.m. Guided tours run twice a day, at 11 a.m. and 2 p.m., and each tour lasts approximately 45 minutes. Finally, please note that photography is allowed in most areas, but flash must not be used in the art gallery to protect the paintings.`,
      questions: [
        { id:'L6', type:'mcq', num:6, text:{uz:"Muzey hozirgi joyiga qachon ko'chgan?", en:"When did the museum move to its current location?"}, options:['A. 1998','B. 2005','C. 2012'], answer:'C' },
        { id:'L7', type:'mcq', num:7, text:{uz:"Asosiy ko'rgazmaning o'ziga xos jihati nima?", en:"What is special about the main exhibition?"}, options:['A. It displays old farming tools only','B. It includes recorded interviews','C. It was created by college students'], answer:'B' },
        { id:'L8', type:'mcq', num:8, text:{uz:"Kafe qayerda joylashgan?", en:"Where is the café located?"}, options:['A. On the second floor','B. Next to the art gallery','C. Behind the gift shop'], answer:'C' },
        { id:'L9', type:'mcq', num:9, text:{uz:"Har bir gidli sayohat qancha davom etadi?", en:"How long does each guided tour last?"}, options:['A. 30 minutes','B. 45 minutes','C. 60 minutes'], answer:'B' },
        { id:'L10', type:'mcq', num:10, text:{uz:"San'at galereyasida nima taqiqlangan?", en:"What is not allowed in the art gallery?"}, options:['A. Taking photos','B. Using flash','C. Guided tours'], answer:'B' }
      ]
    },
    {
      id: 3,
      title: { uz: "3-qism: Akademik muhokama", en: "Part 3: Academic discussion" },
      instruction: { uz: "11-15 savollar. Moslashtiring yoki to'g'ri/noto'g'ri/aytilmagan ni tanlang.", en: "Questions 11-15. Match or choose TRUE/FALSE/NOT GIVEN." },
      audioText: `You will hear two university students, Mia and Tom, discussing a group research project on urban transport.
Mia: Tom, have you decided which aspect of urban transport we should focus on for our project?
Tom: I was thinking about cycling infrastructure, but after reading the brief again, I realised the tutor wants us to compare different types of public transport rather than individual vehicles.
Mia: That makes sense. What about comparing buses and trams?
Tom: Yes, and we could include metro systems as a third example if we find enough data. Buses are flexible, but trams are often more reliable during peak hours.
Mia: True. However, building tram lines is extremely expensive, so some cities avoid them. Metros can carry more passengers, but they are only practical in very large cities.
Tom: I read that in our case study city, passenger satisfaction with buses has improved since they introduced electronic ticketing.
Mia: Yes, but the report also mentioned that delays are still common because of traffic congestion. The metro, on the other hand, is faster but overcrowded in the mornings.
Tom: We should probably divide the work. I can collect statistics on cost and capacity, and you could analyse passenger satisfaction surveys.
Mia: Agreed. Let's meet on Thursday afternoon in the library to combine our findings.`,
      questions: [
        { id:'L11', type:'mcq', num:11, text:{uz:"Talabalar loyihada nimaga e'tibor qaratishi kerak?", en:"What must the students focus on in their project?"}, options:['A. Cycling infrastructure','B. Individual vehicles','C. Types of public transport'], answer:'C' },
        { id:'L12', type:'tfng', num:12, text:{uz:"Tramvay liniyalarini qurish arzon.", en:"Building tram lines is inexpensive."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'FALSE' },
        { id:'L13', type:'tfng', num:13, text:{uz:"Metro tizimlari har qanday shaharda amaliy.", en:"Metro systems are practical in any city."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'FALSE' },
        { id:'L14', type:'tfng', num:14, text:{uz:"Elektron chiptalar avtobus yo'lovchilari qoniqishini oshirdi.", en:"Electronic ticketing improved passenger satisfaction with buses."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'TRUE' },
        { id:'L15', type:'fill', num:15, text:{uz:"Tom qaysi ma'lumotlarni yig'adi? (ikki jihat):", en:"What data will Tom collect? (two aspects):"}, answer:['cost and capacity','capacity and cost'] }
      ]
    },
    {
      id: 4,
      title: { uz: "4-qism: Akademik ma'ruza", en: "Part 4: Academic lecture" },
      instruction: { uz: "16-20 savollar. Bo'sh joylarni to'ldiring. Ko'pi bilan ikki so'z.", en: "Questions 16-20. Complete the notes. Write NO MORE THAN TWO WORDS." },
      audioText: `You will hear part of a lecture about urban green spaces.
Lecturer: Today I want to discuss the role of urban green spaces in modern cities. Green spaces, such as parks, community gardens, and tree-lined streets, are often seen as decorative features. However, research shows that they provide significant environmental and social benefits. 
Firstly, vegetation helps to reduce what scientists call the urban heat island effect. Concrete and asphalt absorb heat during the day and release it slowly at night, making cities warmer than surrounding rural areas. Trees and grass lower temperatures through shade and evaporation.
Secondly, green spaces improve air quality by trapping dust particles and absorbing certain pollutants. This can be particularly important in areas with heavy traffic. In addition, access to parks has been linked to better mental health. Studies indicate that people who live near green areas report lower levels of stress and are more likely to engage in physical activity.
Despite these advantages, green spaces are under pressure in rapidly growing cities. Land is often prioritised for housing and commercial development. Some urban planners now argue that protecting green areas should be treated as a public health priority, not merely an aesthetic choice. One promising solution is the creation of rooftop gardens, which make use of existing buildings rather than requiring additional land.`,
      questions: [
        { id:'L16', type:'fill', num:16, text:{uz:"Yashil maydonlar shaharlarni atrofdagi qishloqlarga nisbatan issiqroq qiluvchi ___ ta'sirini kamaytiradi.", en:"Green spaces reduce the urban ___ effect."}, answer:['heat island'] },
        { id:'L17', type:'fill', num:17, text:{uz:"Daraxtlar va o't haroratni soya va ___ orqali pasaytiradi.", en:"Trees and grass lower temperatures through shade and ___."}, answer:['evaporation'] },
        { id:'L18', type:'fill', num:18, text:{uz:"Yashil hududlar chang zarralarini ushlab, ba'zi ___ ni yutadi.", en:"Green spaces trap dust and absorb certain ___."}, answer:['pollutants','pollution'] },
        { id:'L19', type:'fill', num:19, text:{uz:"Parklar yaqinida yashovchilar kamroq ___ darajasini bildiradi.", en:"People living near parks report lower levels of ___."}, answer:['stress'] },
        { id:'L20', type:'fill', num:20, text:{uz:"Taklif qilingan yechimlardan biri ___ bog'larini yaratish.", en:"One proposed solution is creating ___ gardens."}, answer:['rooftop','roof-top','roof top'] }
      ]
    }
  ],
  get questions(){ return this.parts.flatMap(p=>p.questions.map(q=>({...q, partId:p.id}))); },
  get questionsCount(){ return this.total; }
};