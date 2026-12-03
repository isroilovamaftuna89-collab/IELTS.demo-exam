(function(){
  const Speech = {};
  Speech.supportsTTS = 'speechSynthesis' in window;
  Speech.supportsRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  let currentUtter = null;

  Speech.speak = (text, opts={}) => {
    if(!Speech.supportsTTS) return Promise.reject(new Error('TTS not supported'));
    window.speechSynthesis.cancel();
    return new Promise((resolve)=>{
      const u = new SpeechSynthesisUtterance(text);
      u.lang = opts.lang || 'en-GB';
      u.rate = opts.rate || 0.95;
      u.pitch = opts.pitch || 1;
      // try to pick an English voice
      const voices = window.speechSynthesis.getVoices();
      const en = voices.find(v=>/en-GB/i.test(v.lang)) || voices.find(v=>/en/i.test(v.lang));
      if(en) u.voice = en;
      u.onend = resolve; u.onerror = resolve;
      currentUtter = u;
      window.speechSynthesis.speak(u);
    });
  };
  Speech.stop = ()=>{ if(Speech.supportsTTS) window.speechSynthesis.cancel(); };
  Speech.pause = ()=>{ if(Speech.supportsTTS) window.speechSynthesis.pause(); };
  Speech.resume = ()=>{ if(Speech.supportsTTS) window.speechSynthesis.resume(); };

  // Recorder
  Speech.createRecorder = async () => {
    if(!Speech.supportsRecord) throw new Error('Recording not supported');
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    const chunks = [];
    let mime = '';
    const types = ['audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus','audio/mp4'];
    for(const t of types){ if(MediaRecorder.isTypeSupported(t)){ mime = t; break; } }
    const rec = new MediaRecorder(stream, mime?{mimeType:mime}:undefined);
    rec.ondataavailable = e=>{ if(e.data.size>0) chunks.push(e.data); };
    return {
      start(){ chunks.length=0; rec.start(); },
      stop(){ return new Promise(res=>{ rec.onstop = ()=>{ const blob = new Blob(chunks,{type: rec.mimeType||'audio/webm'}); const url = URL.createObjectURL(blob); res({blob,url}); stream.getTracks().forEach(t=>t.stop()); }; rec.stop(); }); },
      stream, rec
    };
  };

  // simple visualizer bars (CSS driven) - just toggle class
  Speech.setVisualizer = (el, active)=>{ if(!el) return; if(active) el.classList.remove('paused'); else el.classList.add('paused'); };

  window.SpeechKit = Speech;
  // warm voices
  if(Speech.supportsTTS){ window.speechSynthesis.onvoiceschanged = ()=> window.speechSynthesis.getVoices(); }
})();