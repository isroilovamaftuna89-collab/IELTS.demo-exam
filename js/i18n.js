(function(){
  const dict = {
    uz: {
      brand: "IELTS.DEMO-EXAM", lang: "UZ", splash_sub: "Haqiqiy formatdagi IELTS imtihon simulyatori",
      splash_start: "Boshlash", splash_loading: "Yuklanmoqda...",
      profile_title: "Shaxsiy ma'lumotlar", profile_sub: "Testni boshlashdan oldin ma'lumotlaringizni kiriting",
      first_name: "Ism", last_name: "Familiya", phone: "Telefon raqami", gender: "Jins",
      age: "Yosh", location: "Yashash joyi", male: "Erkak", female: "Ayol",
      start_test: "Testni boshlash", required: "Majburiy maydon", invalid_phone: "Telefon raqamini to'liq kiriting",
      invalid_age: "Yosh 16 dan 70 gacha bo'lishi kerak", invalid_name: "Faqat harflar, 2-50 belgi",
      menu_title: "Test bo'limini tanlang", menu_sub: "Bo'limni alohida yoki to'liq test sifatida yeching",
      full_test: "To'liq test (4 bo'lim)", full_test_desc: "Listening, Reading, Writing, Speaking ketma-ket",
      listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking",
      listening_desc: "4 qism, 30 daqiqa. Audio tinglash va savollarga javob.",
      reading_desc: "3 akademik matn, 60 daqiqa. Matn asosida savollar.",
      writing_desc: "2 topshiriq, 60 daqiqa. Grafik tahlili va esse.",
      speaking_desc: "3 qism, 11-14 daqiqa. Savollar va cue card.",
      continue: "Davom etish", back: "Orqaga", next: "Keyingi", prev: "Oldingi",
      finish: "Tugatish", finish_section: "Bo'limni tugatish", finish_exam: "Examni yakunlash",
      confirm_finish: "Examni yakunlamoqchimisiz?", confirm_desc: "Boshlanmagan bo'limlar 0 band deb hisoblanadi.",
      cancel: "Bekor qilish", yes_finish: "Ha, tugatish", completed: "Bajarildi", in_progress: "Jarayonda", not_started: "Boshlanmagan",
      questions: "Savollar", answered: "Javob berilgan", flag: "Belgilash", unflag: "Belgini olish", time_left: "Qolgan vaqt",
      play: "Ijro etish", replay: "Qayta tinglash", pause: "Pauza", stop: "To'xtatish",
      words: "so'z", word_count: "So'zlar soni", submit: "Yuborish", save: "Saqlash",
      your_answer: "Javobingiz", correct_answer: "To'g'ri javob", explanation: "Izoh",
      result_title: "Natijangiz", overall_band: "Umumiy band", band: "Band", level: "Daraja",
      print: "Chop etish", review: "Javoblarni ko'rish", home: "Bosh sahifa", incomplete: "To'liq bo'lmagan exam",
      dark_mode: "Tungi rejim", light_mode: "Kunduzgi rejim", profile: "Profil", edit: "Tahrirlash",
      welcome: "Xush kelibsiz", select_location: "Tanlang", other: "Boshqa",
      task1: "1-topshiriq", task2: "2-topshiriq", part: "Qism", preparation: "Tayyorlanish", speaking_time: "Gapirish vaqti",
      record: "Yozib olish", recording: "Yozilmoqda", play_recording: "Yozuvni tinglash", type_answer: "Javobingizni yozing...",
      write_here: "Bu yerga yozing...", min_words: "Kamida", minutes: "daqiqa", seconds: "soniya",
      section_done: "Bo'lim tugadi!", next_section: "Keyingi bo'lim", time_up: "Vaqt tugadi!",
      continue_exam: "Davom ettirasizmi?", resume: "Davom ettirish", start_new: "Yangi boshlash",
      ai_assess: "AI baholash", ai_grade_btn: "AI bilan baholash", ai_grading: "AI baholamoqda...", ai_grade_done: "AI baholash tayyor", ai_not_graded: "Hali baholanmagan. Tugmani bosing.", ai_graded_at: "Baholandi: ", ai_assess_desc: "AI javobingizni IELTS mezonlari bo'yicha tekshiradi.", ai_speaking_desc: "AI yozma javoblaringiz asosida Speaking mezonlarini baholaydi.", band_score: "Band ball", criterion: "Mezon",
      analysis: "Javoblar tahlili", correct: "To'g'ri", wrong: "Noto'g'ri", unanswered: "Javobsiz",
      play_audio: "Audioni tinglang", audio_note: "Ovoz brauzer orqali o'qiladi (TTS).",
      mic_note: "Mikrofondan foydalanish uchun ruxsat bering yoki matn kiriting.",
      mic_permission: "Mikrofon ruxsati", mic_allow: "Ruxsat berish", mic_denied: "Mikrofon ruxsati berilmadi", mic_not_found: "Mikrofon topilmadi", mic_busy: "Mikrofon band", mic_test: "Mikrofon testi", mic_ready: "Mikrofon tayyor",
      voice_recorder: "Ovoz yozgich", recorder_desc: "Mikrofon orqali ovoz yozing, tinglang va yuklab oling", tap_to_record: "Yozish uchun bosing", recording_name: "Yozuv nomi (ixtiyoriy)", recorder_hint: "Yozuvlar brauzeringizda saqlanadi va qayta kirganda ham qoladi.", saved_recordings: "Saqlangan yozuvlar", refresh: "Yangilash", no_recordings: "Hozircha yozuvlar yo'q", recording_now: "Yozilmoqda...", stop_recording: "To'xtatish", saved: "Saqlandi", download: "Yuklab olish", del: "O'chirish", rename: "Nomlash", rec_sec: "sek",
      examiner: "Imtihonchi", listen_examiner: "Imtihonchini tinglash", start_speaking: "Speakingni boshlash", your_turn: "Sizning navbatingiz", send_answer: "Javobni saqlash", auto_saved: "Avtomatik saqlandi", mic_env_warn: "Mikrofon HTTPS yoki localhost da to'liq ishlaydi.",
      cue_card: "Cue Card", describe_topic: "Quyidagi mavzu haqida gapiring",
      listening_note: "Har bir qism avtomatik o'qiladi. Diqqat bilan tinglang."
    },
    en: {
      brand: "IELTS.DEMO-EXAM", lang: "EN", splash_sub: "Real-format IELTS exam simulator",
      splash_start: "Start", splash_loading: "Loading...",
      profile_title: "Personal Information", profile_sub: "Enter your details before starting the test",
      first_name: "First name", last_name: "Last name", phone: "Phone number", gender: "Gender",
      age: "Age", location: "Location", male: "Male", female: "Female",
      start_test: "Start Test", required: "Required field", invalid_phone: "Enter a complete phone number",
      invalid_age: "Age must be between 16 and 70", invalid_name: "Letters only, 2-50 characters",
      menu_title: "Choose a test section", menu_sub: "Take a single section or the full test",
      full_test: "Full Test (4 sections)", full_test_desc: "Listening, Reading, Writing, Speaking in sequence",
      listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking",
      listening_desc: "4 parts, 30 minutes. Listen to audio and answer questions.",
      reading_desc: "3 academic passages, 60 minutes. Answer questions based on texts.",
      writing_desc: "2 tasks, 60 minutes. Chart analysis and essay.",
      speaking_desc: "3 parts, 11-14 minutes. Questions and cue card.",
      continue: "Continue", back: "Back", next: "Next", prev: "Previous",
      finish: "Finish", finish_section: "Finish Section", finish_exam: "Finish Exam",
      confirm_finish: "Finish the exam?", confirm_desc: "Sections not started will be counted as Band 0.",
      cancel: "Cancel", yes_finish: "Yes, finish", completed: "Completed", in_progress: "In progress", not_started: "Not started",
      questions: "Questions", answered: "Answered", flag: "Flag", unflag: "Unflag", time_left: "Time left",
      play: "Play", replay: "Replay", pause: "Pause", stop: "Stop",
      words: "words", word_count: "Word count", submit: "Submit", save: "Save",
      your_answer: "Your answer", correct_answer: "Correct answer", explanation: "Explanation",
      result_title: "Your Results", overall_band: "Overall Band", band: "Band", level: "Level",
      print: "Print", review: "Review Answers", home: "Home", incomplete: "Incomplete exam",
      dark_mode: "Dark mode", light_mode: "Light mode", profile: "Profile", edit: "Edit",
      welcome: "Welcome", select_location: "Select", other: "Other",
      task1: "Task 1", task2: "Task 2", part: "Part", preparation: "Preparation", speaking_time: "Speaking time",
      record: "Record", recording: "Recording", play_recording: "Play recording", type_answer: "Type your answer...",
      write_here: "Write here...", min_words: "Minimum", minutes: "minutes", seconds: "seconds",
      section_done: "Section complete!", next_section: "Next section", time_up: "Time is up!",
      continue_exam: "Continue your exam?", resume: "Resume", start_new: "Start new",
      ai_assess: "AI assessment", ai_grade_btn: "Grade with AI", ai_grading: "AI is grading...", ai_grade_done: "AI grading ready", ai_not_graded: "Not graded yet. Click the button.", ai_graded_at: "Graded: ", ai_assess_desc: "AI checks your response against IELTS criteria.", ai_speaking_desc: "AI evaluates speaking criteria from your written responses.", band_score: "Band score", criterion: "Criterion",
      analysis: "Answer analysis", correct: "Correct", wrong: "Wrong", unanswered: "Unanswered",
      play_audio: "Play audio", audio_note: "Audio is read by your browser (TTS).",
      mic_note: "Allow microphone access or type your answer.",
      mic_permission: "Microphone permission", mic_allow: "Allow access", mic_denied: "Microphone permission denied", mic_not_found: "Microphone not found", mic_busy: "Microphone busy", mic_test: "Mic test", mic_ready: "Microphone ready",
      voice_recorder: "Voice Recorder", recorder_desc: "Record your voice, listen and download", tap_to_record: "Tap to record", recording_name: "Recording name (optional)", recorder_hint: "Recordings are saved in your browser and persist after reload.", saved_recordings: "Saved recordings", refresh: "Refresh", no_recordings: "No recordings yet", recording_now: "Recording...", stop_recording: "Stop", saved: "Saved", download: "Download", del: "Delete", rename: "Rename", rec_sec: "sec",
      examiner: "Examiner", listen_examiner: "Listen to examiner", start_speaking: "Start Speaking", your_turn: "Your turn", send_answer: "Save answer", auto_saved: "Auto-saved", mic_env_warn: "Microphone works best on HTTPS or localhost.",
      cue_card: "Cue Card", describe_topic: "Describe the following topic",
      listening_note: "Each part is read automatically. Listen carefully."
    }
  };
  function getLang(){ return localStorage.getItem('ielts_lang') || 'uz'; }
  function setLang(l){ localStorage.setItem('ielts_lang', l); document.documentElement.lang = l; }
  function t(key){ const l=getLang(); return (dict[l]&&dict[l][key]) || (dict.en[key]) || key; }
  function apply(root=document){
    const l=getLang();
    root.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.getAttribute('data-i18n'); if(dict[l][k]) el.textContent = dict[l][k]; });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{ const k=el.getAttribute('data-i18n-placeholder'); if(dict[l][k]) el.placeholder = dict[l][k]; });
    root.querySelectorAll('[data-i18n-title]').forEach(el=>{ const k=el.getAttribute('data-i18n-title'); if(dict[l][k]) el.title = dict[l][k]; });
    document.documentElement.lang = l;
    document.querySelectorAll('.lang-toggle-label').forEach(el=> el.textContent = l.toUpperCase());
  }
  function toggle(){ setLang(getLang()==='uz'?'en':'uz'); apply(); window.dispatchEvent(new CustomEvent('langchange',{detail:{lang:getLang()}})); }
  window.I18N = { t, getLang, setLang, apply, toggle, dict };
})();
