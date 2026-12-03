window.SPEAKING_DATA = {
  parts: [
    {
      id: 1,
      title: { uz: "1-qism: Kirish va umumiy savollar", en: "Part 1: Introduction and interview" },
      durationSec: 240,
      description: { uz: "O'zingiz, uyingiz, ish/o'qish va kundalik mavzular haqida 4-5 savol.", en: "4-5 questions about yourself, your home, work/studies and familiar topics." },
      questions: [
        { id:'S1', text:{ uz:"O'zingiz haqingizda qisqacha gapirib bering. Qayerda yashaysiz?", en:"Can you tell me a little about yourself? Where do you live?" }, thinkSec:5, speakSec:40 },
        { id:'S2', text:{ uz:"Bo'sh vaqtingizda nima qilishni yoqtirasiz? Nega?", en:"What do you enjoy doing in your free time? Why?" }, thinkSec:5, speakSec:40 },
        { id:'S3', text:{ uz:"Siz yashaydigan hududda transport qanday? Afzalliklari va kamchiliklari bormi?", en:"How is the transport in the area where you live? Are there any advantages or disadvantages?" }, thinkSec:5, speakSec:45 },
        { id:'S4', text:{ uz:"Kelajakda qaysi ko'nikmani o'rganmoqchisiz?", en:"What skill would you like to learn in the future?" }, thinkSec:5, speakSec:40 }
      ]
    },
    {
      id: 2,
      title: { uz: "2-qism: Cue Card (individual nutq)", en: "Part 2: Cue Card (long turn)" },
      durationSec: 180,
      description: { uz: "1 daqiqa tayyorlaning va 1-2 daqiqa gapiring.", en: "Prepare for 1 minute and speak for 1-2 minutes." },
      cueCard: {
        topic: { uz:"Sizga ta'sir qilgan odam haqida gapiring", en:"Describe a person who has influenced you" },
        bullets: {
          uz: ["Bu kim", "Uni qanday tanigansiz", "U sizga qanday ta'sir qilgan", "Nega bu odam siz uchun muhim"],
          en: ["Who this person is", "How you know this person", "How this person has influenced you", "And explain why this person is important to you"]
        }
      },
      prepSec: 60,
      speakSec: 120
    },
    {
      id: 3,
      title: { uz: "3-qism: Muhokama", en: "Part 3: Discussion" },
      durationSec: 300,
      description: { uz: "2-qism mavzusiga oid mavhum va chuqur savollar.", en: "More abstract and in-depth questions related to Part 2." },
      questions: [
        { id:'S5', text:{ uz:"Sizningcha, yoshlar hayotida ibrat bo'ladigan shaxslar qanchalik muhim?", en:"How important are role models in young people's lives, in your opinion?" }, thinkSec:10, speakSec:50 },
        { id:'S6', text:{ uz:"Mashhur insonlar har doim ham yaxshi namuna bo'ladimi? Nega?", en:"Do you think famous people are always good role models? Why or why not?" }, thinkSec:10, speakSec:50 },
        { id:'S7', text:{ uz:"Texnologiya odamlarning bir-biriga ta'sir qilish uslubini qanday o'zgartirdi?", en:"How has technology changed the way people influence each other?" }, thinkSec:10, speakSec:50 },
        { id:'S8', text:{ uz:"Kelajakda yetakchilik sifatlari qanday o'zgarishi mumkin?", en:"How might leadership qualities change in the future?" }, thinkSec:10, speakSec:50 }
      ]
    }
  ],
  criteria: [
    { key:'fc', uz:'Fluency and Coherence (ravonlik va bog\'liqlik)', en:'Fluency and Coherence' },
    { key:'lr', uz:'Lexical Resource (so\'z boyligi)', en:'Lexical Resource' },
    { key:'gra', uz:'Grammatical Range and Accuracy', en:'Grammatical Range and Accuracy' },
    { key:'p', uz:'Pronunciation (talaffuz)', en:'Pronunciation' }
  ]
};