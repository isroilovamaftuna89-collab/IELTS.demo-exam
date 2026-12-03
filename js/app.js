(function(){
  const App = {};
  App.stateKey = 'ielts_state_v1';
  App.profileKey = 'ielts_profile_v1';
  App.historyKey = 'ielts_history_v1';

  App.defaultState = () => ({
    startedAt: Date.now(),
    mode: 'full', // full or single
    current: null,
    sections: {
      listening: { status: 'not_started', answers: {}, flagged: [], score: null, band: null, timeLeft: 30*60, meta: {} },
      reading:   { status: 'not_started', answers: {}, flagged: [], score: null, band: null, timeLeft: 60*60, meta: {} },
      writing:   { status: 'not_started', answers: {task1:'', task2:''}, flagged: [], score: null, band: null, timeLeft: 60*60, meta: {self:{}}, words: {task1:0, task2:0} },
      speaking:  { status: 'not_started', answers: {}, flagged: [], score: null, band: null, timeLeft: 14*60, meta: {recordings:{}, self:{}} }
    },
    finished: false,
    finishedAt: null,
    result: null
  });

  App.getState = () => { try { return JSON.parse(localStorage.getItem(App.stateKey)) || null; } catch(e){ return null; } };
  App.setState = (s) => localStorage.setItem(App.stateKey, JSON.stringify(s));
  App.ensureState = () => { let s = App.getState(); if(!s){ s = App.defaultState(); App.setState(s); } return s; };
  App.resetState = (mode='full') => { const s = App.defaultState(); s.mode = mode; App.setState(s); return s; };
  App.updateSection = (name, patch) => { const s = App.ensureState(); s.sections[name] = { ...s.sections[name], ...patch }; App.setState(s); return s.sections[name]; };
  App.getProfile = () => { try { return JSON.parse(localStorage.getItem(App.profileKey)) || null; } catch(e){ return null; } };
  App.setProfile = (p) => localStorage.setItem(App.profileKey, JSON.stringify(p));
  App.saveHistory = (result) => { const h = App.getHistory(); h.push(result); localStorage.setItem(App.historyKey, JSON.stringify(h.slice(-20))); };
  App.getHistory = () => { try { return JSON.parse(localStorage.getItem(App.historyKey)) || []; } catch(e){ return []; } };

  App.initTheme = () => {
    const saved = localStorage.getItem('ielts_theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeBtn();
  };
  function updateThemeBtn(){
    const btn = document.getElementById('themeToggle');
    if(!btn) return;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.innerHTML = dark ? sunIcon() : moonIcon();
    btn.setAttribute('title', dark ? I18N.t('light_mode') : I18N.t('dark_mode'));
  }
  App.toggleTheme = () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('ielts_theme', next);
    updateThemeBtn();
  };
  function moonIcon(){ return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'; }
  function sunIcon(){ return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'; }

  App.initHeader = () => {
    const header = document.querySelector('.app-header');
    if(!header) return;
    const langBtn = document.getElementById('langToggle');
    const themeBtn = document.getElementById('themeToggle');
    if(langBtn) langBtn.addEventListener('click', ()=>{ I18N.toggle(); updateThemeBtn(); });
    if(themeBtn) themeBtn.addEventListener('click', App.toggleTheme);
    updateThemeBtn();
  };

  App.initReveal = () => {
    const els = document.querySelectorAll('.reveal, .reveal-stagger');
    if(!('IntersectionObserver' in window)) { els.forEach(e=>e.classList.add('visible')); return; }
    const io = new IntersectionObserver((entries)=>{ entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target); } }); }, {threshold: 0.12});
    els.forEach(e=>io.observe(e));
  };

  App.initCursor = () => {
    if(window.matchMedia('(pointer: coarse)').matches) return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dot = document.createElement('div'); dot.className='cursor-dot';
    const ring = document.createElement('div'); ring.className='cursor-ring';
    document.body.append(dot, ring);
    let mx=0,my=0, rx=0, ry=0;
    window.addEventListener('mousemove', e=>{ mx=e.clientX; my=e.clientY; dot.style.left=mx+'px'; dot.style.top=my+'px'; });
    function loop(){ rx += (mx-rx)*0.18; ry += (my-ry)*0.18; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(loop); }
    loop();
    document.addEventListener('mouseover', e=>{ if(e.target.closest('a,button,.option,.q-dot,input,select,textarea,.card-interactive')) ring.classList.add('active'); else ring.classList.remove('active'); });
  };

  App.ripple = (e) => {
    const btn = e.currentTarget; const r = document.createElement('span'); r.className='ripple';
    const rect = btn.getBoundingClientRect(); const size = Math.max(rect.width, rect.height);
    r.style.width = r.style.height = size+'px'; r.style.left = (e.clientX-rect.left-size/2)+'px'; r.style.top = (e.clientY-rect.top-size/2)+'px';
    btn.appendChild(r); setTimeout(()=>r.remove(), 600);
  };

  App.toast = (msg) => {
    let c = document.querySelector('.toast-container');
    if(!c){ c = document.createElement('div'); c.className='toast-container'; document.body.appendChild(c); }
    const t = document.createElement('div'); t.className='toast animate-slide-right'; t.textContent = msg; c.appendChild(t);
    setTimeout(()=>{ t.style.opacity='0'; t.style.transform='translateX(20px)'; setTimeout(()=>t.remove(),300); }, 3000);
  };

  App.formatTime = (sec) => {
    sec = Math.max(0, Math.floor(sec)); const m = Math.floor(sec/60), s = sec%60;
    return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  };

  App.requireProfile = () => {
    const p = App.getProfile();
    if(!p){ window.location.href = 'profile.html'; return null; }
    return p;
  };

  App.initCommon = () => {
    App.initTheme();
    I18N.apply();
    App.initHeader();
    App.initReveal();
    App.initCursor();
    document.querySelectorAll('.btn, .option, .q-dot').forEach(el=> el.addEventListener('click', (e)=>{ if(e.currentTarget.classList.contains('btn')) App.ripple(e); }));
  };

  App.navigateWithTransition = (url) => {
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ window.location.href = url; return; }
    document.body.style.transition = 'opacity .25s ease, transform .25s ease';
    document.body.style.opacity = '0'; document.body.style.transform = 'scale(0.985)';
    setTimeout(()=> window.location.href = url, 220);
  };

  App.sectionOrder = ['listening','reading','writing','speaking'];
  App.nextSection = (current) => {
    const i = App.sectionOrder.indexOf(current);
    return i >= 0 && i < App.sectionOrder.length-1 ? App.sectionOrder[i+1] : null;
  };

  // Finish modal helper
  App.showFinishModal = (onConfirm) => {
    const s = App.ensureState();
    const modal = document.getElementById('finishModal');
    if(!modal){ onConfirm(); return; }
    const list = modal.querySelector('#finishStatusList');
    const names = {listening:I18N.t('listening'), reading:I18N.t('reading'), writing:I18N.t('writing'), speaking:I18N.t('speaking')};
    list.innerHTML = App.sectionOrder.map(k=>{
      const sec = s.sections[k];
      const st = sec.status;
      let label = st==='completed'? I18N.t('completed') : st==='in_progress'? I18N.t('in_progress') : I18N.t('not_started');
      let icon = st==='completed'?'✓': st==='in_progress'?'…':'✗';
      let color = st==='completed'?'var(--success)': st==='in_progress'?'var(--warning)':'var(--danger)';
      // progress
      let detail = '';
      if(k==='listening' || k==='reading'){
        const td = (window.TEST_DATA && window.TEST_DATA[k]) || null;
        const total = td ? (td.total || td.questionsCount || (td.questions ? td.questions.length : '?')) : '?';
        const ans = Object.keys(sec.answers||{}).length;
        detail = ` <span class="muted">(${ans}/${total})</span>`;
      }
      if(k==='writing'){
        const w1 = (sec.words&&sec.words.task1)||0, w2=(sec.words&&sec.words.task2)||0;
        detail = ` <span class="muted">(${w1+w2} ${I18N.t('words')})</span>`;
      }
      return `<li style="display:flex;justify-content:space-between;padding:.4rem 0;border-bottom:1px solid var(--border)"><span><strong style="color:${color}">${icon}</strong> ${names[k]}${detail}</span><span class="muted">${label}</span></li>`;
    }).join('');
    modal.classList.add('show');
    const cancel = modal.querySelector('#finishCancel');
    const ok = modal.querySelector('#finishOk');
    const close = ()=> modal.classList.remove('show');
    cancel.onclick = close;
    modal.onclick = (e)=>{ if(e.target===modal) close(); };
    ok.onclick = ()=>{ close(); onConfirm(); };
  };

  window.App = App;
  document.addEventListener('DOMContentLoaded', ()=>{
    // apply base immediately
  });
})();
