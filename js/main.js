// Dinâmica Construções - main.js
const WHATSAPP_NUMBER = '351913054037';
const WA_DEFAULT_MSG = 'Olá, gostaria de solicitar um orçamento.';

document.addEventListener('DOMContentLoaded', () => {
  // Loader
  const loader = document.querySelector('.loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hide'), 400);
      setTimeout(() => loader.remove(), 1100);
    });
  }

  // Nav scroll
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.menu');
  if (burger && menu) {
    burger.addEventListener('click', () => menu.classList.toggle('open'));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
  }

  // Reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }});
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Counter animation
  const counters = document.querySelectorAll('[data-count]');
  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      const dur = 1600; const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(c => cio.observe(c));

  // WhatsApp float
  const waBtn = document.querySelector('.wa-float');
  if (waBtn) waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_DEFAULT_MSG)}`;

  // Form
  const form = document.getElementById('quoteForm');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      const nome = (data.get('nome') || '').toString().trim().slice(0, 100);
      const tel = (data.get('telefone') || '').toString().trim().slice(0, 30);
      const email = (data.get('email') || '').toString().trim().slice(0, 120);
      const tipo = (data.get('tipo') || '').toString().trim();
      const desc = (data.get('descricao') || '').toString().trim().slice(0, 1000);
      if (!nome || !tel || !tipo || !desc) { alert('Por favor preencha todos os campos obrigatórios.'); return; }
      const msg =
`*Novo Pedido de Orçamento*

*Nome:* ${nome}
*Telefone:* ${tel}
*Email:* ${email || '—'}
*Serviço:* ${tipo}

*Descrição:*
${desc}`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
      const ok = document.querySelector('.form-msg');
      if (ok) { ok.classList.add('show','ok'); ok.textContent = 'Mensagem preparada! A abrir WhatsApp…'; }
      setTimeout(() => window.open(url, '_blank'), 600);
      form.reset();
    });
  }

  // Year
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
});
