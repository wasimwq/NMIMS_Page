/* ============================================
   NMIMS HEADER JAVASCRIPT
   ============================================ */

(function () {
  "use strict";

  // ─── DOM Refs ────────────────────────────────
  const header       = document.querySelector(".site-header");
  const hamburger    = document.querySelector(".hamburger");
  const mobileNav    = document.querySelector(".mobile-nav");
  const overlay      = document.querySelector(".nav-overlay");
  const mobileTriggers = document.querySelectorAll(".mobile-nav-trigger");

  // ─── Scroll: logo swap + sticky styles ───────
  const SCROLL_THRESHOLD = 60;

  function onScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll(); // init

  // ─── Mobile menu toggle ───────────────────────
  function openMobileNav() {
    hamburger.classList.add("active");
    mobileNav.classList.add("open");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeMobileNav() {
    hamburger.classList.remove("active");
    mobileNav.classList.remove("open");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  hamburger?.addEventListener("click", () => {
    if (mobileNav.classList.contains("open")) {
      closeMobileNav();
    } else {
      openMobileNav();
    }
  });

  overlay?.addEventListener("click", closeMobileNav);

  // Close on escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileNav();
  });

  // ─── Mobile dropdown accordions ──────────────
  mobileTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.dataset.target;
      const dropdown = document.getElementById(targetId);
      const isOpen = trigger.classList.contains("active");

      // Close all
      mobileTriggers.forEach((t) => {
        t.classList.remove("active");
        const d = document.getElementById(t.dataset.target);
        if (d) d.classList.remove("open");
      });

      // Open clicked (if wasn't open)
      if (!isOpen && dropdown) {
        trigger.classList.add("active");
        dropdown.classList.add("open");
      }
    });
  });

  // ─── Update header height CSS var on resize ──
  function updateHeaderHeight() {
    const h = header.offsetHeight;
    document.documentElement.style.setProperty("--header-height", h + "px");
    if (mobileNav) {
      mobileNav.style.top = h + "px";
    }
  }

  window.addEventListener("resize", () => {
    updateHeaderHeight();
    // Close mobile nav on resize to desktop
    if (window.innerWidth > 900) {
      closeMobileNav();
    }
  });

  updateHeaderHeight();
})();

/* ════════════════════════════════════════════
   SCROLL-TRIGGERED ANIMATIONS (magnify section)
   Adds .in-view class when element enters viewport
   ════════════════════════════════════════════ */
(function () {
  const targets = document.querySelectorAll('.magnify-left, .magnify-right');
  if (!targets.length || !('IntersectionObserver' in window)) {
    // Fallback: show everything immediately
    targets.forEach(el => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target); // run once
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
})();


    /* ── ENQUIRE MODAL ─────────────────── */
    const enquireBtn     = document.getElementById('enquireBtn');
    const enquireOverlay = document.getElementById('enquireOverlay');
    const modalClose     = document.getElementById('modalClose');
    const enquireForm    = document.getElementById('enquireForm');
    const modalSuccess   = document.getElementById('modalSuccess');
    const modalFormWrap  = document.getElementById('modalFormWrap');

    function openModal() {
      enquireOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => document.getElementById('fname')?.focus(), 360);
    }
    function closeModal() {
      enquireOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    enquireBtn.addEventListener('click', openModal);
    modalClose.addEventListener('click', closeModal);
    enquireOverlay.addEventListener('click', e => { if (e.target === enquireOverlay) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

    /* ── FORM SUBMIT ───────────────────── */
    enquireForm.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      enquireForm.querySelectorAll('[required]').forEach(el => {
        if (!el.value.trim()) {
          valid = false;
          el.style.borderColor = '#EF4444';
          el.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.12)';
          el.addEventListener('input', () => {
            el.style.borderColor = '';
            el.style.boxShadow = '';
          }, { once: true });
        }
      });
      if (!valid) return;

      modalFormWrap.style.display = 'none';
      modalSuccess.classList.add('show');

      setTimeout(closeModal, 3000);
      setTimeout(() => {
        modalFormWrap.style.display = '';
        modalSuccess.classList.remove('show');
        enquireForm.reset();
      }, 3500);
    });

    /* ── SCROLL TO TOP ─────────────────── */
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
    }, { passive: true });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

(function () {
  const track     = document.getElementById('careerTrack');
  const wrap      = document.getElementById('careerTrackWrap');
  const prevBtn   = document.getElementById('careerPrev');
  const nextBtn   = document.getElementById('careerNext');
  const dotsWrap  = document.getElementById('careerDots');
  const heading   = document.querySelector('.career-heading-wrap');

  if (!track) return;

  const cards     = Array.from(track.querySelectorAll('.career-card'));
  const total     = cards.length;
  let current     = 0;
  let visibleCount = 4;           // updated on resize


  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); } });
    }, { threshold: 0.2 }).observe(heading);
  } else { heading.classList.add('in-view'); }


  function getVisible() {
    const w = window.innerWidth;
    if (w <= 768)  return 1;
    if (w <= 1024) return 2;
    return 4;
  }


  function buildDots() {
    dotsWrap.innerHTML = '';
    const steps = total - visibleCount + 1;
    for (let i = 0; i < steps; i++) {
      const btn = document.createElement('button');
      btn.className = 'career-dot' + (i === current ? ' active' : '');
      btn.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      btn.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(btn);
    }
  }

  function updateDots() {
    dotsWrap.querySelectorAll('.career-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }


  function goTo(index) {
    const maxIndex = Math.max(0, total - visibleCount);
    current = Math.max(0, Math.min(index, maxIndex));

    const cardWidth  = cards[0].offsetWidth;
    const gap        = 20;
    const offset     = current * (cardWidth + gap);

    track.style.transform = 'translateX(-' + offset + 'px)';
    updateDots();
    updateArrows();
  }

  function updateArrows() {
    const maxIndex = total - visibleCount;
    prevBtn?.classList.toggle('disabled', current === 0);
    nextBtn?.classList.toggle('disabled', current >= maxIndex);
  }


  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));

  // ── Drag / swipe ──
  let dragStart = 0, dragging = false, dragDelta = 0;

  wrap.addEventListener('mousedown',  e => { dragging = true; dragStart = e.clientX; wrap.style.cursor = 'grabbing'; });
  wrap.addEventListener('touchstart', e => { dragging = true; dragStart = e.touches[0].clientX; }, { passive: true });

  window.addEventListener('mousemove', e => {
    if (!dragging) return;
    dragDelta = e.clientX - dragStart;
  });

  window.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    wrap.style.cursor = 'grab';
    if (Math.abs(dragDelta) > 50) {
      goTo(dragDelta < 0 ? current + 1 : current - 1);
    }
    dragDelta = 0;
  });

  wrap.addEventListener('touchend', e => {
    if (!dragging) return;
    dragging = false;
    const delta = e.changedTouches[0].clientX - dragStart;
    if (Math.abs(delta) > 40) {
      goTo(delta < 0 ? current + 1 : current - 1);
    }
  });


  wrap.addEventListener('click', e => {
    if (Math.abs(dragDelta) > 10) e.preventDefault();
  });


  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });


  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const newVisible = getVisible();
      if (newVisible !== visibleCount) {
        visibleCount = newVisible;
        current = 0;
        track.style.transition = 'none';
        track.style.transform  = 'translateX(0)';
        setTimeout(() => track.style.transition = '', 50);
        buildDots();
        updateArrows();
      }
    }, 150);
  });


  visibleCount = getVisible();
  buildDots();
  updateArrows();

})();


// <!-- ════════════════════════════════════════════════
//      GLIMPSE SECTION JAVASCRIPT
//      Paste just before </body> OR keep here
//      ════════════════════════════════════════════════ -->

(function () {
  /* ── Helpers ─────────────────────────────────── */
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  /* ── Count-up animator ───────────────────────── */
  function animateCount(el) {
    const target  = parseInt(el.dataset.target, 10);
    const suffix  = el.dataset.suffix || '';
    const dur     = 1800;   // ms
    const start   = performance.now();

    function tick(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / dur, 1);
      const value    = Math.round(easeOut(progress) * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* ── IntersectionObserver ────────────────────── */
  const heading  = document.querySelector('.glimpse-heading-wrap');
  const items    = document.querySelectorAll('.glimpse-item');

  if (!heading || !items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      el.classList.add('in-view');

      /* Start count-up for the number inside this item */
      const num = el.querySelector('.glimpse-number');
      if (num) {
        /* Small delay matching the stagger */
        const delay = parseFloat(getComputedStyle(el).transitionDelay) * 1000 || 0;
        setTimeout(() => animateCount(num), delay + 200);
      }

      io.unobserve(el);   /* run only once */
    });
  }, { threshold: 0.25 });

  /* Observe heading */
  const ioHeading = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        ioHeading.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  ioHeading.observe(heading);
  items.forEach(item => io.observe(item));

})();


(function () {

  const track     = document.getElementById('featuredTrack');
  const wrap      = document.getElementById('featuredTrackWrap');
  const prevBtn   = document.getElementById('featuredPrev');
  const nextBtn   = document.getElementById('featuredNext');
  const dotsWrap  = document.getElementById('featuredDots');
  const heading   = document.getElementById('featuredHeading');

  if (!track) return;

  const cards   = Array.from(track.querySelectorAll('.featured-card'));
  const total   = cards.length;
  let current   = 0;
  let visible   = 3;

  /* ── Heading entrance ─────────────────────── */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in-view'); }
      });
    }, { threshold: 0.2 }).observe(heading);
  } else { heading.classList.add('in-view'); }

  /* ── Visible count by breakpoint ─────────── */
  function getVisible() {
    if (window.innerWidth <= 680)  return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  /* ── Sync active card class ──────────────── */
  function syncActiveCard() {
    if (visible === 1) {
      /* On mobile all same scale — no active needed */
      cards.forEach(c => c.classList.remove('is-active'));
      return;
    }
    const activeIndex = current + Math.floor(visible / 2);
    cards.forEach((c, i) => {
      c.classList.toggle('is-active', i === activeIndex);
    });
  }

  /* ── Build dots ───────────────────────────── */
  function buildDots() {
    dotsWrap.innerHTML = '';
    const steps = Math.max(1, total - visible + 1);
    for (let i = 0; i < steps; i++) {
      const btn = document.createElement('button');
      btn.className = 'featured-dot' + (i === current ? ' active' : '');
      btn.setAttribute('aria-label', 'Slide ' + (i + 1));
      btn.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(btn);
    }
  }

  function updateDots() {
    dotsWrap.querySelectorAll('.featured-dot')
      .forEach((d, i) => d.classList.toggle('active', i === current));
  }

  /* ── Go to slide ──────────────────────────── */
  function goTo(index) {
    const max = Math.max(0, total - visible);
    current   = Math.max(0, Math.min(index, max));

    const cardW = cards[0].offsetWidth;
    const gap   = 24;
    track.style.transform = `translateX(-${current * (cardW + gap)}px)`;

    syncActiveCard();
    updateDots();
    updateArrows();
  }

  function updateArrows() {
    prevBtn?.classList.toggle('disabled', current === 0);
    nextBtn?.classList.toggle('disabled', current >= total - visible);
  }

  /* ── Arrows ───────────────────────────────── */
  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));

  /* ── Drag & touch swipe ───────────────────── */
  let dragStart = 0, dragging = false, lastDelta = 0;

  wrap.addEventListener('mousedown', e => {
    dragging = true; dragStart = e.clientX;
    wrap.style.cursor = 'grabbing';
  });
  wrap.addEventListener('touchstart', e => {
    dragging = true; dragStart = e.touches[0].clientX;
  }, { passive: true });

  window.addEventListener('mousemove', e => {
    if (dragging) lastDelta = e.clientX - dragStart;
  });
  window.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    wrap.style.cursor = 'grab';
    if (Math.abs(lastDelta) > 50) goTo(lastDelta < 0 ? current + 1 : current - 1);
    lastDelta = 0;
  });
  wrap.addEventListener('touchend', e => {
    if (!dragging) return;
    dragging = false;
    const delta = e.changedTouches[0].clientX - dragStart;
    if (Math.abs(delta) > 40) goTo(delta < 0 ? current + 1 : current - 1);
  });

  /* block click-through after drag */
  wrap.addEventListener('click', e => {
    if (Math.abs(lastDelta) > 10) e.preventDefault();
  });

  /* ── Keyboard ─────────────────────────────── */
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });

  /* ── Resize ───────────────────────────────── */
  let rTimer;
  window.addEventListener('resize', () => {
    clearTimeout(rTimer);
    rTimer = setTimeout(() => {
      const nv = getVisible();
      if (nv !== visible) {
        visible = nv;
        current = 0;
        track.style.transition = 'none';
        track.style.transform  = 'translateX(0)';
        setTimeout(() => track.style.transition = '', 50);
        buildDots();
        syncActiveCard();
        updateArrows();
      }
    }, 150);
  });

  /* ── Init ─────────────────────────────────── */
  visible = getVisible();
  buildDots();
  syncActiveCard();
  updateArrows();

})();


// <!-- ════════════════════════════════════════════
//      SCRIPT
//      ════════════════════════════════════════════ -->

(function () {
  const top   = document.getElementById('superchargeTop');
  const scene = document.getElementById('superchargeScene');
  if (!top || !scene) return;

  if (!('IntersectionObserver' in window)) {
    top.classList.add('in-view');
    scene.classList.add('in-view');
    return;
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  io.observe(top);
  io.observe(scene);
})();

  