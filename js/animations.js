(function(){
  function countUp(el, to, duration=1500, suffix=''){
    const from = 0; const start = performance.now();
    function step(now){
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      const val = from + (to - from) * ease;
      el.textContent = (Math.round(val*10)/10).toFixed(1).replace(/\.0$/, suffix ? '.0' : '') + suffix;
      // keep one decimal for bands
      if(t < 1) requestAnimationFrame(step); else {
        // format nicely
        let final = to;
        if(Number.isInteger(final)) el.textContent = final.toFixed(1); else el.textContent = final.toFixed(1);
      }
    }
    requestAnimationFrame(step);
  }
  function countUpInt(el, to, duration=1200){
    const start = performance.now();
    function step(now){
      const t = Math.min(1, (now-start)/duration);
      const ease = 1 - Math.pow(1-t,3);
      el.textContent = Math.round(to*ease);
      if(t<1) requestAnimationFrame(step); else el.textContent = to;
    }
    requestAnimationFrame(step);
  }

  function animateBar(el, pct, delay=0){
    setTimeout(()=>{ el.style.width = pct + '%'; }, delay);
  }

  function confetti(duration=2500){
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let canvas = document.getElementById('confetti-canvas');
    if(!canvas){ canvas = document.createElement('canvas'); canvas.id='confetti-canvas'; document.body.appendChild(canvas); }
    const ctx = canvas.getContext('2d');
    function resize(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize(); window.addEventListener('resize', resize);
    const colors = ['#1b6b63','#d4a017','#2a9d8f','#e9b949','#2a9d8f','#ffffff'];
    const pieces = Array.from({length: 140}, ()=> ({
      x: Math.random()*canvas.width, y: -20 - Math.random()*canvas.height*0.5,
      w: 6+Math.random()*6, h: 8+Math.random()*8, c: colors[Math.floor(Math.random()*colors.length)],
      vy: 2+Math.random()*3, vx: (Math.random()-0.5)*2, rot: Math.random()*Math.PI, vr: (Math.random()-0.5)*0.2
    }));
    let start = performance.now();
    function draw(now){
      const elapsed = now-start;
      ctx.clearRect(0,0,canvas.width,canvas.height);
      pieces.forEach(p=>{ p.y += p.vy; p.x += p.vx + Math.sin(p.y*0.01)*0.5; p.rot += p.vr; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.fillStyle=p.c; ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore(); });
      if(elapsed < duration) requestAnimationFrame(draw); else { ctx.clearRect(0,0,canvas.width,canvas.height); }
    }
    requestAnimationFrame(draw);
  }

  function typeWriter(el, text, speed=40){
    el.textContent = ''; let i=0;
    function step(){ if(i < text.length){ el.textContent += text.charAt(i); i++; setTimeout(step, speed); } }
    step();
  }

  // Simple tilt effect
  function initTilt(selector='.tilt'){
    if(window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll(selector).forEach(card=>{
      card.style.transformStyle = 'preserve-3d';
      card.addEventListener('mousemove', e=>{
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left)/r.width - 0.5;
        const y = (e.clientY - r.top)/r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-y*8}deg) rotateY(${x*10}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', ()=>{ card.style.transform = 'perspective(900px) rotateX(0) rotateY(0)'; });
    });
  }

  window.Anim = { countUp, countUpInt, animateBar, confetti, typeWriter, initTilt };
})();