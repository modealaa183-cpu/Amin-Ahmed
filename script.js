/* ==========================================================================
   AMIN AHMED — CINEMATIC PORTFOLIO / script.js
   Vanilla JS only. Organized by feature — each block is self-contained.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     1. LOADING SCREEN
     ------------------------------------------------------------------ */
  (function loader(){
    const loaderEl = document.getElementById('loader');
    const fill = document.getElementById('loaderBarFill');
    const pct = document.getElementById('loaderPct');
    let n = 0;
    const step = () => {
      n += Math.random() * 18 + 6;
      if (n >= 100) n = 100;
      fill.style.width = n + '%';
      pct.textContent = Math.floor(n) + '%';
      if (n < 100) {
        setTimeout(step, 120 + Math.random() * 120);
      } else {
        setTimeout(() => {
          loaderEl.classList.add('done');
          document.body.style.overflow = '';
        }, 350);
      }
    };
    document.body.style.overflow = 'hidden';
    setTimeout(step, 300);
  })();

  /* ------------------------------------------------------------------
     2. CUSTOM CURSOR (desktop only)
     ------------------------------------------------------------------ */
  (function cursor(){
    if (window.matchMedia('(max-width: 900px)').matches) return;
    const cursorEl = document.getElementById('cursor');
    const label = document.getElementById('cursorLabel');
    let mx = 0, my = 0, cx = 0, cy = 0;

    window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

    function raf(){
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      cursorEl.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(raf);
    }
    raf();

    document.querySelectorAll('[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorEl.classList.add('active');
        label.textContent = el.getAttribute('data-cursor');
      });
      el.addEventListener('mouseleave', () => {
        cursorEl.classList.remove('active');
        label.textContent = '';
      });
    });
  })();

  /* ------------------------------------------------------------------
     3. NAVIGATION — scroll state + mobile menu
     ------------------------------------------------------------------ */
  (function nav(){
    const navEl = document.getElementById('nav');
    const burger = document.getElementById('navBurger');
    const links = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
      navEl.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });

    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
    });

    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      burger.classList.remove('open');
    }));
  })();

  /* ------------------------------------------------------------------
     4. TIMELINE SCRUBBER — scroll progress styled as an edit timeline
     ------------------------------------------------------------------ */
  (function scrubber(){
    const fill = document.getElementById('scrubberFill');
    const head = document.getElementById('scrubberHead');
    const code = document.getElementById('scrubberCode');

    function frameCode(pct){
      const totalFrames = 2400; // arbitrary cinematic frame count for the "timeline"
      const f = Math.floor(pct * totalFrames);
      const frames = f % 24;
      const secs = Math.floor(f / 24) % 60;
      const mins = Math.floor(f / (24*60)) % 60;
      const hrs = Math.floor(f / (24*60*60));
      const pad = n => String(n).padStart(2,'0');
      return `${pad(hrs)}:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
    }

    function update(){
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      fill.style.width = (pct * 100) + '%';
      head.style.left = (pct * 100) + '%';
      code.textContent = frameCode(pct);
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

  /* ------------------------------------------------------------------
     5. SCROLL REVEALS — IntersectionObserver on [data-reveal]
     ------------------------------------------------------------------ */
  (function reveals(){
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el, i) => {
      el.style.transitionDelay = (i % 6) * 60 + 'ms';
      io.observe(el);
    });
  })();

  /* ------------------------------------------------------------------
     6. ANIMATED COUNTERS
     ------------------------------------------------------------------ */
  (function counters(){
    const nums = document.querySelectorAll('.stat-num[data-count]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 1400;
        const start = performance.now();
        function tick(now){
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(eased * target);
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target;
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.6 });
    nums.forEach(el => io.observe(el));
  })();

  /* ------------------------------------------------------------------
     7. PROCESS TIMELINE FILL
     ------------------------------------------------------------------ */
  (function processFill(){
    const track = document.querySelector('.process');
    const fill = document.getElementById('processFill');
    if (!track || !fill) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          fill.style.transition = 'width 1.6s cubic-bezier(.16,.84,.28,1)';
          fill.style.width = '100%';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    io.observe(track);
  })();

  /* ------------------------------------------------------------------
     8. SHOWREEL MODAL
     ------------------------------------------------------------------ */
  (function showreelModal(){
    const modal = document.getElementById('showreelModal');
    const closeBtn = document.getElementById('showreelClose');
    const triggers = [document.getElementById('showreelTrigger'), document.getElementById('showreelTrigger2')];

    function open(){
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close(){
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
    triggers.forEach(t => t && t.addEventListener('click', open));
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  })();

  /* ------------------------------------------------------------------
     9. PROJECT MODAL — populated from each .work-card's data attributes
     ------------------------------------------------------------------ */
  (function projectModal(){
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('projectClose');
    const cards = document.querySelectorAll('.work-card');

    const pmMedia = document.getElementById('pmMedia');
    const pmCategory = document.getElementById('pmCategory');
    const pmTitle = document.getElementById('pmTitle');
    const pmDesc = document.getElementById('pmDesc');
    const pmYear = document.getElementById('pmYear');
    const pmServices = document.getElementById('pmServices');
    const pmSoftware = document.getElementById('pmSoftware');

    cards.forEach(card => {
      card.addEventListener('click', () => {
        pmMedia.style.backgroundImage = `url('${card.dataset.img}')`;
        pmCategory.textContent = card.dataset.category || '';
        pmTitle.textContent = card.dataset.title || '';
        pmDesc.textContent = card.dataset.desc || '';
        pmYear.textContent = card.dataset.year || '';
        pmServices.textContent = card.dataset.services || '';
        pmSoftware.textContent = card.dataset.software || '';
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function close(){
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  })();

  /* ------------------------------------------------------------------
     10. MAGNETIC BUTTONS (desktop only, subtle)
     ------------------------------------------------------------------ */
  (function magnetic(){
    if (window.matchMedia('(max-width: 900px)').matches) return;
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  })();

});
