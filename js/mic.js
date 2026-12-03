(function(){
  const Mic = {};
  Mic.supported = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  Mic.isFile = location.protocol === 'file:';

  function isSecure(){ return window.isSecureContext || location.hostname === 'localhost' || location.hostname === '127.0.0.1'; }

  function openDB(){
    return new Promise((res, rej)=>{
      if(!('indexedDB' in window)) { rej(new Error('IndexedDB not supported')); return; }
      const req = indexedDB.open('ielts_demo_db', 1);
      req.onupgradeneeded = e=>{
        const db=e.target.result;
        if(!db.objectStoreNames.contains('recordings')){
          const st=db.createObjectStore('recordings',{keyPath:'id'});
          st.createIndex('qid','qid',{unique:false});
          st.createIndex('createdAt','createdAt',{unique:false});
        }
      };
      req.onsuccess = ()=> res(req.result);
      req.onerror = ()=> rej(req.error);
    });
  }
  async function dbPut(rec){ const db=await openDB(); return new Promise((res,rej)=>{ const tx=db.transaction('recordings','readwrite'); tx.objectStore('recordings').put(rec); tx.oncomplete=()=>{ db.close(); res(rec); }; tx.onerror=()=>{ db.close(); rej(tx.error); }; }); }
  async function dbGetAll(){ const db=await openDB(); return new Promise((res,rej)=>{ const tx=db.transaction('recordings','readonly'); const r=tx.objectStore('recordings').getAll(); r.onsuccess=()=>{ db.close(); res(r.result||[]); }; r.onerror=()=>{ db.close(); rej(r.error); }; }); }
  async function dbGetByQid(qid){ const db=await openDB(); return new Promise((res,rej)=>{ const tx=db.transaction('recordings','readonly'); const idx=tx.objectStore('recordings').index('qid'); const r=idx.getAll(qid); r.onsuccess=()=>{ db.close(); res(r.result||[]); }; r.onerror=()=>{ db.close(); rej(r.error); }; }); }
  async function dbDelete(id){ const db=await openDB(); return new Promise((res,rej)=>{ const tx=db.transaction('recordings','readwrite'); tx.objectStore('recordings').delete(id); tx.oncomplete=()=>{ db.close(); res(); }; tx.onerror=()=>{ db.close(); rej(tx.error); }; }); }

  Mic.envMessage = function(lang){
    const uz = (lang||'uz') === 'uz';
    if(Mic.isFile) return {ok:false, type:'file', msg: uz ? 'Mikrofon file:// rejimida ishlamasligi mumkin. Saytni localhost yoki HTTPS (masalan Netlify) orqali oching.' : 'Microphone may not work on file://. Please open via localhost or HTTPS (e.g. Netlify).'};
    if(!isSecure()) return {ok:false, type:'insecure', msg: uz ? 'Mikrofon faqat HTTPS yoki localhost da ishlaydi.' : 'Microphone works only on HTTPS or localhost.'};
    if(!Mic.supported) return {ok:false, type:'unsupported', msg: uz ? 'Brauzeringiz audio yozishni qo\'llab-quvvatlamaydi.' : 'Your browser does not support audio recording.'};
    return {ok:true};
  };

  Mic.requestPermission = async function(){
    const env = Mic.envMessage(window.I18N ? I18N.getLang() : 'uz');
    if(!env.ok){ const err = new Error(env.msg); err.code = env.type; throw err; }
    try{
      const stream = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation:true, noiseSuppression:true}});
      let devices = [];
      try{ devices = (await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audioinput'); }catch(e){}
      return {stream, devices};
    }catch(e){
      const uz = (window.I18N ? I18N.getLang() : 'uz') === 'uz';
      let msg = e.message || 'Microphone error';
      if(e.name==='NotAllowedError' || e.name==='PermissionDeniedError' || e.name==='SecurityError') msg = uz ? 'Mikrofon ruxsati berilmadi. Brauzer manzil satridagi qulflash ikonkasidan ruxsat bering va sahifani yangilang.' : 'Microphone permission denied. Allow access in browser site settings and reload.';
      else if(e.name==='NotFoundError' || e.name==='DevicesNotFoundError') msg = uz ? 'Mikrofon topilmadi. Qurilmangizga mikrofon ulanganini tekshiring.' : 'No microphone found. Please connect a microphone.';
      else if(e.name==='NotReadableError' || e.name==='TrackStartError') msg = uz ? 'Mikrofon band yoki boshqa ilova ishlatayapti.' : 'Microphone is busy or in use by another app.';
      const err = new Error(msg); err.name = e.name; throw err;
    }
  };

  function pickMime(){
    const types = ['audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus','audio/mp4','audio/mpeg'];
    for(const t of types){ if(window.MediaRecorder && MediaRecorder.isTypeSupported(t)) return t; }
    return '';
  }
  function extFromMime(m){ if(!m) return '.webm'; if(m.includes('ogg')) return '.ogg'; if(m.includes('mp4')) return '.m4a'; if(m.includes('mpeg')) return '.mp3'; if(m.includes('wav')) return '.wav'; return '.webm'; }
  Mic.extFromMime = extFromMime;

  Mic.createSession = async function({onWave, onTime}={}){
    const {stream} = await Mic.requestPermission();
    const mime = pickMime();
    let rec;
    try { rec = new MediaRecorder(stream, mime?{mimeType:mime}:undefined); }
    catch(e){ stream.getTracks().forEach(t=>t.stop()); throw e; }
    const chunks = [];
    rec.ondataavailable = e=>{ if(e.data && e.data.size>0) chunks.push(e.data); };

    let audioCtx, analyser, dataArray, source, rafId;
    try{
      const AC = window.AudioContext || window.webkitAudioContext;
      if(AC){
        audioCtx = new AC();
        analyser = audioCtx.createAnalyser(); analyser.fftSize = 1024;
        source = audioCtx.createMediaStreamSource(stream); source.connect(analyser);
        dataArray = new Uint8Array(analyser.fftSize);
        const draw = ()=>{ if(!analyser) return; analyser.getByteTimeDomainData(dataArray); if(onWave) onWave(dataArray); rafId = requestAnimationFrame(draw); };
        draw();
      }
    }catch(e){ /* waveform optional */ }

    let startTime=0, elapsed=0, timerId=null, running=false;
    function startTimer(){ startTime = Date.now() - elapsed*1000; timerId = setInterval(()=>{ elapsed = (Date.now()-startTime)/1000; if(onTime) onTime(elapsed); }, 200); }
    function stopTimer(){ if(timerId){ clearInterval(timerId); timerId=null; } }
    function cleanup(){
      if(rafId) cancelAnimationFrame(rafId); rafId=null;
      try{ source && source.disconnect(); }catch(e){}
      try{ analyser && analyser.disconnect(); }catch(e){}
      try{ if(audioCtx && audioCtx.state!=='closed') audioCtx.close(); }catch(e){}
      stream.getTracks().forEach(t=>{ try{t.stop();}catch(e){} });
    }

    return {
      stream, mime: rec.mimeType || mime || 'audio/webm',
      start(){ if(running) return; chunks.length=0; elapsed=0; try{ rec.start(250); }catch(e){ rec.start(); } running=true; startTimer(); },
      stop(){ return new Promise((resolve,reject)=>{
        if(!running){ cleanup(); resolve(null); return; }
        rec.onstop = ()=>{
          running=false; stopTimer();
          const blob = new Blob(chunks, {type: rec.mimeType || mime || 'audio/webm'});
          const url = URL.createObjectURL(blob);
          cleanup();
          resolve({blob, url, mime: rec.mimeType || mime || 'audio/webm', duration: elapsed});
        };
        rec.onerror = (e)=>{ running=false; stopTimer(); cleanup(); reject(e.error||e); };
        try{ rec.stop(); }catch(e){ running=false; stopTimer(); cleanup(); reject(e); }
      }); },
      cancel(){ if(!running){ cleanup(); return; } running=false; stopTimer(); try{ if(rec.state!=='inactive') rec.stop(); }catch(e){} cleanup(); },
      getElapsed(){ return elapsed; }
    };
  };

  Mic.saveRecording = async function({qid, name, blob, mime, duration}){
    const id = (qid||'rec') + '_' + Date.now() + '_' + Math.random().toString(36).slice(2,6);
    const rec = {id, qid: qid||'standalone', name: name||('Recording ' + new Date().toLocaleString()), blob, mime: mime||'audio/webm', duration: duration||0, createdAt: Date.now()};
    await dbPut(rec);
    return rec;
  };
  Mic.listRecordings = async function(qid){
    try{
      const all = qid ? await dbGetByQid(qid) : await dbGetAll();
      return all.sort((a,b)=>b.createdAt-a.createdAt).map(r=>({ ...r, url: r.blob ? URL.createObjectURL(r.blob) : null }));
    }catch(e){ return []; }
  };
  Mic.updateRecordingName = async function(id, name){
    try{
      const db = await openDB();
      return new Promise((res,rej)=>{
        const tx=db.transaction('recordings','readwrite'); const store=tx.objectStore('recordings');
        const req=store.get(id);
        req.onsuccess=()=>{ const rec=req.result; if(rec){ rec.name=name; store.put(rec); } };
        tx.oncomplete=()=>{ db.close(); res(); }; tx.onerror=()=>{ db.close(); rej(tx.error); };
      });
    }catch(e){}
  };
  Mic.deleteRecording = async function(id){ try{ return await dbDelete(id); }catch(e){} };
  Mic.downloadRecording = function(rec, filename){
    try{
      const url = rec.url || (rec.blob ? URL.createObjectURL(rec.blob) : null);
      if(!url) return;
      const a = document.createElement('a'); a.href=url; a.download = filename || ((rec.name||'recording').replace(/[^\w\-]+/g,'_') + extFromMime(rec.mime)); document.body.appendChild(a); a.click(); setTimeout(()=>a.remove(), 100);
    }catch(e){}
  };

  Mic.drawWaveform = function(canvas, dataArray, opts={}){
    if(!canvas) return;
    const dpr = window.devicePixelRatio||1;
    const w = canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    const ctx = canvas.getContext('2d'); if(!ctx) return;
    ctx.clearRect(0,0,w,h);
    if(!dataArray){ Mic.drawIdleWave(canvas); return; }
    const grad = ctx.createLinearGradient(0,0,w,0);
    grad.addColorStop(0, opts.c1||'#1b6b63'); grad.addColorStop(0.5, opts.c2||'#2a9d8f'); grad.addColorStop(1, opts.c3||'#d4a017');
    ctx.lineWidth = 2*dpr; ctx.strokeStyle = grad; ctx.lineJoin='round'; ctx.beginPath();
    const slice = w / dataArray.length; let x=0;
    for(let i=0;i<dataArray.length;i++){ const v = dataArray[i]/128.0; const y = v*h/2; if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y); x+=slice; }
    ctx.lineTo(w,h/2); ctx.stroke();
    // glow
    ctx.globalAlpha = 0.18; ctx.lineWidth = 6*dpr; ctx.stroke(); ctx.globalAlpha = 1;
  };
  Mic.drawIdleWave = function(canvas){
    if(!canvas) return; const dpr=window.devicePixelRatio||1; const w=canvas.width=Math.max(1,Math.floor(canvas.clientWidth*dpr)); const h=canvas.height=Math.max(1,Math.floor(canvas.clientHeight*dpr));
    const ctx=canvas.getContext('2d'); if(!ctx) return; ctx.clearRect(0,0,w,h);
    ctx.strokeStyle='rgba(100,120,160,0.35)'; ctx.lineWidth=2*dpr; ctx.beginPath(); ctx.moveTo(0,h/2);
    for(let x=0;x<=w;x+=4*dpr){ ctx.lineTo(x, h/2 + Math.sin(x/(18*dpr))*2*dpr); }
    ctx.stroke();
  };

  Mic.formatDuration = function(sec){
    sec = Math.max(0, Math.floor(sec||0)); const m=Math.floor(sec/60), s=sec%60; return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  };

  window.MicKit = Mic;
})();