// Ganti dengan nomor WhatsApp kamu (diawali 62, tanpa +)
const WHATSAPP_NUMBER = '6282255831710';

const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const giftBox = document.getElementById('giftBox');
const openGiftBtn = document.getElementById('openGiftBtn');
const wishForm = document.getElementById('wishForm');

function playCustomMusic() {
  if (!musicBtn) return;
  musicBtn.style.display = 'flex';
  if (!bgMusic) return;

  bgMusic.play().then(() => {
    musicBtn.classList.add('playing');
  }).catch(() => {
    musicBtn.classList.remove('playing');
  });
}

if (musicBtn && bgMusic) {
  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play().then(() => musicBtn.classList.add('playing')).catch(() => {});
    } else {
      bgMusic.pause();
      musicBtn.classList.remove('playing');
    }
  });
}

// Canvas salju & kerlap-kerlip cahaya
const canvas = document.getElementById('fxCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let width = window.innerWidth;
let height = window.innerHeight;
let snowflakes = [];
const sparkles = [];
let snowBoost = false;

function resizeCanvas() {
  if (!canvas) return;
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function initParticles() {
  snowflakes = Array.from({ length: 55 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.6 + 1,
    vy: Math.random() * 0.9 + 0.4,
    vx: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.6 + 0.3,
  }));
}

initParticles();

function triggerSparkleBurst(count = 45) {
  for (let i = 0; i < count; i += 1) {
    sparkles.push({
      x: width / 2 + (Math.random() - 0.5) * 100,
      y: height / 2 + (Math.random() - 0.5) * 80,
      r: Math.random() * 3.5 + 1.5,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.6) * 6,
      life: 1,
      decay: Math.random() * 0.015 + 0.008,
      color: Math.random() > 0.35 ? '#f5d07a' : '#ffffff',
    });
  }
}

function animateFX() {
  if (ctx) {
    ctx.clearRect(0, 0, width, height);

    for (const s of snowflakes) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
      ctx.fill();

      s.y += snowBoost ? s.vy * 2.2 : s.vy;
      s.x += s.vx + Math.sin(s.y * 0.01) * 0.3;

      if (s.y > height + 5) {
        s.y = -5;
        s.x = Math.random() * width;
      }
    }

    for (let i = sparkles.length - 1; i >= 0; i -= 1) {
      const sp = sparkles[i];
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fillStyle = sp.color;
      ctx.globalAlpha = Math.max(sp.life, 0);
      ctx.shadowBlur = 12;
      ctx.shadowColor = '#f5d07a';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.04;
      sp.life -= sp.decay;

      if (sp.life <= 0) sparkles.splice(i, 1);
    }
  }

  requestAnimationFrame(animateFX);
}

animateFX();

function switchStage(fromId, toId) {
  const fromEl = document.getElementById(fromId);
  const toEl = document.getElementById(toId);
  if (!fromEl || !toEl) return;

  fromEl.classList.remove('visible');

  setTimeout(() => {
    fromEl.classList.remove('active');
    toEl.classList.add('active');
    requestAnimationFrame(() => {
      toEl.classList.add('visible');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 650);
}

function openGift() {
  if (!giftBox || giftBox.classList.contains('opening')) return;
  giftBox.classList.add('opening');

  snowBoost = true;
  triggerSparkleBurst(65);
  setTimeout(() => triggerSparkleBurst(35), 250);

  playCustomMusic();

  setTimeout(() => {
    snowBoost = false;
    switchStage('stage1', 'stage2');
  }, 900);
}

if (giftBox) giftBox.addEventListener('click', openGift);
if (openGiftBtn) openGiftBtn.addEventListener('click', openGift);

// Mini-game hias pohon
let placedCount = 0;
const ornamentButtons = document.querySelectorAll('.orn-btn');
const totalOrnaments = ornamentButtons.length || 6;
const progressText = document.getElementById('progressText');
const treeScene = document.getElementById('treeScene');

if (progressText) {
  progressText.textContent = `0 / ${totalOrnaments} Hiasan Terpasang`;
}

ornamentButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const slot = document.getElementById(targetId);
    if (!slot || slot.classList.contains('placed')) return;

    slot.classList.add('placed');
    btn.classList.add('used');
    placedCount += 1;

    if (progressText) {
      progressText.textContent = `${placedCount} / ${totalOrnaments} Hiasan Terpasang`;
    }

    triggerSparkleBurst(14);

    if (placedCount === totalOrnaments) {
      if (treeScene) treeScene.classList.add('glow');
      if (progressText) {
        progressText.textContent = 'Pohon Natalmu Cantik Banget! ✨';
      }
      triggerSparkleBurst(60);

      setTimeout(() => {
        switchStage('stage2', 'stage3');
      }, 1250);
    }
  });
});

// Kirim harapan ke WhatsApp
if (wishForm) {
  wishForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const wishInput = document.getElementById('wishInput');
    const wish = wishInput ? wishInput.value.trim() : '';
    if (!wish) return;

    const text = `Hai! Aku sudah buka kartu ucapan Natal dari kamu\n\n Harapanku:\n"${wish}"`;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  });
}