/* Crisp-LaDew Fire Protection — Prototype Interaction Script V2 */
(function () {
  // 1. Mobile Nav Toggle
  const toggle = document.getElementById('nav-toggle') || document.querySelector('[data-nav-toggle]');
  const mobileMenu = document.getElementById('nav-mobile') || document.getElementById('mobile-nav');
  if (toggle && mobileMenu) {
    const setOpen = (open) => {
      mobileMenu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => {
      setOpen(!mobileMenu.classList.contains('is-open'));
    });
    mobileMenu.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && mobileMenu.classList.contains('is-open')) setOpen(false);
    });
  }

  // 2. Smooth Scroll Reveals (zero CLS, honors prefers-reduced-motion)
  const reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-revealed'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
      reveals.forEach((el) => io.observe(el));
    }
  }

  // 3. Interactive 4-Pillar Systems Explorer (Homepage)
  const expTabs = document.querySelectorAll('[data-explorer-tab]');
  const expPanels = document.querySelectorAll('[data-explorer-panel]');
  if (expTabs.length && expPanels.length) {
    expTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-explorer-tab');
        expTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        expPanels.forEach((p) => {
          p.classList.toggle('is-active', p.getAttribute('data-explorer-panel') === key);
        });
      });
    });
  }

  // 4. Simulated Employment Form Submission
  document.querySelectorAll('form[data-proto-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const box = form.querySelector('.form-success');
      if (box) {
        box.classList.add('is-visible');
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();
    });
  });

  // 5. Interactive Blog Hub: Category Filter + Live Search + Sort + Empty Reset
  const filterBtns = document.querySelectorAll('[data-blog-filter]');
  const searchInput = document.getElementById('blog-search');
  const sortSelect = document.getElementById('blog-sort');
  const grid = document.getElementById('blog-grid');
  const countEl = document.getElementById('blog-count');
  const emptyEl = document.getElementById('blog-empty');
  const resetBtn = document.getElementById('blog-reset');

  if (grid) {
    const cards = Array.from(grid.querySelectorAll('[data-post-card], .blog-index-row'));
    let activeCat = 'all';

    const updateBlog = () => {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const sortMode = sortSelect ? sortSelect.value : 'newest';

      cards.sort((a, b) => {
        const da = a.getAttribute('data-date') || '';
        const db = b.getAttribute('data-date') || '';
        const ta = (a.getAttribute('data-title') || '').toLowerCase();
        const tb = (b.getAttribute('data-title') || '').toLowerCase();
        if (sortMode === 'oldest') return da.localeCompare(db);
        if (sortMode === 'alpha') return ta.localeCompare(tb);
        return db.localeCompare(da);
      });

      let visible = 0;
      cards.forEach((card) => {
        const cat = card.getAttribute('data-cat') || '';
        const text = (card.getAttribute('data-search') || '').toLowerCase();
        const match = (activeCat === 'all' || cat === activeCat) && (!q || text.includes(q));
        card.style.display = match ? '' : 'none';
        grid.appendChild(card);
        if (match) visible++;
      });

      if (countEl) countEl.textContent = visible + ' article' + (visible === 1 ? '' : 's') + ' shown';
      if (emptyEl) emptyEl.classList.toggle('is-visible', visible === 0);
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeCat = btn.getAttribute('data-blog-filter') || 'all';
        updateBlog();
      });
    });
    if (searchInput) searchInput.addEventListener('input', updateBlog);
    if (sortSelect) sortSelect.addEventListener('change', updateBlog);
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCat = 'all';
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'newest';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-blog-filter') === 'all'));
        updateBlog();
      });
    }
  }

  // 6. Article Reading Progress Bar
  const progressBar = document.getElementById('read-progress');
  if (progressBar) {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      progressBar.style.width = pct + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();

// Performance Snapshot modal toggle
(function () {
  const openBtn = document.getElementById("perf-modal-open");
  const modal = document.getElementById("perf-modal");
  const closeBtn = document.getElementById("perf-modal-close");
  if (!openBtn || !modal) return;
  openBtn.addEventListener("click", () => modal.classList.add("is-open"));
  if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.remove("is-open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("is-open"); });
})();
