// ===== GLOBAL DOM READY =====
document.addEventListener('DOMContentLoaded', function() {
  // ---- LOADER FADE ----
  window.addEventListener('load', function() {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => loader.style.display = 'none', 600);
    }
  });

  // ---- MOBILE MENU TOGGLE ----
  const toggleBtn = document.getElementById('toggleBtn');
  const nav = document.getElementById('navMenu');
  if (toggleBtn && nav) {
    toggleBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      nav.classList.toggle('active');
    });
  }

  // ---- DROPDOWN TOGGLE ----
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(drop => {
    const btn = drop.querySelector('.drop-btn');
    if (btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        dropdowns.forEach(d => d.classList.remove('active'));
        drop.classList.toggle('active');
      });
    }
  });

  // ---- CLICK OUTSIDE TO CLOSE ----
  document.addEventListener('click', function(e) {
    if (!nav?.contains(e.target) && !toggleBtn?.contains(e.target)) {
      nav?.classList.remove('active');
      dropdowns.forEach(d => d.classList.remove('active'));
    }
  });

  // ---- CLOSE MENU WHEN LINK CLICKED ----
  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => nav?.classList.remove('active'));
  });

  // ---- STICKY NAVBAR ----
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) header?.classList.add('scrolled');
    else header?.classList.remove('scrolled');
  });

  // ---- ACTIVE NAVIGATION HIGHLIGHT ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
      const parentDrop = link.closest('.dropdown');
      if (parentDrop) {
        const btn = parentDrop.querySelector('.drop-btn');
        if (btn) btn.classList.add('active');
      }
    }
  });

  // ---- TYPING EFFECT ----
  const typingEl = document.getElementById('typing-text');
  const cursor = document.getElementById('cursor');
  if (typingEl && cursor) {
    const text = "Government College of Technology Layyah";
    let i = 0;
    function type() {
      if (i < text.length) {
        typingEl.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 50);
      } else {
        setTimeout(() => cursor.style.display = 'none', 800);
      }
    }
    type();
  }

  // ---- SLIDERS INIT ----
  initSlider('leaderTrack', 'leaderDots');
  initSlider('whyTrack', 'whyDots');
  initSlider('galleryTrack', 'galleryDots');

  // ---- COPY BUTTONS (contact page) ----
  window.copyText = function(elementId, btn) {
    const text = document.getElementById(elementId)?.innerText;
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      const original = btn.innerText;
      btn.innerText = 'Copied ✓';
      btn.style.background = '#28a745';
      setTimeout(() => {
        btn.innerText = original;
        btn.style.background = '#0B6623';
      }, 1500);
    });
  };
});

// ===== SLIDER FUNCTION (mobile only) =====
function initSlider(trackId, dotsId) {
  const track = document.getElementById(trackId);
  const dotsContainer = document.getElementById(dotsId);
  if (!track || !dotsContainer) return;

  const dots = dotsContainer.querySelectorAll('.dot');
  if (!dots.length) return;

  let currentIndex = 0;
  const totalSlides = dots.length;

  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentIndex = index;
    if (window.innerWidth <= 1024) {
      const cardWidth = track.children[0]?.clientWidth + 15 || 0;
      track.scrollTo({ left: currentIndex * cardWidth, behavior: 'smooth' });
    }
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  }

  // Click on dots
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => goToSlide(i));
  });

  // Scroll event (only on mobile)
  track.addEventListener('scroll', () => {
    if (window.innerWidth <= 1024) {
      const cardWidth = track.children[0]?.clientWidth + 15 || 0;
      const newIndex = Math.round(track.scrollLeft / cardWidth);
      if (newIndex !== currentIndex && newIndex >= 0 && newIndex < totalSlides) {
        currentIndex = newIndex;
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
      }
    }
  });

  // Auto slide on mobile
  let interval;
  function startAutoSlide() {
    if (interval) clearInterval(interval);
    interval = setInterval(() => {
      if (window.innerWidth <= 1024) {
        let nextIndex = (currentIndex + 1) % totalSlides;
        goToSlide(nextIndex);
      }
    }, 4000);
  }
  startAutoSlide();

  // Pause on touch
  track.addEventListener('touchstart', () => clearInterval(interval));
  track.addEventListener('touchend', startAutoSlide);

  // On resize, reset dots if switching to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      // Desktop par pehla dot active ho (ya koi bhi, bas dikhta rahe)
      dots.forEach((dot, i) => dot.classList.toggle('active', i === 0));
    } else {
      // Mobile par current index ke according dots set karo
      goToSlide(currentIndex);
    }
  });
}