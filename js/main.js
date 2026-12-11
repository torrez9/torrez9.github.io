document.addEventListener('DOMContentLoaded', () => {
  // 1. Subtle Binary Matrix Background
  const canvas = document.getElementById('binaryCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const fontSize = 14;
    let columns = 0;
    let drops = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawMatrix = () => {
      ctx.fillStyle = 'rgba(9, 13, 22, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      for (let i = 0; i < drops.length; i++) {
        const bit = Math.random() > 0.5 ? '1' : '0';
        ctx.fillStyle = i % 5 === 0 ? '#a855f7' : '#4338ca';
        ctx.fillText(bit, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
          drops[i] = 0;
        }
        drops[i] += 0.45;
      }
      requestAnimationFrame(drawMatrix);
    };
    requestAnimationFrame(drawMatrix);
  }

  // 2. Typing Effect
  const typingEl = document.getElementById('typingText');
  if (typingEl) {
    const phrases = [
      'Full-Stack Developer & Systems Engineer',
      'Laravel + Vue.js + Inertia.js Specialist',
      'DevOps & Cloud Infrastructure Practitioner',
      'Building scalable & reliable software solutions'
    ];
    let pIdx = 0;
    let cIdx = 0;
    let deleting = false;

    const tick = () => {
      const current = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        typingEl.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        cIdx--;
        typingEl.textContent = current.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
        }
      }
      setTimeout(tick, deleting ? 32 : 58);
    };
    tick();
  }

  // 3. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Project Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 5. Copy Email Button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        const original = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copiado';
        setTimeout(() => {
          copyBtn.innerHTML = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 6. Dynamic Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
