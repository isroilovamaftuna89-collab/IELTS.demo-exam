(function(){
  // IELTS Listening band conversion (out of 40)
  function bandFromRaw(raw, total=40){
    if(total !== 40){
      // scale to 40
      raw = Math.round((raw / total) * 40);
    }
    raw = Math.max(0, Math.min(40, raw));
    const table = [
      [39,40,9.0],[37,38,8.5],[35,36,8.0],[32,34,7.5],[30,31,7.0],[26,29,6.5],
      [23,25,6.0],[18,22,5.5],[16,17,5.0],[13,15,4.5],[10,12,4.0],[8,9,3.5],
      [6,7,3.0],[4,5,2.5],[3,3,2.0],[2,2,1.5],[1,1,1.0],[0,0,0.0]
    ];
    for(const [lo,hi,band] of table){ if(raw>=lo && raw<=hi) return band; }
    return 0;
  }

  function roundToHalf(band){
    // IELTS overall rounding: .25 down to .0, .75 up to next .0
    const base = Math.floor(band);
    const frac = band - base;
    if(frac < 0.25) return base;
    if(frac < 0.75) return base + 0.5;
    return base + 1.0;
  }

  function roundSectionBand(b){ // to nearest 0.5
    return Math.round(b*2)/2;
  }

  function overallBand(bands){ // array of 4 numbers (0-9)
    const avg = bands.reduce((a,b)=>a+b,0)/bands.length;
    return roundToHalf(avg);
  }

  function cefrFromBand(band){
    if(band >= 8.5) return { code:'C2', levelUz:'Expert (Mutaxassis)', levelEn:'Expert / Proficient', descUz:"Tilni deyarli mukammal biladi, murakkab mavzularda erkin muloqot qiladi.", descEn:"Has full operational command of the language; handles complex detailed argumentation.", color:'#6b705c' };
    if(band >= 7.0) return { code:'C1', levelUz:'Advanced (Yuqori)', levelEn:'Advanced', descUz:"Murakkab matnlarni tushunadi va o'z fikrini ravon ifodalaydi.", descEn:"Can use language flexibly and effectively for social, academic and professional purposes.", color:'#1b6b63' };
    if(band >= 6.0) return { code:'B2', levelUz:'Upper Intermediate', levelEn:'Upper Intermediate', descUz:"Asosiy g'oyalarni tushunadi va tanish mavzularda mustaqil muloqot qiladi.", descEn:"Can interact with a degree of fluency and spontaneity with native speakers.", color:'#2a9d8f' };
    if(band >= 5.0) return { code:'B1', levelUz:'Intermediate (O\'rta)', levelEn:'Intermediate', descUz:"Kundalik mavzularda oddiy va bog'liq matnlar tuza oladi.", descEn:"Can deal with most situations likely to arise whilst travelling and describe experiences.", color:'#059669' };
    if(band >= 4.0) return { code:'A2', levelUz:'Elementary (Boshlang\'ich)', levelEn:'Elementary', descUz:"Oddiy iboralar va kundalik ma'lumotlarni tushunadi va ishlata oladi.", descEn:"Can communicate in simple and routine tasks requiring a simple exchange of information.", color:'#d97706' };
    if(band >= 3.0) return { code:'A1', levelUz:'Beginner (Boshlovchi)', levelEn:'Beginner', descUz:"Juda oddiy iboralarni tushunadi va ishlatadi.", descEn:"Can understand and use familiar everyday expressions and very basic phrases.", color:'#ea580c' };
    return { code:'Pre-A1', levelUz:'Boshlang\'ichgacha', levelEn:'Pre-A1 / Starter', descUz:"Hozircha til bilish darajasi juda past, asosiy bilimlarni o'rganish kerak.", descEn:"Can understand very limited basic expressions; needs to build foundational skills.", color:'#dc2626' };
  }

  // Writing AI/criteria: TR/TA, CC, LR, GRA each 0-9. Task2 weight 2/3.
  function writingBand(task1Crit, task2Crit){
    const avg = (c)=>{ const v=[c.tr||0,c.cc||0,c.lr||0,c.gra||0].map(Number); return v.reduce((a,b)=>a+b,0)/4; };
    const t1 = roundSectionBand(avg(task1Crit||{}));
    const t2 = roundSectionBand(avg(task2Crit||{}));
    if(!t1 && !t2) return 0;
    if(!t2) return t1;
    if(!t1) return t2;
    const weighted = (t1 + t2*2) / 3;
    return roundSectionBand(weighted);
  }
  // Speaking: FC, LR, GRA, P
  function speakingBand(crit){
    const v=[crit.fc||0,crit.lr||0,crit.gra||0,crit.p||0].map(Number);
    if(v.every(x=>x===0)) return 0;
    return roundSectionBand(v.reduce((a,b)=>a+b,0)/4);
  }
  function bandFromCriteria(obj, keys){
    const vals = keys.map(k=>Number((obj||{})[k]||0));
    if(vals.every(x=>x===0)) return 0;
    return roundSectionBand(vals.reduce((a,b)=>a+b,0)/vals.length);
  }

  function calcAll(state, data){
    const res = { sections: {}, overall: 0, cefr: null, incomplete: false };
    const sec = state.sections;
    // Listening
    if(data && data.listening){
      const total = data.listening.total;
      let correct = 0;
      data.listening.questions.forEach(q=>{ if(isCorrect(sec.listening.answers[q.id], q)) correct++; });
      const band = bandFromRaw(correct, total);
      res.sections.listening = { raw: correct, total, band, status: sec.listening.status };
    } else { res.sections.listening = { raw:0, total:0, band: sec.listening.band||0, status: sec.listening.status }; }
    // Reading
    if(data && data.reading){
      const total = data.reading.total;
      let correct = 0;
      data.reading.questions.forEach(q=>{ if(isCorrect(sec.reading.answers[q.id], q)) correct++; });
      const band = bandFromRaw(correct, total);
      res.sections.reading = { raw: correct, total, band, status: sec.reading.status };
    } else { res.sections.reading = { raw:0, total:0, band: sec.reading.band||0, status: sec.reading.status }; }
    // Writing
    const wmeta = sec.writing.meta || {};
    const wai = wmeta.ai || {};
    const wband = (wai.task1 && wai.task2)
      ? writingBand(wai.task1.criteria||{}, wai.task2.criteria||{})
      : writingBand(wmeta.task1||{}, wmeta.task2||{});
    res.sections.writing = { raw: null, total: null, band: wband, status: sec.writing.status, ai: wai };
    // Speaking
    const smeta = sec.speaking.meta || {};
    const sai = smeta.ai || {};
    const sband = (sai.criteria)
      ? speakingBand(sai.criteria||{})
      : speakingBand(smeta.self||{});
    res.sections.speaking = { raw: null, total: null, band: sband, status: sec.speaking.status, ai: sai };

    // Not started = 0 band per user request; always average 4
    const bands = [res.sections.listening.band||0, res.sections.reading.band||0, res.sections.writing.band||0, res.sections.speaking.band||0];
    const anyNotStarted = ['listening','reading','writing','speaking'].some(k=> sec[k].status==='not_started');
    res.incomplete = anyNotStarted || ['listening','reading','writing','speaking'].some(k=> sec[k].status!=='completed');
    res.overall = overallBand(bands);
    res.cefr = cefrFromBand(res.overall);
    res.bands = bands;
    return res;
  }

  function normalizeAnswer(a){
    if(a === undefined || a === null) return '';
    return String(a).trim().toLowerCase().replace(/\s+/g,' ');
  }
  function isCorrect(userAns, q){
    if(userAns === undefined || userAns === null || userAns === '') return false;
    if(q.type === 'mcq' || q.type === 'tfng' || q.type === 'ynng' || q.type === 'match'){
      return normalizeAnswer(userAns) === normalizeAnswer(q.answer);
    }
    if(q.type === 'fill'){
      const ua = normalizeAnswer(userAns);
      const acc = Array.isArray(q.answer) ? q.answer : [q.answer];
      return acc.map(normalizeAnswer).includes(ua);
    }
    return normalizeAnswer(userAns) === normalizeAnswer(q.answer);
  }

  window.Score = { bandFromRaw, roundToHalf, roundSectionBand, overallBand, cefrFromBand, writingBand, speakingBand, bandFromCriteria, calcAll, isCorrect, normalizeAnswer };
})();
