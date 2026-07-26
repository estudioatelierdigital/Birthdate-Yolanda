// =========================
// COUNTDOWN
// =========================

// Fecha y hora actualizada (22 de agosto de 2026 a las 8:00 PM)
const targetDate = new Date('2026-08-22T20:00:00-06:00').getTime();

const countdownElements = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds'),
  message: document.getElementById('countdown-message')
};

let countdownInterval;

function formatNumber(value) {
  return String(Math.max(value, 0)).padStart(2, '0');
}

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    countdownElements.days.textContent = '00';
    countdownElements.hours.textContent = '00';
    countdownElements.minutes.textContent = '00';
    countdownElements.seconds.textContent = '00';
    countdownElements.message.textContent = '¡Hoy celebramos a Yolanda!';
    clearInterval(countdownInterval);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  countdownElements.days.textContent = formatNumber(days);
  countdownElements.hours.textContent = formatNumber(hours);
  countdownElements.minutes.textContent = formatNumber(minutes);
  countdownElements.seconds.textContent = formatNumber(seconds);
}

if (countdownElements.days && countdownElements.hours && countdownElements.minutes && countdownElements.seconds) {
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
}

// =========================
// MUSIC PLAYER
// =========================

const musicBtn = document.getElementById('music-btn');
const audio = document.getElementById('audio');

let isPlaying = false;

function updateMusicButton() {
  if (!musicBtn) return;

  musicBtn.innerHTML = isPlaying
    ? '<i class="fa-solid fa-pause"></i>'
    : '<i class="fa-solid fa-play"></i>';

  musicBtn.classList.toggle('is-playing', isPlaying);
  musicBtn.setAttribute('aria-label', isPlaying ? 'Pausar música' : 'Reproducir música');
}

if (musicBtn && audio) {
  musicBtn.addEventListener('click', async () => {
    try {
      if (isPlaying) {
        audio.pause();
        isPlaying = false;
      } else {
        await audio.play();
        isPlaying = true;
      }

      updateMusicButton();
    } catch (error) {
      console.warn('El navegador bloqueó la reproducción automática de audio.', error);
    }
  });

  audio.addEventListener('ended', () => {
    isPlaying = false;
    updateMusicButton();
  });

  audio.addEventListener('pause', () => {
    if (!audio.ended) {
      isPlaying = false;
      updateMusicButton();
    }
  });

  audio.addEventListener('play', () => {
    isPlaying = true;
    updateMusicButton();
  });
}

// =========================
// SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.18,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}