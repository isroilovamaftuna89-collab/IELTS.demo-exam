(function(){
  const locationsUZ = ['Toshkent shahri','Toshkent viloyati','Samarqand','Buxoro','Andijon','Farg\'ona','Namangan','Qashqadaryo','Surxondaryo','Jizzax','Sirdaryo','Navoiy','Xorazm','Qoraqalpog\'iston','Boshqa'];
  const locationsEN = ['Tashkent City','Tashkent Region','Samarkand','Bukhara','Andijan','Fergana','Namangan','Kashkadarya','Surkhandarya','Jizzakh','Sirdarya','Navoi','Khorezm','Karakalpakstan','Other'];

  function getLocations(){ return I18N.getLang()==='uz'? locationsUZ : locationsEN; }

  function populateLocations(select, selected){
    const locs = getLocations();
    select.innerHTML = `<option value="">${I18N.t('select_location')}</option>` + locs.map(l=>`<option value="${l}" ${selected===l?'selected':''}>${l}</option>`).join('');
  }

  function formatPhone(v){
    let d = v.replace(/\D/g,'');
    if(d.startsWith('998')) d = d.slice(3);
    d = d.slice(0,9);
    let out = '+998';
    if(d.length>0) out += ' ' + d.slice(0,2);
    if(d.length>2) out += ' ' + d.slice(2,5);
    if(d.length>5) out += ' ' + d.slice(5,7);
    if(d.length>7) out += ' ' + d.slice(7,9);
    return out;
  }
  function phoneDigits(v){ return v.replace(/\D/g,''); }

  function validate(data){
    const errors = {};
    const nameRe = /^[A-Za-z\u00C0-\u024F\u0400-\u04FF'\-\s]{2,50}$/;
    if(!data.firstName || !nameRe.test(data.firstName.trim())) errors.firstName = I18N.t('invalid_name');
    if(!data.lastName || !nameRe.test(data.lastName.trim())) errors.lastName = I18N.t('invalid_name');
    const digits = phoneDigits(data.phone);
    if(digits.length !== 12 || !digits.startsWith('998')) errors.phone = I18N.t('invalid_phone');
    const age = Number(data.age);
    if(!age || age < 16 || age > 70) errors.age = I18N.t('invalid_age');
    if(!data.location) errors.location = I18N.t('required');
    return errors;
  }

  function init(){
    const form = document.getElementById('profileForm');
    if(!form) return;
    App.initCommon();
    const profile = App.getProfile() || {};
    const fields = {
      firstName: form.querySelector('#firstName'),
      lastName: form.querySelector('#lastName'),
      phone: form.querySelector('#phone'),
      age: form.querySelector('#age'),
      location: form.querySelector('#location')
    };
    if(profile.firstName) fields.firstName.value = profile.firstName;
    if(profile.lastName) fields.lastName.value = profile.lastName;
    if(profile.phone) fields.phone.value = profile.phone; else fields.phone.value = '+998 ';
    if(profile.age) fields.age.value = profile.age;
    populateLocations(fields.location, profile.location);
    if(profile.gender){ const r = form.querySelector(`input[name="gender"][value="${profile.gender}"]`); if(r) r.checked = true; }

    fields.phone.addEventListener('input', (e)=>{ const start = e.target.selectionStart; e.target.value = formatPhone(e.target.value); });
    fields.phone.addEventListener('focus', ()=>{ if(!fields.phone.value.trim()) fields.phone.value = '+998 '; });

    window.addEventListener('langchange', ()=>{ populateLocations(fields.location, fields.location.value); I18N.apply(); });

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = {
        firstName: fields.firstName.value.trim(),
        lastName: fields.lastName.value.trim(),
        phone: fields.phone.value.trim(),
        gender: (form.querySelector('input[name="gender"]:checked')||{}).value || '',
        age: fields.age.value,
        location: fields.location.value
      };
      const errors = validate(data);
      // clear
      form.querySelectorAll('.input, .select').forEach(el=>el.classList.remove('error'));
      form.querySelectorAll('.error-msg').forEach(el=>el.textContent='');
      if(Object.keys(errors).length){
        Object.keys(errors).forEach(k=>{
          const input = fields[k] || form.querySelector('#'+k);
          const msg = form.querySelector(`[data-error-for="${k}"]`);
          if(input){ input.classList.add('error','animate-shake'); setTimeout(()=>input.classList.remove('animate-shake'), 450); }
          if(msg) msg.textContent = errors[k];
        });
        return;
      }
      App.setProfile(data);
      // ensure state exists
      if(!App.getState()) App.resetState('full');
      // success animation: brief
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.innerHTML = '✓';
      setTimeout(()=> App.navigateWithTransition('menu.html'), 500);
    });
  }

  window.ProfilePage = { init };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
