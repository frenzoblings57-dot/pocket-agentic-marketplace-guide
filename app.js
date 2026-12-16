const sections = [...document.querySelectorAll('[data-section]')];
const navLinks = [...document.querySelectorAll('[data-nav]')];
const progress = document.querySelector('[data-progress]');

function updateProgress(id) {
  const index = Math.max(0, sections.findIndex((section) => section.id === id));
  const percent = ((index + 1) / sections.length) * 100;
  progress.style.width = `${percent}%`;
  navLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.nav === id));
}

const observer = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (visible) updateProgress(visible.target.id);
}, { rootMargin: '-18% 0px -62% 0px', threshold: [0.1, 0.35, 0.7] });
sections.forEach((section) => observer.observe(section));

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const target = document.querySelector(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(target.innerText);
      const original = button.textContent;
      button.textContent = 'Copied';
      setTimeout(() => { button.textContent = original; }, 1400);
    } catch {
      button.textContent = 'Select manually';
    }
  });
}

updateProgress(sections[0]?.id || 'part-one');
