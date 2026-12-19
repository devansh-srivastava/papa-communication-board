const $ = id => document.getElementById(id);
const grid = $('grid');
const title = $('title');
const controls = $('controls');
const back = $('back');
const spacer = $('spacer');
const selectedList = $('selectedList');
const prev = $('prev');
const next = $('next');
const pageLabel = $('pageLabel');
const undo = $('undo');
const clear = $('clear');
const editFamily = $('editFamily');
const familyDialog = $('familyDialog');
const people = categories.find(group => group.id === 'people');
const defaultPeople = [...people.items];
function cardsPerPage() {
  const limits = { people: 12, tv: 12, body: 15, needs: 16, places: 8, conversation: 15 };
  return limits[category?.id] || 6;
}
const storageKey = 'papa-board-family-v1';
let category = null;
let page = 0;
let selected = [];
let startX = 0;
let startY = 0;
let swipeUntil = 0;
let personalPeople = loadPeople();

function loadPeople() {
  try {
    const cards = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return cards.map(card => card.en.toLowerCase() === 'rina' ? { ...card, en: 'Reena' } : card);
  } catch { return []; }
}

function personKey(name) {
  const normalized = name.toLowerCase().trim().replace(/[^a-z0-9]/g, '').replace(/^dr/, '').replace(/attendant$/, '');
  return normalized === 'rina' ? 'reena' : normalized;
}

function updatePeople() {
  const customByName = new Map(personalPeople.map(person => [personKey(person.en), person]));
  const defaultNames = new Set(defaultPeople.map(person => personKey(person.en)));
  people.items = [...defaultPeople.map(person => {
    const custom = customByName.get(personKey(person.en));
    return custom ? { ...person, image: custom.image, textOnly: !custom.image } : person;
  }), ...personalPeople.filter(person => !defaultNames.has(personKey(person.en)))];
}

function icon(name) {
  const element = document.createElement('i');
  element.className = 'ph-bold ph-' + name;
  element.setAttribute('aria-hidden', 'true');
  return element;
}

function imageFor(card, compact = false) {
  if (card.image) {
    const image = document.createElement('img');
    image.src = card.image;
    image.alt = '';
    if (card.logoFit) image.style.objectFit = card.logoFit;
    if (card.logoZoom) image.style.transform = `scale(${card.logoZoom})`;
    if (compact) image.className = 'chip-image';
    image.addEventListener('error', () => image.replaceWith(icon(card.icon)), { once: true });
    return image;
  }
  return icon(card.icon);
}

function sheetPosition(element, card) {
  element.classList.add('sheet');
  if (card.sheetImage) element.style.backgroundImage = `url('${card.sheetImage}')`;
  const size = card.sheetGrid || 4;
  element.style.backgroundSize = `${size * 100}% ${size * 100}%`;
  element.style.backgroundPosition = `${card.sheet[0] * 100 / (size - 1)}% ${card.sheet[1] * 100 / (size - 1)}%`;
}

function makeVisual(card) {
  const visual = document.createElement('div');
  visual.className = 'ill';
  if (card.image || card.sheet) visual.classList.add('image-tile');
  if (card.sheet) sheetPosition(visual, card);
  else visual.append(imageFor(card));
  return visual;
}

function select(card) {
  const index = selected.findIndex(item => item.id === card.id);
  if (index >= 0) selected.splice(index, 1);
  else selected.push(card);
  render();
}

function makeCard(card) {
  const button = document.createElement('button');
  button.className = 'card';
  button.type = 'button';
  const textOnly = !category || card.textOnly || category.textOnly || (category.id === 'people' && !card.image);
  button.classList.toggle('text-card', Boolean(textOnly));
  button.classList.toggle('home-card', !category);
  if (category) {
    const isSelected = selected.some(item => item.id === card.id);
    button.classList.toggle('selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  } else {
    button.style.setProperty('--tint', card.tint);
    button.style.setProperty('--ink', card.ink);
  }
  const hindi = document.createElement('span');
  hindi.className = 'hi';
  hindi.lang = 'hi';
  hindi.textContent = card.roleHi ? `${card.hi} · ${card.roleHi}` : card.hi;
  const english = document.createElement('span');
  english.className = 'en';
  english.textContent = card.role ? `${card.en} · ${card.role}` : card.en;
  const check = document.createElement('span');
  check.className = 'check';
  check.append(icon('check'));
  const label = document.createElement('div');
  label.className = 'card-label';
  label.append(hindi, english);
  if (!textOnly) button.append(makeVisual(card));
  button.append(label, check);
  button.addEventListener('click', () => {
    if (Date.now() < swipeUntil) return;
    if (category) select(card);
    else {
      category = card;
      page = 0;
      render();
    }
  });
  return button;
}

function render() {
  updatePeople();
  grid.replaceChildren();
  grid.classList.toggle('home', !category);
  grid.classList.toggle('text-grid', Boolean(category?.textOnly));
  grid.classList.toggle('places-grid', category?.id === 'places');
  grid.dataset.category = category?.id || 'home';
  back.hidden = !category;
  spacer.hidden = Boolean(category);
  controls.hidden = !category || category.items.length <= cardsPerPage();
  editFamily.classList.toggle('visible', !category);
  title.textContent = category ? category.hi : 'क्या कहना है?';
  const sub = document.createElement('small');
  sub.textContent = category ? category.en : 'What would you like to say?';
  title.append(sub);
  const pageSize = cardsPerPage();
  const cards = category ? category.items.slice(page * pageSize, (page + 1) * pageSize) : categories;
  cards.forEach(card => grid.append(makeCard(card)));
  if (category) {
    const pages = Math.ceil(category.items.length / pageSize);
    prev.disabled = page === 0;
    next.disabled = page === pages - 1;
    pageLabel.textContent = `${page + 1} / ${pages}`;
    const hint = document.createElement('small');
    hint.textContent = 'आगे या पीछे करें · Swipe';
    pageLabel.append(hint);
  }
  renderSelected();
}

function renderSelected() {
  selectedList.closest('.message').classList.toggle('is-empty', selected.length === 0);
  selectedList.replaceChildren();
  if (!selected.length) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'कोई कार्ड चुनें · Choose a card';
    selectedList.append(empty);
  } else {
    selected.forEach(card => {
      const chip = document.createElement('button');
      chip.className = 'chip';
      chip.setAttribute('aria-label', `Remove ${card.en}`);
      const labels = document.createElement('span');
      labels.textContent = card.hi;
      const english = document.createElement('small');
      english.textContent = card.role ? `${card.en} · ${card.role}` : card.en;
      labels.append(english);
      if (card.textOnly) {
        // Text is the complete communication cue for this card.
      } else if (card.sheet) {
        const thumbnail = document.createElement('span');
        sheetPosition(thumbnail, card);
        chip.append(thumbnail);
      } else chip.append(imageFor(card, true));
      chip.append(labels);
      chip.onclick = () => select(card);
      selectedList.append(chip);
    });
    selectedList.scrollLeft = selectedList.scrollWidth;
  }
  undo.disabled = clear.disabled = !selected.length;
  document.querySelectorAll('[data-quick]').forEach(button => {
    button.setAttribute('aria-pressed', String(selected.some(card => card.id === `quick-${button.dataset.quick}`)));
  });
}

function changePage(delta) {
  if (!category) return;
  const last = Math.ceil(category.items.length / cardsPerPage()) - 1;
  const target = Math.max(0, Math.min(last, page + delta));
  if (target !== page) {
    page = target;
    render();
  }
}

back.onclick = () => { category = null; page = 0; render(); };
prev.onclick = () => changePage(-1);
next.onclick = () => changePage(1);
undo.onclick = () => { selected.pop(); render(); };
clear.onclick = () => { selected = []; render(); };
const quick = {
  yes: { id: 'quick-yes', hi: 'हाँ', en: 'Yes', icon: 'check' },
  no: { id: 'quick-no', hi: 'नहीं', en: 'No', icon: 'x' }
};
document.querySelectorAll('[data-quick]').forEach(button => {
  button.onclick = () => select(quick[button.dataset.quick]);
});

grid.addEventListener('touchstart', event => {
  startX = event.changedTouches[0].clientX;
  startY = event.changedTouches[0].clientY;
}, { passive: true });
grid.addEventListener('touchend', event => {
  const dx = event.changedTouches[0].clientX - startX;
  const dy = event.changedTouches[0].clientY - startY;
  if (category && Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.25) {
    swipeUntil = Date.now() + 400;
    changePage(dx < 0 ? 1 : -1);
  }
});
document.addEventListener('keydown', event => {
  if (familyDialog.open) return;
  if (event.key === 'ArrowLeft') changePage(-1);
  if (event.key === 'ArrowRight') changePage(1);
  if (event.key === 'Escape' && category) back.click();
});

function displayFamilyCards() {
  const container = $('familyCards');
  container.replaceChildren();
  personalPeople.forEach(person => {
    const profile = document.createElement('div');
    profile.className = 'family-profile';
    if (person.image) profile.append(imageFor(person));
    else profile.append(icon('user'));
    const name = document.createElement('span');
    name.textContent = `${person.hi} · ${person.en}`;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.onclick = () => {
      const remaining = personalPeople.filter(card => card.id !== person.id);
      try {
        localStorage.setItem(storageKey, JSON.stringify(remaining));
        personalPeople = remaining;
        selected = selected.filter(card => card.id !== person.id);
        displayFamilyCards();
        render();
      } catch { $('familyStatus').textContent = 'Unable to update device storage.'; }
    };
    profile.append(name, remove);
    container.append(profile);
  });
}

editFamily.onclick = () => { displayFamilyCards(); familyDialog.showModal(); };
$('closeFamily').onclick = () => familyDialog.close();

async function resizedPhoto(file) {
  if (!file) return undefined;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 480 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.82);
}

$('personForm').addEventListener('submit', async event => {
  event.preventDefault();
  const status = $('familyStatus');
  const hindi = $('personHindi').value.trim();
  const english = $('personEnglish').value.trim();
  if (!hindi || !english) return;
  status.textContent = 'Saving…';
  try {
    const image = await resizedPhoto($('personPhoto').files[0]);
    const previous = personalPeople.find(person => personKey(person.en) === personKey(english));
    const card = { id: previous?.id || `person-${Date.now()}-${Math.random().toString(36).slice(2,8)}`, hi: hindi, en: english, icon: 'user', image: image || previous?.image };
    const updated = [...personalPeople.filter(person => personKey(person.en) !== personKey(english)), card];
    localStorage.setItem(storageKey, JSON.stringify(updated));
    personalPeople = updated;
    status.textContent = 'कार्ड जोड़ा गया · Card added';
    event.target.reset();
    displayFamilyCards();
    render();
  } catch { status.textContent = 'Unable to save. Try a different photo or remove an unused card.'; }
});

render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js?v=4').catch(() => {});
}
