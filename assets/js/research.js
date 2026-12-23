const toggle = document.querySelector('#theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  toggle.setAttribute('aria-pressed', String(dark));
  toggle.firstElementChild.className = dark ? 'fas fa-sun' : 'fas fa-moon';
}
function syncTheme() {
  let theme;
  try { theme = localStorage.getItem('theme'); } catch {}
  setTheme(theme === 'dark' || (theme !== 'light' && systemTheme.matches));
}
syncTheme();
systemTheme.addEventListener('change', syncTheme);
toggle.hidden = false;
toggle.onclick = () => {
  setTheme(document.documentElement.dataset.theme !== 'dark');
  try { localStorage.setItem('theme', document.documentElement.dataset.theme); } catch {}
};

// The original image link still works without JavaScript.
const figures = document.querySelectorAll('.paper-figure, .log-photo');
if (figures.length && window.HTMLDialogElement) {
  const viewer = document.createElement('dialog');
  viewer.innerHTML = '<form method="dialog"><button autofocus>Close &times;</button></form><img>';
  document.body.append(viewer);
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  for (const figure of figures) {
    figure.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = figure.querySelector('img');
      viewer.setAttribute('aria-label', image.alt);
      viewer.querySelector('img').src = image.src;
      viewer.querySelector('img').alt = image.alt;
      viewer.showModal();
    };
  }
}

// Keep a single copy of each figure and topic list across screen sizes.
const smallScreen = matchMedia('(max-width: 720px)');
function arrangePaperExtras() {
  for (const paper of document.querySelectorAll('.pub-item')) {
    const info = paper.querySelector('.paper-info');
    if (smallScreen.matches) {
      for (const node of paper.querySelectorAll(':scope > .paper-info > .pub-tags, :scope > .paper-figure')) {
        const details = document.createElement('details');
        details.className = 'paper-extra';
        const summary = document.createElement('summary');
        summary.textContent = node.matches('.pub-tags') ? 'Topics' : 'Figure';
        details.append(summary, node);
        info.append(details);
      }
    } else {
      for (const details of info.querySelectorAll('.paper-extra')) {
        const node = details.lastElementChild;
        if (node.matches('.pub-tags')) info.querySelector('.paper-links').before(node);
        else paper.append(node);
        details.remove();
      }
    }
  }
}
arrangePaperExtras();
smallScreen.addEventListener('change', arrangePaperExtras);

// Preserve existing #year-2026 links and allow #year-2026&type-magazine.
const filters = [...document.querySelectorAll('.paper-index [data-filter]')];
if (filters.length) {
  const groups = document.querySelectorAll('.year[data-year]');
  const selects = [...document.querySelectorAll('.paper-index')].map(nav => {
    const links = [...nav.querySelectorAll('[data-filter]')];
    const label = nav.querySelector('span').textContent;
    const select = document.createElement('select');
    select.setAttribute('aria-label', label);
    for (const link of links) {
      const value = link.dataset.value || '';
      select.add(new Option(value ? link.textContent : 'All ' + label.toLowerCase() + 's', value));
    }
    select.onchange = () => { location.hash = links[select.selectedIndex].hash; };
    nav.append(select);
    return { select, key: links[0].dataset.filter };
  });
  function filterPublications() {
    const parts = location.hash.slice(1).split('&');
    const selected = { year: '', type: '' };
    for (const { dataset: { filter, value } } of filters) {
      if (value && parts.includes(filter + '-' + value)) selected[filter] = value;
    }
    for (const link of filters) {
      const { filter, value = '' } = link.dataset;
      if (selected[filter] === value) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      const next = { ...selected, [filter]: value };
      const hash = [next.year && 'year-' + next.year, next.type && 'type-' + next.type];
      link.hash = hash.filter(Boolean).join('&') || 'all';
    }
    for (const { select, key } of selects) select.value = selected[key];
    let hasResults = false;
    for (const group of groups) {
      for (const paper of group.querySelectorAll('.pub-item')) {
        paper.hidden = !!selected.type && selected.type !== paper.dataset.type;
      }
      group.hidden = (!!selected.year && selected.year !== group.dataset.year)
        || !group.querySelector('.pub-item:not([hidden])');
      if (!group.hidden) hasResults = true;
    }
    document.getElementById('no-papers').hidden = hasResults;
  }
  filterPublications();
  window.addEventListener('hashchange', filterPublications);
}
