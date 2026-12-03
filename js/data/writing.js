window.WRITING_DATA = {
  durationMin: 60,
  task1: {
    title: { uz: "1-topshiriq", en: "Task 1" },
    timeMin: 20,
    minWords: 150,
    prompt: {
      uz: "Quyidagi diagrammada 2015 va 2025 yillarda to'rt xil transport turidan foydalanuvchi shahar aholisi foizi ko'rsatilgan. Ma'lumotlarni taqqoslab, asosiy tendensiyalarni umumlashtiring va kerakli tafsilotlarni keltiring.",
      en: "The chart below shows the percentage of city residents using four different modes of transport in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant."
    },
    chart: {
      type: 'bar',
      categories: ['Car','Bus','Bicycle','Metro'],
      series: [
        { name: '2015', values: [55, 25, 10, 10], color: '#1b6b63' },
        { name: '2025', values: [40, 20, 18, 22], color: '#d4a017' }
      ],
      yLabel: '% of residents'
    },
    tips: { uz: "Kamida 150 so'z yozing. Kirish, umumiy ko'rinish va asosiy taqqoslashlarni kiriting.", en: "Write at least 150 words. Include an introduction, overview, and key comparisons." }
  },
  task2: {
    title: { uz: "2-topshiriq", en: "Task 2" },
    timeMin: 40,
    minWords: 250,
    prompt: {
      uz: "Ba'zi odamlar texnologiya odamlar orasidagi muloqotni yaxshilagan deb hisoblaydi, boshqalar esa u yuzma-yuz muloqotni kamaytirgan deb o'ylaydi. Har ikki fikrni muhokama qiling va o'z nuqtai nazaringizni bildiring.",
      en: "Some people believe that technology has improved communication between people, while others think it has reduced face-to-face interaction. Discuss both views and give your own opinion."
    },
    tips: { uz: "Kamida 250 so'z yozing. Fikringizni dalillar va misollar bilan qo'llab-quvvatlang.", en: "Write at least 250 words. Support your opinion with reasons and examples." }
  },
  criteria: {
    task1: [
      { key:'tr', uz:'Task Achievement (vazifani bajarish)', en:'Task Achievement' },
      { key:'cc', uz:'Coherence and Cohesion (mantiqiy bog\'liqlik)', en:'Coherence and Cohesion' },
      { key:'lr', uz:'Lexical Resource (so\'z boyligi)', en:'Lexical Resource' },
      { key:'gra', uz:'Grammatical Range and Accuracy', en:'Grammatical Range and Accuracy' }
    ],
    task2: [
      { key:'tr', uz:'Task Response (savolga javob)', en:'Task Response' },
      { key:'cc', uz:'Coherence and Cohesion', en:'Coherence and Cohesion' },
      { key:'lr', uz:'Lexical Resource', en:'Lexical Resource' },
      { key:'gra', uz:'Grammatical Range and Accuracy', en:'Grammatical Range and Accuracy' }
    ]
  }
};