const EPOCHS = [
  {
    period: 'EPOCH 01 — 2023–2024',
    title: 'Foundations: Strip away the noise.',
    desc: 'Every durable system begins with restraint. Semantic markup, strict type scales, and zero-dependency primitives create a base that never rots.',
    tags: ['Semantic HTML', 'Fluid Type', 'Zero Bloat']
  },
  {
    period: 'EPOCH 02 — 2024–2025',
    title: 'Systems: Tokens before components.',
    desc: 'Consistent spacing, surface hierarchy, and accessible contrast ratios turn isolated pages into cohesive editorial systems.',
    tags: ['Design Tokens', 'CSS Grid', 'WCAG Contrast']
  },
  {
    period: 'EPOCH 03 — 2025–2026',
    title: 'Motion: Tactile, never theatrical.',
    desc: 'Motion should clarify state changes and spatial relationships. Subtle reveals and crisp transitions keep the interface alive without slowing it down.',
    tags: ['Scroll Reveal', '60fps', 'Reduced Motion']
  },
  {
    period: 'EPOCH 04 — 2026 & BEYOND',
    title: 'Longevity: Built to outlast trends.',
    desc: 'When you avoid heavy abstractions and respect web standards, your work remains fast, legible, and maintainable years after launch.',
    tags: ['Web Standards', 'Fast First Paint', 'Editorial Craft']
  }
];

const tabs = document.querySelectorAll('.epoch-tab');
const periodEl = document.getElementById('epoch-period');
const titleEl = document.getElementById('epoch-title');
const descEl = document.getElementById('epoch-desc');
const tagsEl = document.getElementById('epoch-tags');

function selectEpoch(index) {
  const data = EPOCHS[index];
  if (!data) return;

  tabs.forEach((tab, i) => {
    const active = i === index;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });

  document.getElementById('epoch-panel').setAttribute(
    'aria-labelledby',
    `epoch-tab-${index}`
  );
  periodEl.textContent = data.period;
  titleEl.textContent = data.title;
  descEl.textContent = data.desc;
  tagsEl.innerHTML = data.tags.map((tag) => `<li>${tag}</li>`).join('');
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    selectEpoch(Number(tab.dataset.epoch));
  });

  tab.addEventListener('keydown', (event) => {
    const index = Number(tab.dataset.epoch);
    let next;

    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % tabs.length;
        break;
      case 'ArrowLeft':
        next = (index - 1 + tabs.length) % tabs.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    tabs[next].focus();
    selectEpoch(next);
  });
});

// Live clock in header
const clockEl = document.getElementById('live-clock');
function updateClock() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
}
updateClock();
setInterval(updateClock, 1000);

// Theme toggle
const themeBtn = document.getElementById('theme-toggle');
const themeLabel = themeBtn.querySelector('.theme-label');
themeBtn.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeLabel.textContent = isDark ? 'DARK' : 'LIGHT';
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
