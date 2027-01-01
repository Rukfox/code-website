const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

const dialog = document.querySelector('#image-dialog');
const views = [
  { id: 'current-editor', name: "Studio workspace", alt: "Work with agent chat beside the code editor and project explorer.", height: 817 },
  { id: 'current-diff', name: "Inline diff", alt: "Inspect additions and deletions and attach comments to specific lines.", height: 817 },
  { id: 'current-plan', name: "Task planning", alt: "Track completed, active, and pending steps alongside the conversation.", height: 817 },
  { id: 'current-review', name: "Change review", alt: "Inspect changed files and collect review feedback in the artifact panel.", height: 817 },
  { id: 'current-settings', name: 'Glass appearance', alt: 'Desktop settings with the Studio glass appearance controls.', height: 817 },
  { id: 'current-terminal', name: "Integrated terminal", alt: "Open the terminal, problems, and output panel inside Studio.", height: 817 },
];
const tabs = [...document.querySelectorAll('[data-view]')];
const preview = document.querySelector('#tour-preview');
let currentView = 0;
function selectView(index, focus = false) {
  const previousView = currentView;
  currentView = (index + views.length) % views.length;
  const view = views[currentView];
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === currentView));
    tab.tabIndex = i === currentView ? 0 : -1;
  });
  document.querySelector('#tour-panel').setAttribute('aria-labelledby', tabs[currentView].id);
  preview.src = 'ide-' + view.id + '.png';
  preview.alt = view.alt;
  preview.height = view.height;
  const button = document.querySelector('#tour-image');
  button.dataset.image = view.id;
  button.setAttribute('aria-label', 'Enlarge the ' + view.name.toLowerCase() + ' screenshot');
  document.querySelector('#view-count').textContent = '0' + (currentView + 1) + ' / 0' + views.length;
  if (previousView !== currentView && !reducedMotion.matches) {
    preview.animate([{ opacity: 0.35, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }],
      { duration: 260, easing: 'ease-out' });
  }
  if (focus) tabs[currentView].focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectView(index));
  tab.addEventListener('keydown', event => {
    const step = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1
      : ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 0;
    if (step || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      selectView(event.key === 'Home' ? 0 : event.key === 'End' ? views.length - 1 : index + step, true);
    }
  });
});
document.querySelector('#previous').addEventListener('click', () => selectView(currentView - 1));
document.querySelector('#next').addEventListener('click', () => selectView(currentView + 1));
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
  const view = views.find(item => item.id === button.dataset.image);
  const image = document.querySelector('#dialog-image');
  image.src = 'ide-' + view.id + '.png';
  image.alt = view.alt;
  document.querySelector('#image-caption').textContent = view.name + ' · Example workspace';
  dialog.showModal();
}));
document.querySelector('#close-image').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const channels = {
  telegram: ['Telegram', 'Receive notifications and resolve approvals through an outbound long-polling connection.'],
  discord: ['Discord', 'Continue sessions and resolve approvals through the outbound Discord Gateway connection.'],
  slack: ['Slack', 'Receive updates and respond to approval requests through Slack Socket Mode.']
};
const channelButtons = [...document.querySelectorAll('[data-channel]')];
channelButtons.forEach(button => button.addEventListener('click', () => {
  channelButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const [name, detail] = channels[button.dataset.channel];
  document.querySelector('#channel-name').textContent = name;
  document.querySelector('#channel-detail').textContent = detail;
}));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
  document.documentElement.classList.add('motion-ready');
}

const sectionLinks = [...nav.querySelectorAll('a[href^="#"]')];
const progress = document.querySelector('.scroll-progress i');
let pendingScroll = false;
function updateScroll() {
  pendingScroll = false;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
  let activeSection = '';
  sectionLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
      activeSection = link.getAttribute('href');
    }
  });
  sectionLinks.forEach(link => {
    if (link.getAttribute('href') === activeSection) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function scheduleScroll() {
  if (!pendingScroll) {
    pendingScroll = true;
    window.requestAnimationFrame(updateScroll);
  }
}
window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', scheduleScroll);
scheduleScroll();

const hero = document.querySelector('.hero');
const heroImage = hero.querySelector('.image-button img');
const choices = [...hero.querySelectorAll('[data-preview]')];
choices.forEach(button => button.addEventListener('click', () => {
  const view = views.find(item => item.id === button.dataset.preview);
  choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
  hero.querySelectorAll('[data-image]').forEach(link => link.dataset.image = view.id);
  heroImage.src = 'ide-' + view.id + '.png';
  heroImage.alt = view.alt;
  if (!reducedMotion.matches) heroImage.animate([{opacity: .3}, {opacity: 1}], {duration: 220});
}));

// Draw two fans of fine contour lines in the margins of the introduction.
// Render on resize and during pointer movement only.
const canvas = document.querySelector('#contours');
const ctx = canvas.getContext('2d');
let offset = 0;
let target = 0;
let frame;
function paint() {
  frame = null;
  offset += (target - offset) * .12;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
  }
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const span = Math.min(width * .46, 850);
  for (const side of [1, -1]) {
    ctx.save();
    if (side < 0) {
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
    }
    const ink = ctx.createLinearGradient(0, 0, span, 0);
    ink.addColorStop(0, '#af621d');
    ink.addColorStop(.28, '#ffb54a');
    ink.addColorStop(.8, '#bf671100');
    ctx.strokeStyle = ink;
    ctx.lineWidth = .85;
    for (let i = 0; i <= 74; i++) {
      const t = i / 74;
      const bend = side * (offset + 30);
      ctx.globalAlpha = .07 + .64 * Math.sin(t * Math.PI) ** 2;
      ctx.beginPath();
      ctx.moveTo(-span * .1, 95 + 480 * t + bend);
      ctx.bezierCurveTo(span * (.25 + t * .09), 70 + 590 * t + bend,
        span * (.1 + .28 * t), 680 - t * 450 - bend, span, 410 + t * 270);
      ctx.stroke();
    }
    ctx.restore();
  }
  if (Math.abs(target - offset) > .2) frame = requestAnimationFrame(paint);
}
function drawSoon() {
  if (!frame) frame = requestAnimationFrame(paint);
}
hero.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
  target = 70 * (event.clientX / innerWidth - .5);
  drawSoon();
});
hero.addEventListener('pointerleave', () => {
  target = 0;
  drawSoon();
});
window.addEventListener('resize', drawSoon);
paint();
