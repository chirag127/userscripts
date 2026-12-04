import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('../scripts/x-not-interested/x-not-interested.user.js', import.meta.url), 'utf8');
const post = '<article data-testid="tweet"><div><button data-testid="caret" aria-expanded="false">More</button></div></article>';
const tick = () => new Promise(resolve => setTimeout(resolve, 20));
function boot(t, html = post + post) {
  const dom = new JSDOM(html, { url:'https://x.com/home', runScripts:'outside-only', pretendToBeVisual:true });
  const w = dom.window;
  w.Element.prototype.getClientRects = function () { return this.hidden ? [] : [{}]; };
  t.after(() => w.close());
  w.eval(source);
  return w;
}
function menu(w, caret, text = 'Not interested in this post') {
  caret.setAttribute('aria-expanded', 'true');
  const node = w.document.createElement('div');
  node.setAttribute('role', 'menu');
  node.innerHTML = '<button role="menuitem">Block</button><button role="menuitem"></button>';
  node.lastChild.textContent = text;
  w.document.body.append(node);
  return node;
}

test('adds accessible buttons to existing and new posts without duplicates', async t => {
  const w = boot(t);
  assert.equal(w.document.querySelectorAll('.xni-button').length, 2);
  assert.equal(w.document.querySelector('.xni-button').getAttribute('aria-label'), 'Not interested in this post');
  w.document.body.insertAdjacentHTML('beforeend', post);
  await tick();
  w.eval(source);
  assert.equal(w.document.querySelectorAll('.xni-button').length, 3);
});

test('clicks only the selected post exact native menu action', async t => {
  const w = boot(t);
  const carets = w.document.querySelectorAll('[data-testid="caret"]');
  let selected = 0;
  let wrong = 0;
  carets[0].onclick = () => wrong++;
  carets[1].onclick = () => {
    const node = menu(w, carets[1]);
    node.firstChild.onclick = () => wrong++;
    node.lastChild.onclick = () => {
      selected++;
      carets[1].closest('article').insertAdjacentHTML('beforeend', '<button>This post isn’t relevant</button>');
    };
  };
  assert.equal(selected, 0);
  w.document.querySelectorAll('.xni-button')[1].click();
  await tick();
  assert.equal(selected, 1);
  assert.equal(wrong, 0);
  assert.equal(w.document.querySelector('[aria-busy]'), null);
});

test('selects the delayed relevance reason only in the initiating post cell, once', async t => {
  const w = boot(t, `<div data-testid="cellInnerDiv">${post}</div><div data-testid="cellInnerDiv"><button>This post isn’t relevant</button></div>`);
  const cell = w.document.querySelector('[data-testid="cellInnerDiv"]');
  const caret = cell.querySelector('[data-testid="caret"]');
  let wrong = 0;
  let correct = 0;
  w.document.querySelectorAll('[data-testid="cellInnerDiv"]')[1].firstChild.onclick = () => wrong++;
  caret.onclick = () => {
    const node = menu(w, caret);
    node.lastChild.onclick = () => { node.remove(); cell.replaceChildren(); };
  };
  cell.querySelector('.xni-button').click();
  await tick();
  cell.innerHTML = '<button>Show fewer posts from example</button><div role="button"><span>This post isn’t relevant</span></div>';
  cell.firstChild.onclick = () => wrong++;
  cell.lastChild.onclick = () => correct++;
  await tick();
  cell.append(w.document.createElement('span'));
  await tick();
  assert.equal(correct, 1);
  assert.equal(wrong, 0);
});

test('ignores old, hidden, disabled, similar and ambiguous follow-up choices', async t => {
  const w = boot(t, `<div data-testid="cellInnerDiv">${post}<button>This post isn't relevant</button></div>`);
  const cell = w.document.querySelector('[data-testid="cellInnerDiv"]');
  const caret = cell.querySelector('[data-testid="caret"]');
  let clicks = 0;
  cell.lastChild.onclick = () => clicks++;
  caret.onclick = () => {
    const node = menu(w, caret);
    node.lastChild.onclick = () => node.remove();
  };
  cell.querySelector('.xni-button').click();
  cell.insertAdjacentHTML('beforeend', '<button hidden>This post isn’t relevant</button><button disabled>This post isn’t relevant</button><button aria-disabled="true">This post isn’t relevant</button><button>This post isn’t relevant to someone else</button>');
  for (const node of cell.querySelectorAll('button:not(.xni-button):not([data-testid])')) node.onclick = () => clicks++;
  await tick();
  assert.equal(clicks, 0);
  cell.insertAdjacentHTML('beforeend', '<button class="new">This post isn’t relevant</button><button class="new">This post isn’t relevant</button>');
  for (const node of cell.querySelectorAll('.new')) node.onclick = () => clicks++;
  await tick();
  assert.equal(clicks, 0);
  cell.querySelector('.new').remove();
  cell.querySelector('.new').textContent = "This post isn't relevant";
  await tick();
  assert.equal(clicks, 1);
});

test('cancels the follow-up on input, navigation, removed cells or recycled posts', async t => {
  for (const mode of ['pointer', 'keyboard', 'navigation', 'removed', 'recycled']) {
    const w = boot(t, `<div data-testid="cellInnerDiv">${post}</div>`);
    const cell = w.document.querySelector('[data-testid="cellInnerDiv"]');
    const caret = cell.querySelector('[data-testid="caret"]');
    let clicks = 0;
    caret.onclick = () => {
      const node = menu(w, caret);
      node.lastChild.onclick = () => node.remove();
    };
    cell.querySelector('.xni-button').click();
    if (mode === 'pointer') w.document.dispatchEvent(new w.Event('pointerdown', { bubbles:true }));
    if (mode === 'keyboard') w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key:'Escape', bubbles:true }));
    if (mode === 'navigation') w.history.pushState({}, '', '/explore');
    if (mode === 'removed') cell.remove();
    if (mode === 'recycled') cell.innerHTML = post;
    cell.insertAdjacentHTML('beforeend', '<button>This post isn’t relevant</button>');
    cell.lastChild.onclick = () => clicks++;
    await tick();
    assert.equal(clicks, 0, mode);
  }
});

test('releases the shortcut after a missing follow-up and ignores late reasons', async t => {
  const w = boot(t);
  const caret = w.document.querySelector('[data-testid="caret"]');
  let clicks = 0;
  caret.onclick = () => {
    const node = menu(w, caret);
    node.lastChild.onclick = () => node.remove();
  };
  w.document.querySelector('.xni-button').click();
  await new Promise(resolve => setTimeout(resolve, 3100));
  assert.equal(w.document.querySelector('[aria-busy]'), null);
  assert.match(w.document.querySelector('[role="status"]').textContent, /No matching relevance option/);
  caret.closest('article').insertAdjacentHTML('beforeend', '<button>This post isn’t relevant</button>');
  caret.closest('article').lastChild.onclick = () => clicks++;
  await tick();
  assert.equal(clicks, 0);
});

test('refuses an already open menu', t => {
  const w = boot(t);
  const caret = w.document.querySelector('[data-testid="caret"]');
  const node = menu(w, caret);
  let clicks = 0;
  node.lastChild.onclick = () => clicks++;
  w.document.querySelector('.xni-button').click();
  assert.equal(clicks, 0);
  assert.match(w.document.querySelector('[role="status"]').textContent, /Close the open menu/);
});

test('cancels pending action on user input and never clicks a later menu', async t => {
  const w = boot(t);
  const caret = w.document.querySelector('[data-testid="caret"]');
  w.document.querySelector('.xni-button').click();
  w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key:'Escape', bubbles:true }));
  let clicks = 0;
  menu(w, caret).lastChild.onclick = () => clicks++;
  await tick();
  assert.equal(clicks, 0);
});

test('does not choose a similar label and reports unavailable action', async t => {
  const w = boot(t);
  const caret = w.document.querySelector('[data-testid="caret"]');
  let clicks = 0;
  caret.onclick = () => { menu(w, caret, 'Not interested in this author').lastChild.onclick = () => clicks++; };
  w.document.querySelector('.xni-button').click();
  await new Promise(resolve => setTimeout(resolve, 2100));
  assert.equal(clicks, 0);
  assert.match(w.document.querySelector('[role="status"]').textContent, /unavailable/);
});

test('ignores detached posts and hidden menu items', async t => {
  const w = boot(t);
  const caret = w.document.querySelector('[data-testid="caret"]');
  let clicks = 0;
  w.document.querySelector('.xni-button').click();
  const node = menu(w, caret);
  node.lastChild.hidden = true;
  node.lastChild.onclick = () => clicks++;
  await tick();
  caret.closest('article').remove();
  node.lastChild.hidden = false;
  await tick();
  assert.equal(clicks, 0);
});
