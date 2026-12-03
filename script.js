document.addEventListener('DOMContentLoaded', () => {
  const navTabs = Array.from(document.querySelectorAll('.nav-tab'));
  const viewPanes = Array.from(document.querySelectorAll('.view-pane'));
  const tabKeys = navTabs.map((t) => t.dataset.target);
  const toastEl = document.getElementById('action-toast');
  let toastTimer = null;

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  }

  function switchView(targetKey) {
    navTabs.forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.target === targetKey);
    });

    viewPanes.forEach((pane) => {
      const isMatch = pane.id === `view-${targetKey}`;
      pane.classList.remove('is-visible');
      if (isMatch) {
        void pane.offsetWidth;
        pane.classList.add('is-visible');
      }
    });
  }

  navTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      switchView(tab.dataset.target);
    });
  });

  document.querySelectorAll('.brand-mark, #footer-home-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('hello');
    });
  });

  const sayHeyBtn = document.getElementById('btn-say-hey');
  if (sayHeyBtn) {
    sayHeyBtn.addEventListener('click', () => {
      switchView('about');
      const nameField = document.getElementById('sender-name');
      if (nameField) nameField.focus();
    });
  }

  const exploreWorkBtn = document.getElementById('btn-explore-work');
  if (exploreWorkBtn) {
    exploreWorkBtn.addEventListener('click', () => {
      switchView('projects');
    });
  }

  const msgIconBtn = document.getElementById('btn-quick-msg');
  const msgBadge = document.getElementById('msg-badge');
  if (msgIconBtn) {
    msgIconBtn.addEventListener('click', () => {
      switchView('about');
      if (msgBadge) msgBadge.textContent = '0';
      showToast('Opened Contact & Note Box');
      const msgField = document.getElementById('sender-msg');
      if (msgField) msgField.focus();
    });
  }

  const callIconBtn = document.getElementById('btn-quick-call');
  if (callIconBtn) {
    callIconBtn.addEventListener('click', () => {
      const phone = '+92 3175572023';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(phone).catch(() => {});
      }
      showToast(`Phone copied: ${phone}`);
      window.location.href = 'tel:+923175572023';
    });
  }

  const profileIconBtn = document.getElementById('btn-quick-profile');
  if (profileIconBtn) {
    profileIconBtn.addEventListener('click', () => {
      switchView('skills');
      showToast('Viewing Skills & Bio');
    });
  }

  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      if (name) {
        formFeedback.textContent = `Thanks ${name}! Your note for Aiza has been sent.`;
        showToast('Note sent to Aiza Faiz');
        contactForm.reset();
      }
    });
  }

  const cycleBtn = document.getElementById('btn-cycle-view');
  if (cycleBtn) {
    cycleBtn.addEventListener('click', () => {
      const activeIdx = navTabs.findIndex((t) => t.classList.contains('is-active'));
      const nextIdx = (activeIdx + 1) % tabKeys.length;
      switchView(tabKeys[nextIdx]);
    });
  }

  const canvas = document.getElementById('blossom-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const blossoms = [];
    let lastTime = 0;

    function fitCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    fitCanvas();
    window.addEventListener('resize', fitCanvas);

    function createBlossom(x, y) {
      const shades = [
        { outer: '#f7a1be', inner: '#ffdbe7' },
        { outer: '#f48fb1', inner: '#ffe4ed' },
        { outer: '#f9b4cb', inner: '#fff0f5' }
      ];
      const palette = shades[Math.floor(Math.random() * shades.length)];

      blossoms.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.55,
        vy: 0.35 + Math.random() * 0.45,
        radius: 4.5 + Math.random() * 2.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.03,
        life: 1,
        outer: palette.outer,
        inner: palette.inner
      });

      if (blossoms.length > 38) {
        blossoms.shift();
      }
    }

    window.addEventListener('mousemove', (e) => {
      const now = performance.now();
      if (now - lastTime > 65) {
        createBlossom(e.clientX, e.clientY);
        lastTime = now;
      }
    });

    function drawCherryBlossom(b) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle);
      ctx.globalAlpha = Math.max(0, b.life * 0.92);

      const petalCount = 5;
      for (let i = 0; i < petalCount; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / petalCount);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-b.radius * 0.55, -b.radius * 0.45, -b.radius * 0.5, -b.radius * 1.15, -b.radius * 0.12, -b.radius * 1.05);
        ctx.lineTo(0, -b.radius * 0.88);
        ctx.lineTo(b.radius * 0.12, -b.radius * 1.05);
        ctx.bezierCurveTo(b.radius * 0.5, -b.radius * 1.15, b.radius * 0.55, -b.radius * 0.45, 0, 0);
        ctx.closePath();

        const grad = ctx.createRadialGradient(0, -b.radius * 0.2, 0.5, 0, -b.radius * 0.8, b.radius);
        grad.addColorStop(0, b.inner);
        grad.addColorStop(1, b.outer);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.lineWidth = 0.6;
        ctx.strokeStyle = 'rgba(185, 92, 122, 0.4)';
        ctx.stroke();
        ctx.restore();
      }

      ctx.strokeStyle = '#d96b8a';
      ctx.lineWidth = 0.65;
      for (let s = 0; s < 5; s++) {
        const a = (s * Math.PI * 2) / 5 + 0.3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * b.radius * 0.34, Math.sin(a) * b.radius * 0.34);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(0, 0, b.radius * 0.16, 0, Math.PI * 2);
      ctx.fillStyle = '#ffd97d';
      ctx.fill();

      ctx.restore();
    }

    function renderLoop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = blossoms.length - 1; i >= 0; i--) {
        const b = blossoms[i];
        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.spin;
        b.life -= 0.016;

        if (b.life <= 0) {
          blossoms.splice(i, 1);
        } else {
          drawCherryBlossom(b);
        }
      }

      requestAnimationFrame(renderLoop);
    }

    renderLoop();
  }
});
