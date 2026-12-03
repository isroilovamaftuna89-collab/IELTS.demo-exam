(function(){
  function createRing(container, totalSeconds){
    container.classList.add('timer-ring');
    container.innerHTML = `
      <svg viewBox="0 0 36 36">
        <circle class="bg" cx="18" cy="18" r="15.9155"></circle>
        <circle class="fg" cx="18" cy="18" r="15.9155" stroke-dasharray="100 100" stroke-dashoffset="0"></circle>
      </svg>
      <div class="time-text">--:--</div>`;
    return {
      el: container,
      fg: container.querySelector('.fg'),
      text: container.querySelector('.time-text'),
      total: totalSeconds
    };
  }
  function updateRing(ring, remaining){
    const pct = Math.max(0, Math.min(1, remaining / ring.total));
    const offset = (1 - pct) * 100;
    ring.fg.style.strokeDashoffset = offset;
    ring.text.textContent = App.formatTime(remaining);
    if(remaining <= 300) ring.el.classList.add('danger'); else ring.el.classList.remove('danger');
  }

  class Countdown {
    constructor({seconds, onTick, onEnd, section, ringEl}){
      this.total = seconds; this.remaining = seconds; this.onTick = onTick; this.onEnd = onEnd; this.section = section;
      this.interval = null; this.ended = false;
      this.ring = ringEl ? createRing(ringEl, seconds) : null;
      if(this.ring) updateRing(this.ring, this.remaining);
    }
    start(){
      if(this.interval || this.ended) return;
      this.interval = setInterval(()=>{
        this.remaining -= 1;
        if(this.ring) updateRing(this.ring, this.remaining);
        if(this.onTick) this.onTick(this.remaining);
        // persist
        if(this.section){
          const s = App.ensureState();
          if(s.sections[this.section]){ s.sections[this.section].timeLeft = this.remaining; App.setState(s); }
        }
        if(this.remaining <= 0){ this.stop(); this.ended = true; if(this.onEnd) this.onEnd(); }
      }, 1000);
    }
    stop(){ if(this.interval){ clearInterval(this.interval); this.interval = null; } }
    getRemaining(){ return this.remaining; }
  }

  window.Timer = { Countdown, createRing, updateRing };
})();