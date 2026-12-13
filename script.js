(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const intro = $('#intro');
  const experience = $('#experience');
  const enterButton = $('#enterButton');
  const toast = $('#toast');
  let toastTimer;
  let particleCount = 0;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function burst(x, y, count = 18) {
    const symbols = ['✦', '♥', '✧', '·', '♡'];
    for (let i = 0; i < count && particleCount < 90; i++) {
      const particle = document.createElement('span');
      particle.className = 'particle';
      particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.color = ['#ff8bd5', '#bca0ff', '#8deaff', '#ffe2ad'][i % 4];
      particle.style.setProperty('--dx', `${(Math.random() - .5) * 250}px`);
      particle.style.setProperty('--dy', `${(Math.random() - .5) * 210 - 30}px`);
      document.body.appendChild(particle);
      particleCount++;
      particle.addEventListener('animationend', () => {
        particle.remove();
        particleCount = Math.max(0, particleCount - 1);
      }, { once: true });
    }
  }

  function burstAtElement(element, count = 22) {
    const rect = element.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
  }

  function enterExperience() {
    if (intro.classList.contains('is-gone')) return;
    burst(window.innerWidth / 2, window.innerHeight / 2, 34);
    experience.classList.add('is-visible');
    intro.classList.add('is-gone');
    document.body.classList.remove('intro-active');
    window.setTimeout(() => { intro.setAttribute('aria-hidden', 'true'); }, 950);
  }
  document.body.classList.add('intro-active');
  enterButton.addEventListener('click', enterExperience);
  $('.skip-intro').addEventListener('click', (event) => {
    event.preventDefault();
    enterExperience();
    window.setTimeout(() => $('#home').scrollIntoView({ behavior: 'smooth' }), 100);
  });

  // Starfield uses a single canvas rather than hundreds of DOM elements.
  const canvas = $('#starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let width = 0, height = 0, dpr = 1;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(150, Math.floor(width * height / 9000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      radius: Math.random() * 1.4 + .2, alpha: Math.random() * .65 + .15,
      phase: Math.random() * Math.PI * 2, speed: Math.random() * .008 + .002
    }));
  }
  function drawStars() {
    ctx.clearRect(0, 0, width, height);
    for (const star of stars) {
      const twinkle = reducedMotion ? 1 : .72 + Math.sin(star.phase) * .28;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(229, 202, 255, ${star.alpha * twinkle})`;
      ctx.fill();
      if (!reducedMotion) star.phase += star.speed;
    }
    if (!reducedMotion) requestAnimationFrame(drawStars);
  }
  resizeCanvas();
  drawStars();
  window.addEventListener('resize', () => { resizeCanvas(); if (reducedMotion) drawStars(); });

  // Scroll entrance effects.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-revealed'));
  }

  // Interactive appreciation cards.
  $$('.reason-card').forEach(card => {
    card.addEventListener('click', () => {
      const isOpen = card.classList.toggle('is-open');
      card.setAttribute('aria-expanded', String(isOpen));
      $('.card-hint', card).textContent = isOpen ? 'Message revealed ✓' : 'Tap to reveal +';
      if (isOpen) burstAtElement(card, 8);
    });
  });

  // Flower messages.
  $$('.flower').forEach(flower => {
    flower.addEventListener('click', () => {
      $('#gardenMessage').textContent = flower.dataset.message;
      burstAtElement(flower, 10);
    });
  });

  // Open and close the letter. The full letter remains available in the page.
  const envelope = $('#envelope');
  const openLetter = $('#openLetter');
  openLetter.addEventListener('click', () => {
    const isOpen = envelope.classList.toggle('is-open');
    openLetter.setAttribute('aria-expanded', String(isOpen));
    openLetter.textContent = isOpen ? 'Close Your Letter 💌' : 'Open Your Letter 💌';
    if (isOpen) {
      burstAtElement(envelope, 18);
      showToast('A little letter, with lots of love. ❤️');
    }
  });

  // Playful meter, not a real measurement.
  let meterRevealed = false;
  $('#revealMeter').addEventListener('click', (event) => {
    const ring = $('#meterRing');
    const number = $('#meterNumber');
    const result = $('#meterResult');
    ring.style.background = 'conic-gradient(from -90deg, #ff72c6 0deg, #a78bfa 180deg, #62d8ff 360deg)';
    ring.setAttribute('aria-label', 'Appreciation meter: 100 percent, playful celebration');
    number.textContent = '100%';
    result.textContent = '100% ONE OF A KIND — SAKSHI! 💖👑';
    burstAtElement(ring, 28);
    meterRevealed = true;
    event.currentTarget.textContent = meterRevealed ? 'Celebrate Again ✨' : 'Reveal The Magic ✨';
  });

  const positiveMessages = [
    'Keep shining, Sakshi. ✨',
    'Your dreams deserve a chance to grow. 💜',
    'May happiness follow you wherever you go. 🌸',
    'You are special in your own way. 👑',
    'Never stop believing in yourself. 💖',
    'You deserve kind days and beautiful opportunities. 🌙',
    'Your future is full of possibilities. ✨'
  ];
  let lastMessage = -1;
  function showRandomMessage() {
    let index = Math.floor(Math.random() * positiveMessages.length);
    if (positiveMessages.length > 1 && index === lastMessage) index = (index + 1) % positiveMessages.length;
    lastMessage = index;
    $('#orbMessage').textContent = positiveMessages[index];
  }
  $('#magicOrb').addEventListener('click', event => {
    showRandomMessage();
    burstAtElement(event.currentTarget, 24);
  });
  $('#celebrateButton').addEventListener('click', event => {
    burstAtElement(event.currentTarget, 45);
    showToast('Sending a little extra magic to Sakshi! 💖');
  });

  // Optional local music. Never autoplay; gracefully handle a missing file.
  const music = $('#backgroundMusic');
  const musicToggle = $('#musicToggle');
  musicToggle.addEventListener('click', async () => {
    if (!music.paused) {
      music.pause();
      musicToggle.setAttribute('aria-pressed', 'false');
      $('.music-label', musicToggle).textContent = 'Music: Off';
      return;
    }
    try {
      await music.play();
      musicToggle.setAttribute('aria-pressed', 'true');
      $('.music-label', musicToggle).textContent = 'Music: On';
    } catch (_) {
      showToast('Add your own music file at assets/music.mp3 to use this button.');
      musicToggle.setAttribute('aria-pressed', 'false');
      $('.music-label', musicToggle).textContent = 'Music: Off';
    }
  });
  music.addEventListener('error', () => {
    musicToggle.setAttribute('aria-pressed', 'false');
    $('.music-label', musicToggle).textContent = 'Music: Off';
  });
})();