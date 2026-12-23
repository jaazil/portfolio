/* ==========================================================================
   MOHAMMED JAAZIL V — PORTFOLIO INTERACTIONS
   Zero dependencies, progressive enhancement, reduced-motion aware.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------------
  // 1. Dark / Light Theme Switch (Dark #1a1a1b + #d0ff71 default)
  // ------------------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');
  const themeMeta = document.getElementById('themeColorMeta');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#fdf4f7' : '#1a1a1b');
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    }
  }

  applyTheme(root.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.classList.add('is-theme-switching');
      applyTheme(next);
      try { localStorage.setItem('portavia-theme', next); } catch (e) {}
      window.setTimeout(() => root.classList.remove('is-theme-switching'), 480);
    });
  }

  // ------------------------------------------------------------------------
  // 2. Zero-Bounce Liquid-Glass Dynamic Island Navbar & Drawer
  // ------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const navPill = navbar ? navbar.querySelector('.nav-pill') : null;
  const navDrawer = document.getElementById('navDrawer');
  const menuToggle = document.getElementById('menuToggle');
  const islandStatusBtn = document.getElementById('islandStatusBtn');
  const islandLabelTrack = document.getElementById('islandLabelTrack');
  const islandLabelMain = document.getElementById('islandLabelMain');
  const islandLabelSub = document.getElementById('islandLabelSub');
  const islandSep = document.getElementById('islandSep');
  const islandDot = document.getElementById('islandDot');
  const islandProgressFill = document.getElementById('islandProgressFill');

  const islandStates = {
    home:       { main: 'Available for work', sub: '', dot: 'green' },
    about:      { main: 'About Me',           sub: 'B.Com & US CMA', dot: 'lime' },
    expertise:  { main: 'Expertise',          sub: '6 Core Areas', dot: 'lime' },
    software:   { main: 'Software',           sub: '10 Tools', dot: 'lime' },
    platforms:  { main: 'Platforms',          sub: '10 Platforms', dot: 'lime' },
    experience: { main: 'Experience',         sub: 'Apr 2025 – Dec 2026', dot: 'lime' },
    education:  { main: 'Education',          sub: '2 Pursuing · HSC', dot: 'lime' },
    contact:    { main: "Let's Connect",      sub: 'Open to Work', dot: 'green' },
  };

  let lastScrolled = false;
  let lastKey = 'home';
  let swapTimer = null;
  let shimmerTimer = null;

  function shimmerIsland() {
    if (!navPill || reducedMotion) return;
    navPill.classList.remove('is-morphing');
    clearTimeout(shimmerTimer);
    requestAnimationFrame(() => {
      navPill.classList.add('is-morphing');
      shimmerTimer = setTimeout(() => navPill.classList.remove('is-morphing'), 760);
    });
  }

  function setDrawer(open) {
    if (!navDrawer || !menuToggle) return;
    navDrawer.classList.toggle('open', open);
    navDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    shimmerIsland();
  }

  function applyIslandText(cfg) {
    if (islandLabelMain) islandLabelMain.textContent = cfg.main;
    if (islandLabelSub) islandLabelSub.textContent = cfg.sub;
    if (islandSep) islandSep.style.display = cfg.sub ? 'inline' : 'none';
    if (islandDot) islandDot.classList.toggle('is-lime', cfg.dot === 'lime');
  }

  function setIslandState(key) {
    if (key === lastKey || !islandLabelTrack) return;
    lastKey = key;
    const cfg = islandStates[key] || islandStates.home;
    if (reducedMotion) {
      applyIslandText(cfg);
      return;
    }
    islandLabelTrack.classList.add('is-swapping');
    shimmerIsland();
    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => {
      applyIslandText(cfg);
      islandLabelTrack.classList.remove('is-swapping');
    }, 150);
  }

  function onScrollNav() {
    const scrolled = window.scrollY > 110;
    if (navbar) navbar.classList.toggle('is-scrolled', scrolled);
    if (scrolled !== lastScrolled) {
      lastScrolled = scrolled;
      shimmerIsland();
    }
    if (!scrolled && window.innerWidth > 860) {
      setDrawer(false);
    }
    if (islandProgressFill) {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      islandProgressFill.style.width = `${pct}%`;
    }
  }

  window.addEventListener('scroll', onScrollNav, { passive: true });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && window.scrollY <= 110) {
      setDrawer(false);
    }
  }, { passive: true });
  onScrollNav();

  if (menuToggle && navDrawer) {
    const isDesktopNav = () => window.innerWidth > 860;
    let peekPinned = false;
    let peekOpenTimer = null;
    let peekCloseTimer = null;

    function setPeek(open, pin = false) {
      if (!navbar) return;
      clearTimeout(peekOpenTimer);
      clearTimeout(peekCloseTimer);
      if (open && navbar.classList.contains('is-scrolled') && isDesktopNav()) {
        if (!navbar.classList.contains('is-peek-open')) {
          navbar.classList.add('is-peek-open');
          shimmerIsland();
        }
        if (pin) peekPinned = true;
      } else {
        peekPinned = false;
        if (navbar.classList.contains('is-peek-open')) {
          navbar.classList.remove('is-peek-open');
          shimmerIsland();
        }
      }
      menuToggle.setAttribute('aria-expanded', String(open && !isDesktopNav()));
    }

    const handleIslandToggle = () => {
      if (isDesktopNav() && navbar.classList.contains('is-scrolled')) {
        setPeek(!navbar.classList.contains('is-peek-open'), true);
      } else {
        setDrawer(!navDrawer.classList.contains('open'));
      }
    };

    menuToggle.addEventListener('click', handleIslandToggle);
    if (islandStatusBtn) {
      islandStatusBtn.addEventListener('click', handleIslandToggle);
    }

    // Close expanded desktop pill cleanly when picking any inline link
    if (navPill) {
      navPill.querySelectorAll('.nav-expanded-group a, .nav-contact-btn').forEach(link => {
        link.addEventListener('click', () => setPeek(false));
      });
    }

    navDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (navbar.classList.contains('is-peek-open')) setPeek(false);
        if (navDrawer.classList.contains('open')) {
          setDrawer(false);
          menuToggle.focus();
        }
      }
    });

    document.addEventListener('click', (e) => {
      if (
        navDrawer.classList.contains('open') &&
        !navDrawer.contains(e.target) &&
        !navbar.contains(e.target)
      ) {
        setDrawer(false);
      }
      if (navbar.classList.contains('is-peek-open') && !navbar.contains(e.target)) {
        setPeek(false);
      }
    });

    window.addEventListener('scroll', () => {
      if (!navbar.classList.contains('is-scrolled') && navbar.classList.contains('is-peek-open')) {
        setPeek(false);
      }
    }, { passive: true });

    // Smooth hover-to-expand right back into the exact #home pill on desktop
    const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canHover && navPill) {
      navPill.addEventListener('pointerenter', () => {
        if (!isDesktopNav() || !navbar.classList.contains('is-scrolled')) return;
        clearTimeout(peekCloseTimer);
        if (navbar.classList.contains('is-peek-open')) return;
        peekOpenTimer = window.setTimeout(() => setPeek(true, false), 55);
      });

      navPill.addEventListener('pointerleave', () => {
        clearTimeout(peekOpenTimer);
        if (peekPinned) return;
        peekCloseTimer = window.setTimeout(() => setPeek(false), 260);
      });
    }
  }

  // ------------------------------------------------------------------------
  // 3. Active Section Scrollspy & Smooth Anchor Scrolling
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .nav-drawer a');

  function updateActiveNav() {
    const y = window.pageYOffset || document.documentElement.scrollTop;
    let current = 'home';
    sections.forEach(sec => {
      if (y >= sec.offsetTop - 170 && y < sec.offsetTop + sec.offsetHeight - 170) {
        current = sec.getAttribute('id');
      }
    });
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) {
      current = 'contact';
    }
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
    setIslandState(current);
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
          if (history.pushState) history.pushState(null, null, id);
        }
      }
    });
  });

  // ------------------------------------------------------------------------
  // 5. Expandable Experience Responsibility Categories + Expand/Collapse All
  // ------------------------------------------------------------------------
  const expItems = Array.from(document.querySelectorAll('.exp-timeline .exp-item'));
  const expToggleAll = document.getElementById('expToggleAll');

  function syncToggleAllLabel() {
    if (!expToggleAll || !expItems.length) return;
    const allOpen = expItems.every(it => it.classList.contains('is-open'));
    expToggleAll.textContent = allOpen ? 'Collapse All' : 'Expand All';
  }

  expItems.forEach(item => {
    const btn = item.querySelector('.exp-acc-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      syncToggleAllLabel();
    });
  });

  if (expToggleAll) {
    expToggleAll.addEventListener('click', () => {
      const shouldOpen = !expItems.every(it => it.classList.contains('is-open'));
      expItems.forEach(item => {
        item.classList.toggle('is-open', shouldOpen);
        const btn = item.querySelector('.exp-acc-btn');
        if (btn) btn.setAttribute('aria-expanded', String(shouldOpen));
      });
      syncToggleAllLabel();
    });
  }
  syncToggleAllLabel();

  // ------------------------------------------------------------------------
  // 6. Subtle Scroll Reveal (progressive enhancement)
  // ------------------------------------------------------------------------
  if (!reducedMotion && 'IntersectionObserver' in window) {
    document.body.classList.add('js-reveal-ready');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  // ------------------------------------------------------------------------
  // 7. Luxury Motion Suite: Glass Sheen, Magnetic Buttons, Timeline Fill,
  //    Floating Icon Parallax, & Copy-to-Clipboard Dynamic Island Toast
  // ------------------------------------------------------------------------
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!reducedMotion && finePointer) {
    // 1. Cursor-tracking liquid-glass sheen on cards
    const sheenCards = document.querySelectorAll('.cap-card, .sw-card, .edu-card, .exp-acc-card, .exp-summary-card');
    sheenCards.forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });

    // 5. Magnetic micro-pull on primary buttons & contact dock
    const magneticTargets = document.querySelectorAll('.pv-btn-accent, .pv-btn-outline, .contact-dock-btn');
    magneticTargets.forEach(el => {
      const maxPull = el.classList.contains('contact-dock-btn') ? 4.5 : 3.5;
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width * 0.5)) / (rect.width * 0.5);
        const dy = (e.clientY - (rect.top + rect.height * 0.5)) / (rect.height * 0.5);
        el.style.setProperty('--mag-x', `${(dx * maxPull).toFixed(2)}px`);
        el.style.setProperty('--mag-y', `${(dy * maxPull).toFixed(2)}px`);
      }, { passive: true });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      }, { passive: true });
    });
  }

  // 3 & 6. Scroll-linked Experience Timeline Rail Fill + Floating Icon Parallax + Gooey Liquid Water Drop Bridge
  const expTimeline = document.querySelector('.exp-timeline');
  const expNodes = Array.from(document.querySelectorAll('.exp-timeline .exp-node'));
  const floatIcons = Array.from(document.querySelectorAll('.platforms-glass-layer .glass-float-icon'));
  const heroStage = document.querySelector('#home .hero-stage');
  const heroBlobSlot = document.getElementById('heroPortraitSlot');
  const aboutBlobSlot = document.getElementById('aboutPortraitSlot');
  const dripOverlay = document.getElementById('liquidDripOverlay');
  const dTop = document.getElementById('dripAnchorTop');
  const dNeck1 = document.getElementById('dripNeck1');
  const dNeck2 = document.getElementById('dripNeck2');
  const dDrop = document.getElementById('dripDrop');
  const dTrail = document.getElementById('dripTrail');
  const dBot = document.getElementById('dripAnchorBot');
  const dRipple = document.getElementById('dripRipple');

  function setCircle(el, x, y, r) {
    if (!el) return;
    el.setAttribute('cx', x.toFixed(1));
    el.setAttribute('cy', y.toFixed(1));
    el.setAttribute('r', Math.max(0, r).toFixed(1));
  }

  function quadPt(x0, y0, cx, cy, x1, y1, t) {
    const u = 1 - t;
    return [
      u * u * x0 + 2 * u * t * cx + t * t * x1,
      u * u * y0 + 2 * u * t * cy + t * t * y1,
    ];
  }

  if (!reducedMotion && (expTimeline || floatIcons.length || dripOverlay)) {
    let scrollTicking = false;

    function updateScrollEffects() {
      scrollTicking = false;
      const vh = window.innerHeight || 900;

      // Gooey Liquid Water Drop connecting #home oval ring -> #about oval ring while scrolling
      if (dripOverlay && heroBlobSlot && aboutBlobSlot && dDrop) {
        const hR = heroBlobSlot.getBoundingClientRect();
        const aR = aboutBlobSlot.getBoundingClientRect();
        const sy = Math.max(0, window.scrollY || 0);
        // Progress 0 at top of page -> 1 when About oval reaches center viewport
        const totalDist = Math.max(360, (aR.top + sy) - (hR.top + sy) - vh * 0.14);
        const p = Math.max(0, Math.min(1, sy / totalDist));

        if (p <= 0.01 || p >= 0.995) {
          [dTop, dNeck1, dNeck2, dDrop, dTrail, dBot].forEach(el => setCircle(el, -200, -200, 0));
          if (dRipple) {
            setCircle(dRipple, -200, -200, 0);
            dRipple.style.opacity = '0';
          }
        } else {
          // Exact anchor points on bottom of Home oval & top of About oval
          const x0 = hR.left + hR.width * 0.5;
          const y0 = hR.bottom - 14;
          const x1 = aR.left + aR.width * 0.5;
          const y1 = aR.top + 16;
          // Graceful curved arc swaying organically toward the right
          const midX = (x0 + x1) * 0.5 + (x1 - x0) * 0.22;
          const midY = (y0 + y1) * 0.5;

          // Smooth ease-in-out curve for liquid gravity fall
          const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          const [dx, dy] = quadPt(x0, y0, midX, midY, x1, y1, e);
          const [tx, ty] = quadPt(x0, y0, midX, midY, x1, y1, Math.max(0, e - 0.11));
          const [n1x, n1y] = quadPt(x0, y0, midX, midY, x1, y1, Math.min(0.42, e * 0.55));
          const [n2x, n2y] = quadPt(x0, y0, midX, midY, x1, y1, Math.max(0.55, 1 - (1 - e) * 0.55));

          // Phase envelopes: stretch out from Home -> detach & fall as glossy droplet -> merge into About
          const topPull = Math.max(0, 1 - p * 2.15);          // detaches cleanly around p=0.46
          const botPull = Math.max(0, (p - 0.54) / 0.46);     // stretches up from About ring as drop nears
          const midBell = Math.sin(p * Math.PI);              // peaks mid-flight

          setCircle(dTop, x0, y0 + (1 - topPull) * 16, topPull * 30);
          setCircle(dNeck1, n1x, n1y, topPull * 17);
          setCircle(dDrop, dx, dy, 13 + midBell * 15);
          setCircle(dTrail, tx, ty, (8 + midBell * 9) * (1 - Math.abs(p - 0.5) * 0.7));
          setCircle(dNeck2, n2x, n2y, botPull * 18);
          setCircle(dBot, x1, y1 - (1 - botPull) * 14, botPull * 30);

          // Soft splash ripple ring on About oval as droplet lands (p = 0.78 -> 0.99)
          if (dRipple) {
            if (p > 0.76) {
              const rp = Math.min(1, (p - 0.76) / 0.23);
              setCircle(dRipple, x1, y1, 16 + rp * 54);
              dRipple.style.opacity = ((1 - rp) * 0.7).toFixed(3);
            } else {
              dRipple.style.opacity = '0';
            }
          }
        }
      }

      if (heroStage) {
        const sy = Math.max(0, window.scrollY || 0);
        const hp = Math.max(0, Math.min(1, sy / Math.max(420, vh * 0.72)));
        heroStage.style.transform = hp > 0.002 ? `translate3d(0, ${(hp * -26).toFixed(1)}px, 0) scale(${(1 - hp * 0.025).toFixed(4)})` : '';
        heroStage.style.opacity = hp > 0.002 ? `${(1 - hp * 0.22).toFixed(3)}` : '';
      }

      // 3. Experience timeline progress fill & node lighting
      if (expTimeline) {
        const rect = expTimeline.getBoundingClientRect();
        const triggerY = vh * 0.68;
        const pct = Math.max(0, Math.min(1, (triggerY - rect.top) / Math.max(1, rect.height)));
        expTimeline.style.setProperty('--tl-progress', `${(pct * 100).toFixed(1)}%`);
        expNodes.forEach(node => {
          const nRect = node.getBoundingClientRect();
          node.classList.toggle('is-lit', nRect.top + nRect.height * 0.5 <= triggerY);
        });
      }

      // 6. Layered vertical parallax on floating blurred background icons
      floatIcons.forEach((icon, idx) => {
        const parent = icon.closest('section');
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const depth = ((idx % 4) + 1) * 14 * (idx % 2 === 0 ? -1 : 1);
        icon.style.setProperty('--px-y', `${(centerOffset * depth).toFixed(1)}px`);
      });
    }

    function requestScrollEffects() {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollEffects);
      }
    }

    window.addEventListener('scroll', requestScrollEffects, { passive: true });
    window.addEventListener('resize', requestScrollEffects, { passive: true });
    updateScrollEffects();
  }

  // 9. Copy-to-Clipboard Dynamic Island Toast on Email links
  const copyToast = document.getElementById('copyToast');
  const copyToastText = document.getElementById('copyToastText');
  let toastTimer = null;

  function showCopyToast(message) {
    if (!copyToast) return;
    if (copyToastText) copyToastText.textContent = message;
    copyToast.classList.add('is-shown');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => copyToast.classList.remove('is-shown'), 2400);
  }

  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', () => {
      const email = link.getAttribute('href').replace(/^mailto:/i, '').split('?')[0].trim();
      if (!email) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email)
          .then(() => showCopyToast(`Copied ${email}`))
          .catch(() => showCopyToast(`Opening mail for ${email}`));
      } else {
        showCopyToast(`Email: ${email}`);
      }
    });
  });
});
