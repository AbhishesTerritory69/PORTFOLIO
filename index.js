// Mobile nav toggle
const nav = document.querySelector('.navbar');
const burger = document.querySelector('.hamburger');
burger?.addEventListener('click', () => nav.classList.toggle('open'));

// Active section highlight
const links = document.querySelectorAll('.nav-link');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));
const onScroll = () => {
  const pos = window.scrollY + 120;
  sections.forEach((sec, i) => {
    if(!sec) return;
    const top = sec.offsetTop, bottom = top + sec.offsetHeight;
    links[i].classList.toggle('active', pos >= top && pos < bottom);
  });
};
window.addEventListener('scroll', onScroll);
onScroll();