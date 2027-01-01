document.querySelector('#year').textContent = new Date().getFullYear();
const historyPanel = document.querySelector('#experience');
function revealExperience() {
  if (historyPanel && location.hash === '#experience') historyPanel.open = true;
}
revealExperience();
window.addEventListener('hashchange', revealExperience);

const filters = document.querySelector('.filters');
if (filters) {
  const cards = [...document.querySelectorAll('.project')];
  const buttons = [...filters.querySelectorAll('button')];
  const saved = history.state?.group;
  function filterProjects(group) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === group)));
    cards.forEach(card => { card.hidden = group !== 'All' && card.dataset.group !== group; });
    const count = cards.filter(card => !card.hidden).length;
    document.querySelector('#result').textContent = count + (count === 1 ? ' project' : ' projects') + ' shown';
    if (location.protocol !== 'file:') history.replaceState({...history.state, group}, '');
  }
  buttons.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
  filterProjects(buttons.some(button => button.dataset.filter === saved) ? saved : 'All');
  filters.hidden = false;
}

const stills = [...document.querySelectorAll('.still')];
if (stills.length && window.HTMLDialogElement?.prototype.showModal) {
  const viewer = document.createElement('dialog');
  viewer.setAttribute('aria-label','Photographs');
  viewer.innerHTML = '<div class="viewer-bar"><span class="viewer-count"></span><div><button aria-label="Previous photograph">←</button><button aria-label="Next photograph">→</button><button>Close</button></div></div><div class="viewer-stage"></div><p></p><span class="sr" role="status" aria-atomic="true"></span>';
  document.body.append(viewer);
  const [back,next,close] = viewer.querySelectorAll('button');
  const stage = viewer.querySelector('.viewer-stage');
  const count = viewer.querySelector('.viewer-count');
  const caption = viewer.querySelector('p');
  const announcement = viewer.querySelector('[role="status"]');
  viewer.setAttribute('aria-describedby','photo-description');
  announcement.id = 'photo-description';
  let active = 0;
  let start;
  const media = stills.map(figure => figure.firstElementChild);
  const labels = stills.map(figure => figure.querySelector('figcaption').textContent);
  const descriptions = stills.map((figure,i) => {
    const alts = [...figure.querySelectorAll('img')].map(img => img.alt.trim()).filter(Boolean);
    return [...new Set([...alts,labels[i]])].map(text => /[.!?]$/.test(text) ? text : text + '.').join(' ');
  });
  function show(index) {
    active = (index + stills.length) % stills.length;
    const copy = media[active].cloneNode(true);
    const images = copy.matches('img') ? [copy] : copy.querySelectorAll('img');
    for (const image of images) {
      image.loading = 'eager';
      if (image.srcset) image.sizes = images.length > 1 ? '50vw' : '100vw';
    }
    stage.replaceChildren(copy);
    caption.textContent = labels[active];
    count.textContent = (active + 1) + ' / ' + stills.length;
    announcement.textContent = 'Image ' + (active + 1) + ' of ' + stills.length + '. ' + descriptions[active];
  }
  stills.forEach((figure,i) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label','Enlarge image. ' + descriptions[i]);
    button.setAttribute('aria-haspopup','dialog');
    media[i].replaceWith(button);
    button.append(media[i]);
    button.addEventListener('click', () => {
      show(i);
      viewer.showModal();
      close.focus({preventScroll:true});
    });
  });
  back.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  close.addEventListener('click', () => viewer.close());
  stage.addEventListener('click', () => {
    if (!(window.visualViewport?.scale > 1)) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowRight') show(active + 1);
    if (event.key === 'ArrowLeft') show(active - 1);
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      show(event.key === 'Home' ? 0 : stills.length - 1);
    }
  });
  viewer.addEventListener('close', () => { stage.replaceChildren(); start = null; });
  stage.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  stage.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(48, 1.5 * Math.abs(dy)) && !(window.visualViewport?.scale > 1)) {
      show(active + (dx < 0 ? 1 : -1));
    }
  }, {passive:true});
  stage.addEventListener('touchcancel', () => { start = null; });
}
