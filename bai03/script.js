/* =========================================================
   CSE122 – CH03-02 | script.js  – Interactions & Particles
   ========================================================= */

// ---- Floating Particles ----
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = ['#2563eb', '#06b6d4', '#7c3aed', '#10b981', '#f59e0b'];
  const count = 60;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size = Math.random() * 3 + 1.5;
    const x = Math.random() * 100;
    const duration = Math.random() * 20 + 12;
    const delay = Math.random() * 20;
    const color = colors[Math.floor(Math.random() * colors.length)];

    p.style.cssText = `
      left: ${x}%;
      bottom: -10px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      box-shadow: 0 0 ${size * 2}px ${color};
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
    `;
    container.appendChild(p);
  }
})();

// ---- Typewriter effect for hero subtitle ----
(function typewriter() {
  const el = document.querySelector('.hero-sub');
  if (!el) return;

  const text = el.textContent.trim();
  el.textContent = '';
  el.style.opacity = '1';

  let i = 0;
  const timer = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(timer);
  }, 30);
})();

// ---- Smooth glow on card hover ----
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
});

// ---- Code block copy on click (optional UX touch) ----
document.querySelectorAll('.code-block, .demo-code').forEach(block => {
  block.style.cursor = 'pointer';
  block.title = 'Click để sao chép';

  block.addEventListener('click', () => {
    const text = block.innerText;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        showCopyToast();
      });
    }
  });
});

function showCopyToast() {
  const toast = document.createElement('div');
  toast.textContent = '✓ Đã sao chép!';
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '80px',
    right: '24px',
    background: 'linear-gradient(135deg, #1d4ed8, #7c3aed)',
    color: '#fff',
    padding: '10px 20px',
    borderRadius: '8px',
    fontFamily: "'Outfit', sans-serif",
    fontWeight: '600',
    fontSize: '13px',
    zIndex: '9999',
    boxShadow: '0 8px 24px rgba(37,99,235,.5)',
    transform: 'translateY(10px)',
    opacity: '0',
    transition: 'all 0.3s ease',
  });
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });

  setTimeout(() => {
    toast.style.transform = 'translateY(10px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 2000);
}

// ---- Scroll-reveal for cards ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card').forEach(card => {
  observer.observe(card);
});

// ---- Preview button ripple ----
const previewBtn = document.getElementById('preview-cta');
if (previewBtn) {
  previewBtn.addEventListener('click', (e) => {
    const ripple = document.createElement('span');
    const rect = previewBtn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.5;

    Object.assign(ripple.style, {
      position: 'absolute',
      width: size + 'px',
      height: size + 'px',
      left: (e.clientX - rect.left - size / 2) + 'px',
      top: (e.clientY - rect.top - size / 2) + 'px',
      background: 'rgba(255,255,255,0.3)',
      borderRadius: '50%',
      transform: 'scale(0)',
      animation: 'rippleEffect 0.6s ease-out',
      pointerEvents: 'none',
    });

    if (previewBtn.style.position !== 'relative') {
      previewBtn.style.position = 'relative';
      previewBtn.style.overflow = 'hidden';
    }
    previewBtn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
}

// Inject ripple keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleEffect {
    to { transform: scale(1); opacity: 0; }
  }
`;
document.head.appendChild(style);

// ---- Active highlight for cascade flow nodes ----
(function animateCascade() {
  const nodes = ['cn-browser', 'cn-external', 'cn-inline'];
  let idx = 0;

  function highlight() {
    nodes.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.querySelector('.cn-icon').style.boxShadow = '';
    });

    const el = document.getElementById(nodes[idx]);
    if (el) {
      const icon = el.querySelector('.cn-icon');
      icon.style.boxShadow = '0 0 24px 4px rgba(37,99,235,.6)';
      icon.style.transform = 'scale(1.12)';
      setTimeout(() => {
        icon.style.transform = '';
        icon.style.boxShadow = '';
        idx = (idx + 1) % nodes.length;
        setTimeout(highlight, 600);
      }, 1200);
    }
  }

  setTimeout(highlight, 1200);
})();
