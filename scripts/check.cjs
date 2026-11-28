// Dependency-free regression checks; the DOM stub checks logic, not layout.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const files = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true })
  .flatMap((entry) => entry.isDirectory() ? files(`${dir}/${entry.name}`) : [`${dir}/${entry.name}`]);
for (const file of files('assets/js')) new vm.Script(read(file), { filename: file });

class Host {
  constructor() { this.events = {}; this.children = new Map(); this.writes = 0; this.dataset = {}; this.classList = { toggle() {} }; }
  set innerHTML(value) { this.markup = value; this.writes++; }
  get innerHTML() { return this.markup || ''; }
  querySelector(selector) {
    if (!this.children.has(selector)) this.children.set(selector, new Host());
    return this.children.get(selector);
  }
  querySelectorAll() { return []; }
  closest(selector) { return this.querySelector(selector); }
  addEventListener(type, handler) { (this.events[type] ||= new Set()).add(handler); }
  removeEventListener(type, handler) { this.events[type]?.delete(handler); }
  setAttribute() {}
  contains(node) { return node?.owner === this; }
  dispatch(type, target, key) {
    for (const handler of [...(this.events[type] || [])]) {
      handler({ target, key, preventDefault() {}, stopPropagation() {} });
    }
  }
}
const main = new Host();
const context = vm.createContext({
  __M: {}, console, URLSearchParams,
  document: { getElementById: () => main },
  window: {},
});
const load = (file) => vm.runInContext(read(file), context, { filename: file });
const scripts = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map((match) => match[1]);
for (const file of scripts) {
  if (['assets/js/boot.js', 'assets/js/shell.js', 'assets/js/page.js', 'assets/js/pages/home.js'].includes(file)) continue;
  load(file);
}
context.__M.page = { startPage() {}, setTitle() {} };
load('assets/js/pages/home.js');

// Exercise the real home handlers repeatedly: each selection must render once.
const wx = main.querySelector('[data-wx-figure]');
const board = main.querySelector('[data-region-map]');
function nodeFor(owner, dataset) {
  return { owner, dataset, closest(selector) {
    return (selector.includes('data-wuxing') && dataset.wuxing) ||
      (selector.includes('data-region') && dataset.region) ? this : null;
  } };
}
for (let i = 0; i < 20; i++) {
  const beforeWx = wx.writes;
  wx.dispatch('click', nodeFor(wx, { wuxing: i % 2 ? 'mu' : 'huo' }));
  assert.equal(wx.writes, beforeWx + 1, 'one render per five-phase selection');
  const beforeBoard = board.writes;
  board.dispatch('click', nodeFor(board, { region: i % 2 ? 'shoulder-neck' : 'chest-back' }));
  assert.equal(board.writes, beforeBoard + 1, 'one render per body selection');
}
assert.equal(wx.events.click.size, 1);
assert.equal(board.events.click.size, 1);

// The SVG can be replaced during activation; focus follows the replacement.
const focusHost = new Host();
let focused = false;
let selected = '';
focusHost.querySelectorAll = () => [{ dataset: { wuxing: 'mu' }, focus() { focused = true; } }];
const teardown = context.__M['components/wuxing-diagram'].bindWuxingDiagram(focusHost, (id) => { selected = id; });
focusHost.dispatch('keydown', nodeFor(focusHost, { wuxing: 'mu' }), 'Enter');
assert.equal(selected, 'mu');
assert.equal(focused, true);
teardown();
assert.equal(focusHost.events.click.size, 0);

const { articles, sources, practiceVersions } = context.__M['data/index'];
const sampleExercise = context.__M['data/exercises'].exerciseById('ex-neck-nod');
const figures = context.__M['components/exercise-figure'];
assert.ok(figures.exerciseFigureMarkup({ exercise: sampleExercise }).includes('data-source="ai-generated"'));
assert.ok(figures.exerciseFigureMarkup({ exercise: sampleExercise, preferPhoto: false }).includes('<svg'));
assert.ok(context.__M['components/cards'].exerciseCardMarkup(sampleExercise).includes('AI 姿势参考'));
for (const id of ['ex-neck-nod', 'ex-doorway-chest', 'ex-hip-hinge', 'ex-shoulder-roll', 'ex-thoracic-rotation', 'ex-cat-cow']) {
  const exercise = context.__M['data/exercises'].exerciseById(id);
  assert.ok(exercise.referenceImage, `${id} has a pose reference`);
  for (const file of [exercise.referenceImage.src, exercise.referenceImage.small]) assert.ok(fs.existsSync(path.join(root, file)), file);
}
assert.equal(new Set(articles.map((item) => item.id)).size, articles.length);
assert.equal(new Set(sources.map((item) => item.id)).size, sources.length);
for (const article of articles) {
  assert.ok(article.sections.length);
  for (const id of article.sourceIds) assert.ok(sources.some((source) => source.id === id), `missing ${id}`);
}
for (const id of ['art-wuxing-reading', 'art-solar-terms-reading', 'art-daoyin-versions']) {
  assert.ok(articles.some((item) => item.id === id));
}
for (const item of practiceVersions.slice(0, 3)) assert.ok(item.teachingUrl.startsWith('https://www.chqa.org.cn/'));
const result = context.__M['services/search'].searchArticles(articles, '节气', { cultureTag: 'seasons' });
assert.equal(result.hasFilters, true);
assert.ok(result.items.some((item) => item.id === 'art-solar-terms-reading'));
const cards = context.__M['components/cards'];
assert.ok(cards.articleRowMarkup(articles.find((item) => item.id === 'art-solar-terms-reading')).includes('来源页已核对'));
assert.ok(cards.articleRowMarkup(articles.find((item) => item.id === 'art-wuxing-reading')).includes('来源待核验'));

// Storage access itself can throw in restricted/file browser environments.
Object.defineProperty(context.window, 'localStorage', { get() { throw new Error('blocked'); } });
const storage = context.__M['services/storage'];
assert.equal(storage.getStorage(), storage.__testing.memoryStorage);
storage.pendingExerciseService.set('ex-check');
assert.equal(storage.pendingExerciseService.get(), 'ex-check');

load('assets/js/pages/culture.js');
assert.ok(main.innerHTML.includes('art-wuxing-reading'));
assert.ok(main.innerHTML.includes('art-solar-terms-reading'));

// Bootstrap each changed page from its own script list, with no leaked modules.
for (const html of ['index.html', 'culture.html', 'culture-wuxing.html']) {
  const pageMain = new Host();
  const fresh = vm.createContext({ __M: {}, console, URLSearchParams, window: {}, document: {
    getElementById: () => pageMain,
    querySelector: (selector) => pageMain.querySelector(selector),
    querySelectorAll: () => [], activeElement: null,
  } });
  fresh.__M.page = { startPage() {}, setTitle() {}, query() { return null; } };
  for (const match of read(html).matchAll(/<script src="([^"]+)"/g)) {
    const file = match[1];
    if (['assets/js/boot.js', 'assets/js/shell.js', 'assets/js/page.js'].includes(file)) continue;
    vm.runInContext(read(file), fresh, { filename: file });
  }
  const pageImages = html === 'culture-wuxing.html' ? pageMain.querySelector('[data-stage-photo]').innerHTML : pageMain.innerHTML;
  assert.ok(pageImages.includes('<img'), `${html} renders local photographs`);
  if (html === 'culture-wuxing.html') {
    const host = pageMain.querySelector('[data-diagram]');
    host.dispatch('click', nodeFor(host, { wuxing: 'shui' }));
    const panel = pageMain.querySelector('[data-panel]');
    assert.equal(panel.dataset.element, 'shui');
    assert.ok(pageMain.querySelector('[data-stage-photo]').innerHTML.includes('wuxing-shui.webp'));
  }
}
console.log('PASS: JS syntax, repeated home interactions, keyboard focus, data references, culture search, restricted storage, culture hub rendering.');
console.log('PASS: three independent HTML bootstraps and selected-element photograph updates.');
console.log('DOM stub only: browser layout, touch and animation feel still require visual verification.');
