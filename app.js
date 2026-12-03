const bootScreen = document.getElementById('bootScreen');
const bootFill = document.getElementById('bootFill');
const bootNote = document.getElementById('bootNote');
const bootModule = document.getElementById('bootModule');
const enterBtn = document.getElementById('enterBtn');
const siteShell = document.getElementById('siteShell');
const moduleLabel = document.getElementById('moduleLabel');
const progressLabel = document.getElementById('progressLabel');
const navDots = [...document.querySelectorAll('.nav-dot')];
const sections = [...document.querySelectorAll('main > section')];
const reveals = [...document.querySelectorAll('.reveal')];

let bootProgress = 0;
const bootMessages = [
  [18, 'carregando identidade visual...'],
  [36, 'preparando módulos...'],
  [58, 'montando demonstrações...'],
  [76, 'ativando navegação por scroll...'],
  [92, 'checando responsividade...'],
  [100, 'interface pronta.']
];
function openCourse() {
  bootScreen.classList.add('is-hidden');
  siteShell.setAttribute('aria-hidden', 'false');
  setTimeout(() => document.querySelector('#hero .btn-primary')?.focus({ preventScroll: true }), 550);
}
enterBtn.addEventListener('click', openCourse);
enterBtn.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') openCourse();
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
reveals.forEach(el => revealObserver.observe(el));

function updateScrollState() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
  progressLabel.textContent = `${p}%`;

  const focusY = window.innerHeight * 0.42;
  let active = sections[0];
  let bestDistance = Infinity;
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    const d = Math.abs(rect.top - focusY);
    if (d < bestDistance) { bestDistance = d; active = section; }
  });

  navDots.forEach(dot => dot.classList.toggle('is-active', dot.dataset.section === active.id));
  const module = active.dataset.module || '01';
  moduleLabel.textContent = `MÓDULO ${module}`;
}
window.addEventListener('scroll', updateScrollState, { passive: true });
window.addEventListener('resize', updateScrollState);
updateScrollState();

const menuBtn = document.getElementById('menuBtn');
const sideNav = document.getElementById('sideNav');
menuBtn?.addEventListener('click', () => {
  const open = sideNav.classList.toggle('is-mobile-open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

const slides = [
  {
    title: 'PERFIL',
    html: `
      <div class="mock-gh-nav"><span class="mock-gh-icon">◉</span><div class="mock-search">Search or jump to...</div><span class="mock-nav-link">Pull requests</span><span class="mock-nav-link">Issues</span></div>
      <div class="mock-body">
        <aside class="mock-sidebar">
          <div class="mock-avatar">LF</div>
          <div class="mock-name">Luis Felipe</div>
          <div class="mock-handle">@usuario</div>
          <div class="mock-side-line"></div><div class="mock-side-line" style="width:70%"></div>
        </aside>
        <div class="mock-content">
          <div class="mock-content-head"><span class="mock-title">Projetos em destaque</span><span class="mock-btn">Editar perfil</span></div>
          <div class="mock-cards">
            <div class="mock-card"><strong>detector-de-placas</strong><p>Reconhecimento de placas e painel web.</p><div class="mock-tags"><span class="mock-tag">Python</span><span class="mock-tag">OCR</span></div></div>
            <div class="mock-card"><strong>sensor-de-gas</strong><p>Protótipo com leitura e alerta.</p><div class="mock-tags"><span class="mock-tag">Arduino</span><span class="mock-tag">IoT</span></div></div>
            <div class="mock-card"><strong>site-portfolio</strong><p>Apresentação dos projetos e estudos.</p><div class="mock-tags"><span class="mock-tag">HTML</span><span class="mock-tag">CSS</span></div></div>
            <div class="mock-card"><strong>estudo-github</strong><p>Materiais do minicurso.</p><div class="mock-tags"><span class="mock-tag">Docs</span></div></div>
          </div>
        </div>
      </div>`
  },
  {
    title: 'REPOSITÓRIO',
    html: `
      <div class="mock-gh-nav"><span class="mock-gh-icon">◉</span><div class="mock-search">github / repositorio</div><span class="mock-nav-link">Code</span><span class="mock-nav-link">About</span></div>
      <div class="mock-content" style="padding:26px 32px;">
        <div class="mock-content-head"><div><div class="mock-title">detector-de-placas</div><div class="mock-pr-meta">Public · projeto de estudo</div></div><span class="mock-btn">Star</span></div>
        <div class="mock-row" style="margin-bottom:18px"><span class="mock-tag">Python</span><span class="mock-tag">OCR</span><span class="mock-tag">Web</span></div>
        <div class="mock-cards">
          <div class="mock-card"><strong>README.md</strong><p>Descrição, instalação e objetivo do projeto.</p></div>
          <div class="mock-card"><strong>src/</strong><p>Arquivos principais da aplicação.</p></div>
          <div class="mock-card"><strong>docs/</strong><p>Imagens e documentação do trabalho.</p></div>
          <div class="mock-card"><strong>LICENSE</strong><p>Regras de uso e distribuição.</p></div>
        </div>
      </div>`
  },
  {
    title: 'ISSUE',
    html: `
      <div class="mock-gh-nav"><span class="mock-gh-icon">◉</span><div class="mock-search">repositorio / issues</div><span class="mock-nav-link">Issues</span><span class="mock-nav-link">Projects</span></div>
      <div class="mock-content" style="padding:24px 30px;">
        <div class="mock-content-head"><span class="mock-title">Issues</span><span class="mock-btn">New issue</span></div>
        <div class="mock-issue-grid">
          <div class="issue-list">
            <div class="issue-item"><span class="issue-number">#21</span><span class="issue-title">Melhorar mensagem de erro</span><span class="issue-label">melhoria</span></div>
            <div class="issue-item"><span class="issue-number">#20</span><span class="issue-title">Corrigir imagem da câmera</span><span class="issue-label">bug</span></div>
            <div class="issue-item"><span class="issue-number">#19</span><span class="issue-title">Documentar instalação</span><span class="issue-label">docs</span></div>
          </div>
          <aside class="issue-side"><strong>Filtros</strong><p>status: open<br>label: bug<br>assignee: todos</p></aside>
        </div>
      </div>`
  },
  {
    title: 'PULL REQUEST',
    html: `
      <div class="mock-gh-nav"><span class="mock-gh-icon">◉</span><div class="mock-search">repositorio / pull request</div><span class="mock-nav-link">Pull requests</span><span class="mock-nav-link">Actions</span></div>
      <div class="mock-content" style="padding:28px 34px;">
        <div class="mock-pr">
          <div class="mock-pr-title">Ajusta layout da página inicial</div>
          <div class="mock-pr-meta">#14 · proposta de alteração</div>
          <div class="mock-line"></div>
          <span class="mock-status"><i></i> Checks passed</span>
          <div class="mock-comment"><strong>Revisão</strong><div>Layout melhorou. Falta apenas revisar o texto do botão.</div></div>
          <div class="mock-comment"><strong>Arquivos alterados</strong><div>styles.css · index.html · +42 / -16</div></div>
        </div>
      </div>`
  }
];

let currentSlide = 0;
const mockScreen = document.getElementById('mockScreen');
const demoTitle = document.getElementById('demoTitle');
const carouselCounter = document.getElementById('carouselCounter');
const carouselTabs = [...document.querySelectorAll('.carousel-tab')];

function renderSlide(index, instant = false) {
  currentSlide = (index + slides.length) % slides.length;
  const slide = slides[currentSlide];
  const swap = !instant && !prefersReducedMotion;
  if (swap) mockScreen.classList.add('is-swapping');
  const write = () => {
    mockScreen.innerHTML = slide.html;
    demoTitle.textContent = slide.title;
    carouselCounter.textContent = String(currentSlide + 1).padStart(2, '0');
    carouselTabs.forEach((tab, i) => {
      const active = i === currentSlide;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    if (swap) requestAnimationFrame(() => mockScreen.classList.remove('is-swapping'));
  };
  if (swap) setTimeout(write, 160); else write();
}

document.getElementById('prevSlide').addEventListener('click', () => renderSlide(currentSlide - 1));
document.getElementById('nextSlide').addEventListener('click', () => renderSlide(currentSlide + 1));
carouselTabs.forEach((tab, index) => tab.addEventListener('click', () => renderSlide(index)));
renderSlide(0, true);

let autoSlideTimer;
function startAutoSlide() {
  if (prefersReducedMotion) return;
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(() => {
    const rect = document.getElementById('interface').getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) renderSlide(currentSlide + 1);
  }, 5200);
}
startAutoSlide();

navDots.forEach(dot => {
  dot.addEventListener('click', () => {
    const id = dot.dataset.section;
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});

window.addEventListener('keydown', e => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (e.key === 'ArrowRight') renderSlide(currentSlide + 1);
  if (e.key === 'ArrowLeft') renderSlide(currentSlide - 1);
});

if (prefersReducedMotion) document.body.classList.add('reduced-motion');
