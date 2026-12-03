(function(){
  let session = null, running = false, tick = null;
  document.addEventListener('DOMContentLoaded', ()=>{
    App.initCommon();
    addRecorderI18n();
    I18N.apply();
    checkEnv();
    initCanvas();
    bind();
    loadList();
    window.addEventListener('langchange', ()=>{ I18N.apply(); checkEnv(); });
  });

  function addRecorderI18n(){
    // inject missing keys if not present
    const extra = {
      uz: { voice_recorder:'Ovoz yozgich', recorder_desc:'Mikrofon orqali ovoz yozing, tinglang va yuklab oling', tap_to_record:'Yozish uchun bosing', recording_name:'Yozuv nomi (ixtiyoriy)', recorder_hint:'Yozuvlar brauzeringizda (IndexedDB) saqlanadi va qayta kirganda ham qoladi.', saved_recordings:'Saqlangan yozuvlar', refresh:'Yangilash', no_recordings:'Hozircha yozuvlar yo\'q', recording_now:'Yozilmoqda...', stop_recording:'To\'xtatish', saved:'Saqlandi', download:'Yuklab olish', del:'O\'chirish', rename:'Nomlash', rec_sec:'sek', mic_ready:'Mikrofon tayyor' },
      en: { voice_recorder:'Voice Recorder', recorder_desc:'Record your voice, listen and download', tap_to_record:'Tap to record', recording_name:'Recording name (optional)', recorder_hint:'Recordings are saved in your browser (IndexedDB) and persist after reload.', saved_recordings:'Saved recordings', refresh:'Refresh', no_recordings:'No recordings yet', recording_now:'Recording...', stop_recording:'Stop', saved:'Saved', download:'Download', del:'Delete', rename:'Rename', rec_sec:'sec', mic_ready:'Microphone ready' }
    };
    ['uz','en'].forEach(l=>{ I18N.dict[l] = Object.assign({}, extra[l], I18N.dict[l]); });
  }

  function checkEnv(){
    const env = MicKit.envMessage(I18N.getLang());
    const b = document.getElementById('envBanner');
    if(!env.ok){ b.style.display='block'; b.textContent = env.msg; b.className = 'env-banner' + (env.type==='file'?'':' err'); }
    else { b.style.display='none'; }
  }
  function initCanvas(){
    const c = document.getElementById('waveCanvas');
    if(c){ MicKit.drawIdleWave(c); window.addEventListener('resize', ()=>{ if(!running) MicKit.drawIdleWave(c); }); }
  }

  function bind(){
    document.getElementById('micBtn').addEventListener('click', toggle);
    document.getElementById('refreshList').addEventListener('click', loadList);
  }

  async function toggle(){
    const btn = document.getElementById('micBtn');
    const status = document.getElementById('recStatus');
    const canvas = document.getElementById('waveCanvas');
    if(!running){
      try{
        session = await MicKit.createSession({
          onWave: (arr)=> MicKit.drawWaveform(canvas, arr),
          onTime: (t)=> { document.getElementById('recTime').textContent = MicKit.formatDuration(t); }
        });
        session.start();
        running = true;
        btn.classList.add('recording'); btn.textContent = '■';
        status.textContent = I18N.t('recording_now');
        App.toast(I18N.t('mic_ready') || 'Recording');
      }catch(e){ App.toast(e.message || 'Microphone error'); checkEnv(); }
    } else {
      try{
        const res = await session.stop();
        running = false; session = null;
        btn.classList.remove('recording'); btn.textContent = '🎙️';
        status.textContent = I18N.t('tap_to_record');
        MicKit.drawIdleWave(canvas);
        if(res && res.blob){
          const nameInput = document.getElementById('recName');
          const baseName = (nameInput.value || '').trim() || ('Practice ' + new Date().toLocaleString());
          await MicKit.saveRecording({ qid: 'standalone', name: baseName, blob: res.blob, mime: res.mime, duration: res.duration });
          nameInput.value = '';
          document.getElementById('recTime').textContent = '00:00';
          App.toast(I18N.t('saved'));
          loadList();
        }
      }catch(e){ running=false; session=null; btn.classList.remove('recording'); btn.textContent='🎙️'; App.toast(e.message||'Error'); }
    }
  }

  async function loadList(){
    const list = document.getElementById('recList');
    const empty = document.getElementById('emptyList');
    const items = await MicKit.listRecordings('standalone');
    // also include all if standalone empty? no, keep qid=standalone for recorder page, but also show speaking? maybe show all on recorder page
    const all = await MicKit.listRecordings();
    const merged = all; // show all recordings in recorder
    if(!merged.length){ list.innerHTML=''; empty.style.display='block'; return; }
    empty.style.display='none';
    list.innerHTML = merged.map(r=> renderItem(r)).join('');
    bindListActions();
  }
  function renderItem(r){
    const date = new Date(r.createdAt).toLocaleString();
    const dur = MicKit.formatDuration(r.duration||0);
    const safeName = escapeHtml(r.name||'Recording');
    const src = r.url || '';
    return `<div class="rec-item" data-id="${r.id}">
      <div class="rec-meta">
        <div class="rec-name">${safeName}</div>
        <div class="rec-sub">${escapeHtml(date)} · ${dur} · ${escapeHtml((r.qid||'').toString())}</div>
        ${src?`<audio controls preload="metadata" src="${src}"></audio>`:''}
      </div>
      <div class="rec-actions">
        <button class="btn btn-outline btn-sm" data-act="dl" data-id="${r.id}">⬇ <span data-i18n="download">${I18N.t('download')}</span></button>
        <button class="btn btn-outline btn-sm" data-act="rn" data-id="${r.id}">✎ <span data-i18n="rename">${I18N.t('rename')}</span></button>
        <button class="btn btn-danger btn-sm" data-act="rm" data-id="${r.id}">🗑 <span data-i18n="del">${I18N.t('del')}</span></button>
      </div>
    </div>`;
  }
  function bindListActions(){
    document.querySelectorAll('[data-act]').forEach(btn=>{
      btn.addEventListener('click', async ()=>{
        const id = btn.getAttribute('data-id'); const act = btn.getAttribute('data-act');
        const items = await MicKit.listRecordings(); const rec = items.find(x=>x.id===id);
        if(act==='dl' && rec){ MicKit.downloadRecording(rec); }
        else if(act==='rm'){
          await MicKit.deleteRecording(id); App.toast(I18N.t('del')); loadList();
        } else if(act==='rn' && rec){
          const name = prompt(I18N.t('rename'), rec.name||''); if(name!==null){ await MicKit.updateRecordingName(id, name.trim()||rec.name); loadList(); }
        }
      });
    });
  }
  function escapeHtml(s){ return String(s||'').replace(/[&<>"']/g, m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }
})();