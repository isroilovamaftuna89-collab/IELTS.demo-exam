window.READING_DATA = {
  durationMin: 60,
  total: 20,
  passages: [
    {
      id: 1,
      title: { uz: "Matn 1: Shaharlar va issiqlik", en: "Passage 1: Cities and Heat" },
      text: `Urban Heat Islands: A Growing Challenge

As cities expand, they tend to become significantly warmer than the rural areas that surround them. This phenomenon, known as the urban heat island effect, occurs because materials commonly used in urban construction, such as concrete, asphalt, and brick, absorb and retain more heat than natural landscapes. During the day, these surfaces store solar energy, and at night they release it slowly, preventing cities from cooling down as quickly as nearby countryside.

The consequences of urban heat islands extend beyond discomfort. Higher temperatures can increase energy consumption, as residents rely more heavily on air conditioning. This, in turn, can raise electricity demand and contribute to higher greenhouse gas emissions if the energy supply depends on fossil fuels. Elevated urban temperatures may also worsen air pollution and pose health risks, particularly for elderly people and those with pre-existing medical conditions.

Urban planners have proposed several strategies to mitigate the problem. Increasing vegetation cover is one of the most widely recommended approaches. Trees provide shade and cool the air through evapotranspiration, while parks and green roofs can reduce surface temperatures. Another strategy involves using reflective or "cool" materials for roofs and pavements, which absorb less heat than conventional dark surfaces. Some cities have also revised building regulations to encourage designs that improve airflow between structures.

However, implementing these measures is not always straightforward. In densely populated areas, space for new parks may be limited, and retrofitting existing buildings can be costly. Moreover, the effectiveness of cooling strategies can vary depending on local climate conditions. As a result, experts argue that cities need tailored solutions rather than relying on a single universal approach.`,
      questions: [
        { id:'R1', type:'tfng', num:1, text:{uz:"Urban heat island effekti tabiiy landshaftlar sun'iy materiallardan ko'proq issiqlik saqlashi tufayli yuzaga keladi.", en:"The urban heat island effect occurs because natural landscapes retain more heat than artificial materials."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'FALSE', explain:{uz:"Matnda aksincha: beton/asfalt tabiiy landshaftlarga qaraganda ko'proq issiqlik saqlaydi.", en:"The passage states the opposite: concrete and asphalt retain more heat than natural landscapes."} },
        { id:'R2', type:'tfng', num:2, text:{uz:"Shaharlarning yuqori harorati konditsionerdan foydalanishni oshirishi mumkin.", en:"Higher urban temperatures can increase the use of air conditioning."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'TRUE', explain:{uz:"Birinchi xatboshida bu to'g'ridan-to'g'ri aytilgan.", en:"This is stated directly in the second paragraph."} },
        { id:'R3', type:'tfng', num:3, text:{uz:"Urban heat island effekti faqat tropik mamlakatlarda uchraydi.", en:"The urban heat island effect occurs only in tropical countries."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'NOT GIVEN', explain:{uz:"Matnda geografik cheklov haqida aytilmagan.", en:"No geographical limitation is mentioned in the passage."} },
        { id:'R4', type:'mcq', num:4, text:{uz:"'Cool' materiallarning asosiy afzalligi nimada?", en:"What is the main advantage of 'cool' materials?"}, options:['A. They are cheaper than dark surfaces','B. They absorb less heat','C. They produce more shade'], answer:'B', explain:{uz:"Matnda ular kamroq issiqlik yutishi aytilgan.", en:"The passage states they absorb less heat."} },
        { id:'R5', type:'mcq', num:5, text:{uz:"Muallifning fikricha, shaharlar qanday yondashuvga muhtoj?", en:"According to the passage, what kind of approach do cities need?"}, options:['A. A single global solution','B. Solutions focused only on buildings','C. Tailored solutions'], answer:'C', explain:{uz:"Oxirgi gapda moslashtirilgan yechimlar kerakligi aytilgan.", en:"The final sentence argues for tailored solutions."} },
        { id:'R6', type:'fill', num:6, text:{uz:"Daraxtlar soyani ta'minlaydi va ___ orqali havoni sovutadi.", en:"Trees provide shade and cool the air through ___."}, answer:['evapotranspiration'], explain:{uz:"3-xatboshida aynan shu atama ishlatilgan.", en:"The exact term is used in paragraph three."} },
        { id:'R7', type:'fill', num:7, text:{uz:"Qattiq qurilgan hududlarda yangi ___ uchun joy cheklangan bo'lishi mumkin.", en:"In densely populated areas, space for new ___ may be limited."}, answer:['parks'], explain:{uz:"Oxirgi xatboshida yangi parklar uchun joy cheklanganligi aytilgan.", en:"The last paragraph mentions limited space for new parks."} }
      ]
    },
    {
      id: 2,
      title: { uz: "Matn 2: Xotira va uyqu", en: "Passage 2: Memory and Sleep" },
      text: `Why Sleep Matters for Memory

For many years, sleep was regarded primarily as a period of physical rest. While rest is certainly one of its functions, modern neuroscience has revealed that sleep also plays a crucial role in memory consolidation—the process by which newly acquired information becomes more stable and durable. Without adequate sleep, people may struggle not only to recall what they have learned but also to integrate new knowledge with existing understanding.

Researchers distinguish between different stages of sleep, including non-rapid eye movement (NREM) sleep and rapid eye movement (REM) sleep. Evidence suggests that these stages contribute to memory in different ways. Deep NREM sleep appears to be particularly important for consolidating factual information, such as vocabulary or historical dates. REM sleep, by contrast, has been associated with the processing of emotional experiences and the development of creative problem-solving abilities.

Laboratory experiments support this distinction. In several studies, participants who slept after learning a list of words or a set of motor skills performed better on later tests than those who remained awake for the same period. Interestingly, the timing of sleep also matters. Learning followed soon by sleep tends to produce stronger retention than learning followed by many hours of wakefulness.

Despite these findings, the relationship between sleep and memory is complex. Factors such as age, stress, and overall sleep quality can influence how effectively memories are consolidated. Furthermore, although sleep enhances many forms of learning, it does not compensate for poor study habits. In other words, sleep is a powerful aid to memory, but it is not a substitute for effective practice and engagement with the material.`,
      questions: [
        { id:'R8', type:'mcq', num:8, text:{uz:"Matnga ko'ra, memory consolidation nima?", en:"According to the passage, what is memory consolidation?"}, options:['A. Forgetting unnecessary details','B. Making new information more stable','C. Replacing old memories with new ones'], answer:'B', explain:{uz:"Kirish qismida yangi ma'lumot barqarorlashuvi deb ta'riflangan.", en:"Defined in the introduction as making new information more stable."} },
        { id:'R9', type:'tfng', num:9, text:{uz:"Deep NREM uyqu faktik ma'lumotlarni mustahkamlashda muhim.", en:"Deep NREM sleep is important for consolidating factual information."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'TRUE', explain:{uz:"2-xatboshida aniq aytilgan.", en:"Clearly stated in paragraph two."} },
        { id:'R10', type:'tfng', num:10, text:{uz:"REM uyqu faqat jismoniy ko'nikmalarni yaxshilaydi.", en:"REM sleep improves only physical skills."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'FALSE', explain:{uz:"REM hissiy tajribalar va ijodiy muammolar bilan bog'langan.", en:"REM is linked to emotional processing and creativity, not only physical skills."} },
        { id:'R11', type:'tfng', num:11, text:{uz:"Uyqu vaqti xotira mustahkamlanishiga ta'sir qilmaydi.", en:"The timing of sleep does not affect memory retention."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'FALSE', explain:{uz:"3-xatboshida vaqt muhimligi ta'kidlangan.", en:"Paragraph three states timing matters."} },
        { id:'R12', type:'mcq', num:12, text:{uz:"Tadqiqotlarda uxlagan ishtirokchilar qanday natija ko'rsatgan?", en:"How did participants who slept perform in studies?"}, options:['A. Worse than those who stayed awake','B. About the same as others','C. Better on later tests'], answer:'C', explain:{uz:"Keyingi testlarda yaxshiroq natija ko'rsatgan.", en:"They performed better on later tests."} },
        { id:'R13', type:'fill', num:13, text:{uz:"Uyqu sifati va ___ kabi omillar xotira mustahkamlanishiga ta'sir qilishi mumkin.", en:"Factors such as age, ___, and sleep quality can influence memory consolidation."}, answer:['stress'], explain:{uz:"Oxirgi xatboshida stress tilga olingan.", en:"Stress is mentioned in the final paragraph."} }
      ]
    },
    {
      id: 3,
      title: { uz: "Matn 3: Ixtirolar tarixi", en: "Passage 3: History of Invention" },
      text: `The Myth of the Lone Inventor

Popular culture often portrays invention as the achievement of solitary geniuses who experience sudden moments of inspiration. While such stories are appealing, historians of technology argue that they oversimplify the reality of innovation. In most cases, inventions emerge from the gradual accumulation of ideas, techniques, and incremental improvements made by many individuals over time.

The development of the electric light bulb illustrates this point. Although Thomas Edison is frequently credited with its invention, he was not the first person to create an electric light. Several inventors had already produced working versions decades earlier. Edison's contribution lay in refining existing designs, improving filament materials, and, crucially, developing a practical system for generating and distributing electricity. It was this combination of technical improvements and commercial infrastructure that made electric lighting widely usable.

A similar pattern can be seen in other fields. Scientific and technological progress often depends on collaboration, shared knowledge, and access to previous research. Even when a single individual receives public recognition, their work is typically built upon foundations laid by others. This does not diminish the importance of creativity or individual insight, but it does challenge the notion that innovation occurs in isolation.

Recognising the collective nature of invention has practical implications. It suggests that supporting innovation requires more than celebrating exceptional individuals; it also involves investing in education, research institutions, and environments that encourage the exchange of ideas. By understanding invention as a social process, societies may be better equipped to foster sustained technological progress.`,
      questions: [
        { id:'R14', type:'ynng', num:14, text:{uz:"Muallifning fikricha, ixtiro ko'pincha ko'p odamlarning asta-sekin hissasi natijasidir.", en:"The writer believes invention is often the result of gradual contributions by many people."}, options:['YES','NO','NOT GIVEN'], answer:'YES', explain:{uz:"1-xatboshida aynan shu fikr ilgari surilgan.", en:"This is the main claim in the first paragraph."} },
        { id:'R15', type:'ynng', num:15, text:{uz:"Thomas Edison elektr chiroqni birinchi bo'lib yaratgan shaxs edi.", en:"Thomas Edison was the first person to create an electric light."}, options:['YES','NO','NOT GIVEN'], answer:'NO', explain:{uz:"Matnda undan oldin ham ishlaydigan variantlar bo'lgani aytilgan.", en:"The passage states others produced working versions earlier."} },
        { id:'R16', type:'mcq', num:16, text:{uz:"Edisonning asosiy hissasi nimada bo'lgan?", en:"What was Edison's key contribution?"}, options:['A. Discovering electricity','B. Refining designs and building a practical system','C. Inventing the first filament'], answer:'B', explain:{uz:"2-xatboshida dizaynni takomillashtirish va tizim yaratish aytilgan.", en:"Paragraph two highlights refining designs and creating a practical system."} },
        { id:'R17', type:'tfng', num:17, text:{uz:"Innovatsiya odatda hamkorlik va avvalgi bilimlarga tayanadi.", en:"Innovation usually depends on collaboration and prior knowledge."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'TRUE', explain:{uz:"3-xatboshida hamkorlik va oldingi tadqiqotlar muhimligi aytilgan.", en:"Paragraph three states progress depends on collaboration and previous research."} },
        { id:'R18', type:'mcq', num:18, text:{uz:"Muallif ixtironi qanday jarayon deb bilishni taklif qiladi?", en:"How does the writer suggest invention should be understood?"}, options:['A. As a purely individual act','B. As a social process','C. As a matter of luck'], answer:'B', explain:{uz:"Oxirgi xatboshida ixtiro ijtimoiy jarayon sifatida ta'riflanadi.", en:"The final paragraph describes invention as a social process."} },
        { id:'R19', type:'fill', num:19, text:{uz:"Innovatsiyani qo'llab-quvvatlash ta'lim va ___ muassasalariga sarmoya kiritishni talab qiladi.", en:"Supporting innovation requires investing in education and ___ institutions."}, answer:['research'], explain:{uz:"Oxirgi xatboshida research institutions tilga olingan.", en:"The last paragraph mentions research institutions."} },
        { id:'R20', type:'tfng', num:20, text:{uz:"Muallif ijodkorlik va shaxsiy tushunchaning ahamiyatini butunlay inkor etadi.", en:"The writer completely denies the importance of creativity and individual insight."}, options:['TRUE','FALSE','NOT GIVEN'], answer:'FALSE', explain:{uz:"Muallif ularning ahamiyatini inkor etmasligini aniq aytgan.", en:"The passage states this does not diminish creativity or individual insight."} }
      ]
    }
  ],
  get questions(){ return this.passages.flatMap(p=>p.questions.map(q=>({...q, passageId:p.id}))); }
};