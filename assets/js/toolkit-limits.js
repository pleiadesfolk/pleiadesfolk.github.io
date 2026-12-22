/* toolkit-limits.js
 * Character limits for the crisis plan, safety plan and relapse prevention forms.
 * Each field's limit is its maxlength attribute; change it there.
 * An answer also stops when its page of the zine is full. toolkit-draw.js measures
 * that, using zineData() from the form's own page.
 * Load this after the form and toolkit-draw.js.
 */

// Hard limit: cut a field back to its maxlength. Browsers only apply maxlength to
// typing and pasting, so this also covers autofill, dictation, extensions, etc.
function enforceLimit(el) {
  const max = el.maxLength;
  if (max < 0 || el.value.length <= max) return;
  const caret = el.selectionStart;
  // Don't leave half an emoji at the end
  el.value = el.value.slice(0, max).replace(/[\uD800-\uDBFF]$/, '');
  if (document.activeElement === el) {
    const pos = Math.min(caret, el.value.length);
    el.setSelectionRange(pos, pos);
  }
}

// Stop an edit that would run off the page: keep as much of the newly added text as
// fits, and leave the rest of the answer alone. Returns true if anything was left out.
function enforceFit(el, before) {
  const cutOff = linesCutOff(zineData());
  if (cutOff === 0) return false;

  const after = el.value;
  const caret = el.selectionStart;
  el.value = before;
  const allowed = linesCutOff(zineData());
  el.value = after;
  if (cutOff <= allowed) {
    if (document.activeElement === el) el.setSelectionRange(caret, caret);
    return false;
  }

  // What was added sits between the parts that didn't change
  const shortest = Math.min(before.length, after.length);
  let start = 0;
  while (start < shortest && before[start] === after[start]) start++;
  let end = 0;
  while (end < shortest - start && before[before.length - 1 - end] === after[after.length - 1 - end]) end++;
  const added = after.slice(start, after.length - end);
  const rest = after.slice(after.length - end);
  if (!added) return false; // always allow deleting

  let keep = added.length;
  do {
    keep--;
    el.value = after.slice(0, start) + added.slice(0, keep).replace(/[\uD800-\uDBFF]$/, '') + rest;
  } while (keep > 0 && linesCutOff(zineData()) > allowed);
  // Nothing added fits, not even in place of what it replaced
  if (keep === 0 && linesCutOff(zineData()) > allowed) el.value = before;

  if (document.activeElement === el) {
    const pos = Math.max(0, el.value.length - rest.length);
    el.setSelectionRange(pos, pos);
  }
  return true;
}

// Show a message when a field or its page is full
document.querySelectorAll('[maxlength]').forEach(el => {
  const container = el.closest('.tk-inputs') || el.parentElement;
  let warn = container.querySelector(':scope > .char-warning');
  if (!warn) {
    warn = document.createElement('div');
    warn.className = 'char-warning';
    warn.style.display = 'none';
    container.appendChild(warn);
  }
  let before = el.value;
  const check = e => {
    // Wait until a character being composed (e.g. Chinese or Japanese input) is finished
    if (e.isComposing) return;
    const full = el.value.length >= el.maxLength;
    enforceLimit(el);
    const pageFull = el.value !== before && enforceFit(el, before);
    const changed = el.value !== before || pageFull;
    before = el.value;
    if (!changed && e.type !== 'input') return; // leaving the field: keep the message up
    if (pageFull) {
      warn.textContent = "This page of the zine is full, so that won't fit. Sorry! Shortening something in this section will make room.";
      warn.style.display = 'flex';
      return;
    }
    const atLimit = full ? el : Array.from(container.querySelectorAll('[maxlength]'))
      .find(f => f.value.length >= f.maxLength);
    if (atLimit) {
      warn.textContent = `You've reached the ${atLimit.maxLength}-character limit, so nothing more can be added here. Sorry! There's only so much room on the page.`;
      warn.style.display = 'flex';
    } else {
      warn.style.display = 'none';
    }
  };
  ['input', 'change', 'compositionend'].forEach(type => el.addEventListener(type, check));
});
