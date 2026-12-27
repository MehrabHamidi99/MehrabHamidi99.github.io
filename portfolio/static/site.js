'use strict';
document.body.classList.add('js');
const themeToggle = document.querySelector('.theme-toggle');
const applyTheme = theme => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#131c19' : '#f8f8f3';
  if (themeToggle) {
    const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
  }
};
if (themeToggle) {
  themeToggle.hidden = false;
  applyTheme(document.documentElement.dataset.theme || 'light');
  themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('mehrab-theme', theme); } catch (_) {}
    applyTheme(theme);
  });
}
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (menu && navigation) {
  menu.hidden = false;
  const closeMenu = () => {
    navigation.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    navigation.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu(); menu.focus();
    }
  });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
}
const productSection = document.getElementById('products');
if (navigation && productSection && 'IntersectionObserver' in window) {
  const homeLink = navigation.querySelector('a[href="/"]');
  const productsLink = navigation.querySelector('a[href="/#products"]');
  const sectionObserver = new IntersectionObserver(([entry]) => {
    const inProducts = entry.isIntersecting;
    const [current, other] = inProducts ? [productsLink, homeLink] : [homeLink, productsLink];
    other.removeAttribute('aria-current');
    current.setAttribute('aria-current', inProducts ? 'location' : 'page');
  }, { rootMargin: '-100px 0px -150px' });
  sectionObserver.observe(productSection);
}
const viewer = document.querySelector('.photo-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const photos = [...document.querySelectorAll('[data-photo]')];
  const caption = viewer.querySelector('#photo-caption');
  const image = new Image();
  viewer.prepend(image);
  let index = 0;
  const showPhoto = position => {
    index = (position + photos.length) % photos.length;
    const link = photos[index];
    const preview = link.querySelector('img');
    viewer.style.setProperty('--photo-ratio', preview.getAttribute('width') / preview.getAttribute('height'));
    image.alt = preview.alt;
    image.src = link.href;
    caption.textContent = link.dataset.photo;
  };
  photos.forEach((link, position) => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(position);
      viewer.showModal();
    });
  });
  viewer.addEventListener('click', event => {
    const step = event.target.closest('[data-step]');
    if (step) showPhoto(index + Number(step.dataset.step));
    if (event.target === viewer || event.target.closest('.close-photo')) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(index - 1);
    if (event.key === 'ArrowRight') showPhoto(index + 1);
  });
}
const controls = document.querySelector('.publication-controls');
if (controls) {
  controls.hidden = false;
  const search = document.querySelector('#paper-search');
  const papers = [...document.querySelectorAll('[data-paper]')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  let selected = 'All';
  const update = () => {
    const query = search.value.trim().toLocaleLowerCase();
    let count = 0;
    papers.forEach(paper => {
      const visible = (selected === 'All' || paper.dataset.type === selected) && paper.dataset.search.includes(query);
      paper.hidden = !visible;
      count += Number(visible);
    });
    document.querySelector('#paper-count').textContent = `${count} publication${count === 1 ? '' : 's'}`;
    document.querySelector('#no-results').hidden = count !== 0;
  };
  search.addEventListener('input', update);
  filters.forEach(button => button.addEventListener('click', () => {
    selected = button.dataset.filter;
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    update();
  }));
}
