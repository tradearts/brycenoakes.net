const toggle = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
const mobile = matchMedia('(max-width: 740px)');
const menu = open => {
  toggle.hidden = !mobile.matches;
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = mobile.matches && !open;
};
menu(false);
mobile.addEventListener('change', () => menu(false));
toggle.addEventListener('click', () => menu(nav.hidden));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    menu(false);
    toggle.focus();
  }
});
document.querySelector('.bar').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) menu(false);
});
document.querySelector('#year').textContent = new Date().getFullYear();

const showcase = document.querySelector('.showcase');
if (showcase) {
  const slides = [...showcase.querySelectorAll('.slide')];
  const controls = showcase.querySelector('.controls');
  let index = 0;
  function step(direction) {
    slides[index].hidden = true;
    index = (index + direction + slides.length) % slides.length;
    slides[index].hidden = false;
    controls.querySelector('b').textContent = String(index + 1).padStart(2, '0');
  }
  controls.hidden = false;
  const [previous, next] = controls.querySelectorAll('button');
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  showcase.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const onSlide = event.target.closest('.slide');
    step(event.key === 'ArrowLeft' ? -1 : 1);
    if (onSlide) slides[index].focus({preventScroll:true});
  });
  let start;
  showcase.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && event.target.closest('.feature') ? event.touches[0] : null;
  }, {passive:true});
  showcase.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) {
      event.preventDefault();
      step(dx < 0 ? 1 : -1);
    }
    start = null;
  }, {passive:false});
}

const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const cards = [...document.querySelectorAll('.project')];
  const buttons = [...filters.querySelectorAll('button')];
  function filter(group) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === group)));
    cards.forEach(card => card.hidden = group !== 'All' && card.dataset.group !== group);
    const total = cards.filter(card => !card.hidden).length;
    document.querySelector('#result').textContent = total + ' projects shown';
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const group = button.dataset.filter;
    filter(group);
    if (location.protocol !== 'file:') history.replaceState({group}, '');
  }));
  if (buttons.some(button => button.dataset.filter === history.state?.group)) filter(history.state.group);
}

// Native dialogs keep keyboard focus in the photograph until dismissed.
const stills = document.querySelectorAll('.still');
if (stills.length && window.HTMLDialogElement) {
  const viewer = document.createElement('dialog');
  viewer.setAttribute('aria-labelledby', 'photo-caption');
  const close = document.createElement('button');
  close.textContent = 'Close ×';
  const caption = document.createElement('p');
  caption.id = 'photo-caption';
  viewer.append(close, caption);
  document.body.append(viewer);
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target === close) viewer.close();
  });
  viewer.addEventListener('close', () => viewer.querySelector('.pair, img')?.remove());
  stills.forEach(figure => {
    const media = figure.firstElementChild;
    const label = figure.querySelector('figcaption').textContent;
    const expand = document.createElement('button');
    expand.setAttribute('aria-label', 'Enlarge image. ' + label);
    expand.setAttribute('aria-haspopup', 'dialog');
    media.replaceWith(expand);
    expand.append(media);
    expand.addEventListener('click', () => {
      const enlarged = media.cloneNode(true);
      const images = enlarged.matches('img') ? [enlarged] : enlarged.querySelectorAll('img');
      images.forEach(image => {
        image.loading = 'eager';
        if (image.srcset) image.sizes = '100vw';
      });
      caption.textContent = label;
      caption.before(enlarged);
      viewer.showModal();
    });
  });
}
