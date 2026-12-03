(function(){
  const clamp = (n,min,max)=>Math.max(min,Math.min(max,n));
  const roundHalf = (n)=>Math.round(n*2)/2;
  const avg = (arr)=>arr.length?arr.reduce((a,b)=>a+b,0)/arr.length:0;
  const words = (t)=>String(t||'').trim().match(/[A-Za-zÀ-ÿ']+/g)||[];
  const sentences = (t)=>String(t||'').split(/[.!?]+/).map(s=>s.trim()).filter(Boolean);
  const paragraphs = (t)=>String(t||'').split(/\n\s*\n|\n+/).map(s=>s.trim()).filter(Boolean);
  const lower = (t)=>String(t||'').toLowerCase();

  const CONNECTORS = ['however','moreover','furthermore','in addition','therefore','consequently','although','because','while','whereas','on the other hand','for example','for instance','in conclusion','overall','to summarise','firstly','secondly','finally','in contrast','as a result','despite','nevertheless','meanwhile','similarly'];
  const ACADEMIC = ['significant','proportion','percentage','trend','increase','decrease','fluctuate','stable','approximately','respectively','contribute','impact','beneficial','drawback','perspective','opinion','evidence','consequently','furthermore','nevertheless'];
  const FILLERS = ['um','uh','erm','like','you know','kind of','sort of'];

  function lexicalStats(text){
    const ws = words(text).map(w=>w.toLowerCase());
    const uniq = new Set(ws);
    const ttr = ws.length ? uniq.size/ws.length : 0;
    const long = ws.filter(w=>w.length>=7).length;
    return {count:ws.length, uniq:uniq.size, ttr, longRatio: ws.length?long/ws.length:0};
  }
  function grammarSignals(text){
    const t = String(text||'');
    const issues = [];
    const sents = sentences(t);
    const commaSplices = (t.match(/,\s*(?:and|but|so)\s+[a-z]/g)||[]).length;
    const repeatedSpace = (t.match(/\s{3,}/g)||[]).length;
    const lowerI = (t.match(/\bi\b/g)||[]).length; // rough
    const noPunctEnd = sents.length===0 && words(t).length>20 ? 1 : 0;
    const avgLen = sents.length ? avg(sents.map(s=>words(s).length)) : words(t).length;
    if(avgLen>32) issues.push('long');
    if(avgLen>0 && avgLen<6) issues.push('short');
    if(commaSplices>2) issues.push('comma');
    if(lowerI>2) issues.push('case');
    if(repeatedSpace>0) issues.push('space');
    if(noPunctEnd) issues.push('punct');
    return {sents:sents.length, avgLen, issues};
  }
  function connectorCount(text){ const l=lower(text); return CONNECTORS.filter(c=>l.includes(c)).length; }
  function academicCount(text){ const l=lower(text); return ACADEMIC.filter(c=>l.includes(c)).length; }
  function hasExamples(text){ return /for example|for instance|such as|e\.g\.|including|like\b/.test(lower(text)); }
  function hasOpinion(text){ return /i believe|i think|in my opinion|i agree|i disagree|from my perspective|i would argue/.test(lower(text)); }
  function paragraphScore(text, minParas){ const p=paragraphs(text).length; if(p>=minParas) return 1; if(p===minParas-1) return 0.7; if(p>=1) return 0.4; return 0; }

  function bandFromScore(score){ // score 0..1
    const b = 3 + score*6; // 3-9
    return clamp(roundHalf(b), 0, 9);
  }

  function feedbackLine(uz, en){ return {uz,en}; }

  function gradeWritingTask1(text, prompt){
    const lex = lexicalStats(text);
    const gr = grammarSignals(text);
    const conn = connectorCount(text);
    const acad = academicCount(text);
    const wc = lex.count;
    const target = 150;
    const coverage = Math.min(1, wc/target);
    const lenScore = wc>=150 ? 1 : wc>=120 ? 0.75 : wc>=80 ? 0.5 : wc>=40 ? 0.3 : 0.1;
    const para = paragraphScore(text, 3);
    const hasOverview = /overall|in general|it is clear|it can be seen/.test(lower(text));
    const hasCompare = /compared|whereas|while|higher|lower|more than|less than|in contrast|respectively/.test(lower(text));
    const ta = clamp((lenScore*0.45) + (hasOverview?0.2:0.05) + (hasCompare?0.2:0.05) + (Math.min(1,acad/5)*0.15), 0, 1);
    const cc = clamp((para*0.45) + (Math.min(1,conn/4)*0.35) + (gr.sents>=3?0.2:0.05), 0, 1);
    const lr = clamp((Math.min(1,lex.ttr/0.55)*0.4) + (Math.min(1,lex.longRatio/0.18)*0.25) + (Math.min(1,acad/6)*0.35), 0, 1);
    const graAcc = gr.issues.length===0 ? 1 : gr.issues.length<=2 ? 0.75 : gr.issues.length<=4 ? 0.55 : 0.35;
    const graRange = clamp(Math.min(1, gr.avgLen/18) * 0.5 + Math.min(1, gr.sents/6)*0.5, 0, 1);
    const gra = clamp(graAcc*0.65 + graRange*0.35, 0, 1);
    const criteria = { tr: bandFromScore(ta), cc: bandFromScore(cc), lr: bandFromScore(lr), gra: bandFromScore(gra) };
    const notes = [];
    if(wc < 150) notes.push(feedbackLine(`Task 1 uchun kamida 150 so'z tavsiya etiladi (hozir: ${wc}).`, `At least 150 words are recommended for Task 1 (current: ${wc}).`));
    if(!hasOverview) notes.push(feedbackLine('Umumiy xulosa/overview qo‘shing.', 'Add a clear overview sentence.'));
    if(!hasCompare) notes.push(feedbackLine('Asosiy taqqoslashlarni aniqroq yozing.', 'Make key comparisons more explicit.'));
    if(conn < 2) notes.push(feedbackLine('Bog‘lovchi so‘zlardan ko‘proq foydalaning.', 'Use more linking words and cohesive devices.'));
    if(gr.issues.includes('long')) notes.push(feedbackLine('Ba’zi gaplar juda uzun; qisqartiring.', 'Some sentences are very long; consider splitting them.'));
    if(!notes.length) notes.push(feedbackLine('Yaxshi tuzilgan javob. Tafsilot va aniqlikni saqlang.', 'Well-structured response. Maintain detail and precision.'));
    return { criteria, feedback: notes, stats: {words:wc, sentences:gr.sents, paragraphs:paragraphs(text).length, connectors:conn} };
  }

  function gradeWritingTask2(text){
    const lex = lexicalStats(text);
    const gr = grammarSignals(text);
    const conn = connectorCount(text);
    const acad = academicCount(text);
    const wc = lex.count;
    const lenScore = wc>=250 ? 1 : wc>=200 ? 0.75 : wc>=140 ? 0.5 : wc>=80 ? 0.3 : 0.1;
    const para = paragraphScore(text, 4);
    const opinion = hasOpinion(text);
    const examples = hasExamples(text);
    const bothViews = /some people|others|while|whereas|on the one hand|on the other hand/.test(lower(text));
    const tr = clamp((lenScore*0.4) + (opinion?0.2:0.05) + (bothViews?0.2:0.08) + (examples?0.2:0.05), 0, 1);
    const cc = clamp((para*0.45) + (Math.min(1,conn/5)*0.35) + (gr.sents>=6?0.2:0.08), 0, 1);
    const lr = clamp((Math.min(1,lex.ttr/0.52)*0.4) + (Math.min(1,lex.longRatio/0.2)*0.25) + (Math.min(1,acad/7)*0.35), 0, 1);
    const graAcc = gr.issues.length===0 ? 1 : gr.issues.length<=2 ? 0.75 : gr.issues.length<=4 ? 0.55 : 0.35;
    const graRange = clamp(Math.min(1, gr.avgLen/20) * 0.45 + Math.min(1, gr.sents/8)*0.35 + (examples?0.2:0.05), 0, 1);
    const gra = clamp(graAcc*0.65 + graRange*0.35, 0, 1);
    const criteria = { tr: bandFromScore(tr), cc: bandFromScore(cc), lr: bandFromScore(lr), gra: bandFromScore(gra) };
    const notes = [];
    if(wc < 250) notes.push(feedbackLine(`Task 2 uchun kamida 250 so'z tavsiya etiladi (hozir: ${wc}).`, `At least 250 words are recommended for Task 2 (current: ${wc}).`));
    if(!opinion) notes.push(feedbackLine('O‘z nuqtai nazaringizni aniq ifodalang.', 'State your own opinion clearly.'));
    if(!bothViews) notes.push(feedbackLine('Har ikki qarashni muvozanatli muhokama qiling.', 'Discuss both views in a balanced way.'));
    if(!examples) notes.push(feedbackLine('Misollar yoki dalillar qo‘shing.', 'Support ideas with examples or evidence.'));
    if(conn < 3) notes.push(feedbackLine('Paragraflararo bog‘liqlikni kuchaytiring.', 'Strengthen cohesion between paragraphs.'));
    if(!notes.length) notes.push(feedbackLine('Javob yaxshi rivojlantirilgan. Argumentlarni yanada aniq misollar bilan mustahkamlang.', 'Well-developed response. Strengthen arguments with even clearer examples.'));
    return { criteria, feedback: notes, stats: {words:wc, sentences:gr.sents, paragraphs:paragraphs(text).length, connectors:conn} };
  }

  function gradeWriting(task1Text, task2Text){
    const t1 = gradeWritingTask1(task1Text||'');
    const t2 = gradeWritingTask2(task2Text||'');
    const t1Avg = avg(Object.values(t1.criteria));
    const t2Avg = avg(Object.values(t2.criteria));
    const overall = roundHalf((t1Avg + t2Avg*2)/3);
    return { task1:t1, task2:t2, overall, type:'ai' };
  }

  function gradeSpeaking(answersById, parts){
    // answersById: {id:text}
    const texts = [];
    (parts||[]).forEach(p=>{
      if(p.id===2){ texts.push(String(answersById['S_CUE']||'')); }
      else (p.questions||[]).forEach(q=> texts.push(String(answersById[q.id]||'')));
    });
    const combined = texts.filter(Boolean).join('\n');
    const lex = lexicalStats(combined);
    const gr = grammarSignals(combined);
    const conn = connectorCount(combined);
    const fillers = FILLERS.filter(f=>lower(combined).includes(f)).length;
    const wc = lex.count;
    const answered = texts.filter(t=>words(t).length>=5).length;
    const totalQ = texts.length || 1;
    const coverage = answered/totalQ;
    const lenScore = wc>=220 ? 1 : wc>=140 ? 0.8 : wc>=80 ? 0.6 : wc>=40 ? 0.4 : wc>0 ? 0.2 : 0;
    const fc = clamp((lenScore*0.45) + (coverage*0.3) + (Math.min(1,conn/4)*0.15) + (fillers>3?0.02:0.1), 0, 1);
    const lr = clamp((Math.min(1,lex.ttr/0.5)*0.45) + (Math.min(1,lex.longRatio/0.16)*0.25) + (Math.min(1,academicCount(combined)/4)*0.3), 0, 1);
    const graAcc = gr.issues.length===0 ? 1 : gr.issues.length<=2 ? 0.75 : gr.issues.length<=4 ? 0.55 : 0.35;
    const gra = clamp(graAcc*0.65 + Math.min(1,gr.sents/8)*0.35, 0, 1);
    // Pronunciation cannot be reliably measured from text/audio locally; estimate conservatively from fluency/length and mark as estimated.
    const p = clamp(fc*0.7 + (coverage*0.3), 0, 1);
    const criteria = { fc: bandFromScore(fc), lr: bandFromScore(lr), gra: bandFromScore(gra), p: bandFromScore(p) };
    const overall = roundHalf(avg(Object.values(criteria)));
    const notes = [];
    if(wc < 80) notes.push(feedbackLine('Ko‘proq to‘liq va batafsil javoblar bering.', 'Provide fuller, more detailed spoken/written responses.'));
    if(coverage < 0.6) notes.push(feedbackLine('Ko‘proq savollarga javob bering.', 'Answer more of the questions.'));
    if(fillers > 3) notes.push(feedbackLine('To‘ldiruvchi so‘zlarni kamaytirishga harakat qiling.', 'Try to reduce filler words and pauses.'));
    notes.push(feedbackLine('Talaffuz balli matn/yozuv asosida taxminiy baholandi; aniq baho uchun audio tahlil kerak.', 'Pronunciation is estimated from text/transcript; precise scoring requires audio analysis.'));
    if(!notes.length) notes.push(feedbackLine('Yaxshi javoblar. Ravonlik va misollarni ko‘paytiring.', 'Good responses. Increase fluency and examples.'));
    return { criteria, feedback: notes, stats: {words:wc, answered, total:totalQ, fillers}, overall, type:'ai' };
  }

  window.AIGrader = { gradeWriting, gradeSpeaking, roundHalf };
})();