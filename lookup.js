(function () {
  "use strict";

  document.body.insertAdjacentHTML("beforeend", `
  <div class="word-pop" id="wordPop" role="status" aria-live="polite" aria-atomic="true" hidden>
    <div class="word-pop-top">
      <span class="word-pop-kicker" id="wordPopKicker">Перевод слова</span>
      <button class="word-pop-close" id="wordPopClose" type="button" aria-label="Закрыть перевод">×</button>
    </div>
    <div class="word-pop-word" id="wordPopWord"></div>
    <div class="word-pop-trans" id="wordPopTrans"></div>
    <div class="word-pop-sub" id="wordPopSub" hidden></div>
  </div>
  `);
  var wordPop = document.getElementById("wordPop");
  var wordPopKicker = document.getElementById("wordPopKicker");
  var wordPopWord = document.getElementById("wordPopWord");
  var wordPopTrans = document.getElementById("wordPopTrans");
  var wordPopSub = document.getElementById("wordPopSub");
  var wordPopClose = document.getElementById("wordPopClose");

  var glossary = window.KM3_GLOSSARY && window.KM3_GLOSSARY.words ? window.KM3_GLOSSARY : { words: {}, phrases: {} };
  var glossaryWords = glossary.words || {};
  var glossaryPhrases = glossary.phrases || {};
  var wordPopWrap = null;
  var wordPopOpenedAt = 0;

  /* ---------- Перевод по нажатию на слово ---------- */

  function normalizeWord(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/’/g, "'")
      .replace(/^[^a-z]+/, "")
      .replace(/[^a-z'’-]+$/, "");
  }

  function lookupTranslation(word) {
    var key = normalizeWord(word);
    if (!key) return "";

    if (Object.hasOwn(glossaryWords, key)) return glossaryWords[key];

    var candidates = [];
    var add = function (value) {
      if (value && candidates.indexOf(value) === -1) candidates.push(value);
    };
    var base = key.replace(/'s$/, "");
    add(base);
    if (base.indexOf("-") !== -1) {
      add(base.replace(/-/g, ""));
      add(base.split("-")[0]);
      add(base.split("-").slice(-1)[0]);
    }
    if (base.slice(-3) === "ies" && base.length > 4) add(base.slice(0, -3) + "y");
    if (base.slice(-3) === "ves" && base.length > 4) {
      add(base.slice(0, -3) + "f");
      add(base.slice(0, -3) + "fe");
    }
    if (/(ses|xes|zes|ches|shes)$/.test(base)) add(base.slice(0, -2));
    if (base.slice(-3) === "oes" && base.length > 3) add(base.slice(0, -2));
    if (base.slice(-1) === "s" && base.slice(-2) !== "ss" && base.length > 2) add(base.slice(0, -1));
    if (base.slice(-3) === "ied" && base.length > 4) add(base.slice(0, -3) + "y");
    if (base.slice(-2) === "ed" && base.length > 3) {
      var stem = base.slice(0, -2);
      add(stem);
      add(stem + "e");
      if (stem.length > 2 && stem.slice(-1) === stem.slice(-2, -1)) add(stem.slice(0, -1));
    }
    if (base.slice(-3) === "ing" && base.length > 4) {
      var ingStem = base.slice(0, -3);
      add(ingStem);
      add(ingStem + "e");
      if (ingStem.length > 2 && ingStem.slice(-1) === ingStem.slice(-2, -1)) add(ingStem.slice(0, -1));
    }
    if (base.slice(-2) === "ly" && base.length > 3) add(base.slice(0, -2));
    if (base.slice(-2) === "er" && base.length > 3) {
      add(base.slice(0, -2));
      add(base.slice(0, -1));
    }
    if (base.slice(-3) === "est" && base.length > 4) {
      add(base.slice(0, -3));
      add(base.slice(0, -2));
    }

    for (var i = 0; i < candidates.length; i += 1) {
      if (Object.hasOwn(glossaryWords, candidates[i])) return glossaryWords[candidates[i]];
    }
    return "";
  }

  function caretAt(x, y) {
    try {
      if (document.caretRangeFromPoint) {
        var range = document.caretRangeFromPoint(x, y);
        if (range && range.startContainer) {
          return { node: range.startContainer, offset: range.startOffset };
        }
      }
      if (document.caretPositionFromPoint) {
        var position = document.caretPositionFromPoint(x, y);
        if (position && position.offsetNode) {
          return { node: position.offsetNode, offset: position.offset };
        }
      }
    } catch (e) {
      /* точка вне текста */
    }
    return null;
  }

  function contentRootFor(node) {
    var el = node && node.nodeType === 1 ? node : node && node.parentElement;
    if (!el || !el.closest) return null;
    return el.closest(".q-text, .answer");
  }

  function blockFor(node, contentRoot) {
    var el = node && node.nodeType === 1 ? node : node && node.parentElement;
    if (!el || !el.closest) return null;
    var block = el.closest(".q-text, .answer p, .answer li, .answer");
    if (!block) return null;
    if (block !== contentRoot && !contentRoot.contains(block)) return null;
    return block;
  }

  function offsetIn(block, node, offset) {
    if (node !== block && !block.contains(node)) return -1;
    try {
      var range = document.createRange();
      range.selectNodeContents(block);
      range.setEnd(node, offset);
      return range.toString().length;
    } catch (e) {
      return -1;
    }
  }

  function tokenAt(text, offset) {
    var re = /[A-Za-z][A-Za-z'’-]*/g;
    var match;
    while ((match = re.exec(text))) {
      var start = match.index;
      var end = start + match[0].length;
      if (offset >= start && offset <= end) {
        return { start: start, end: end, word: match[0] };
      }
      if (start > offset) break;
    }
    return null;
  }

  function rangeFor(block, start, end) {
    var walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null, false);
    var pos = 0;
    var startNode = null;
    var startOffset = 0;
    var endNode = null;
    var endOffset = 0;
    var node;

    while ((node = walker.nextNode())) {
      var length = node.nodeValue.length;
      if (!startNode && start <= pos + length) {
        startNode = node;
        startOffset = start - pos;
      }
      if (startNode && end <= pos + length) {
        endNode = node;
        endOffset = end - pos;
        break;
      }
      pos += length;
    }

    if (!startNode || !endNode) return null;
    try {
      var range = document.createRange();
      range.setStart(startNode, startOffset);
      range.setEnd(endNode, endOffset);
      return range;
    } catch (e) {
      return null;
    }
  }

  function findPhrase(block, token) {
    var text = block.textContent;
    var re = /[A-Za-z][A-Za-z'’-]*/g;
    var match;
    var list = [];
    while ((match = re.exec(text))) {
      list.push({ word: match[0], start: match.index, end: match.index + match[0].length });
    }

    var index = -1;
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].start === token.start && list[i].end === token.end) {
        index = i;
        break;
      }
    }
    if (index === -1) return null;

    for (var count = 5; count >= 2; count -= 1) {
      for (var from = Math.max(0, index - count + 1); from <= index; from += 1) {
        if (from + count > list.length) continue;
        var slice = list.slice(from, from + count);
        var key = slice.map(function (item) { return normalizeWord(item.word); }).join(" ");
        var translation = glossaryPhrases[key];
        if (!translation) continue;
        var between = text.slice(slice[0].start, slice[slice.length - 1].end);
        if (/[.;:!?]/.test(between)) continue;
        return {
          text: slice.map(function (item) { return item.word; }).join(" "),
          translation: translation
        };
      }
    }
    return null;
  }

  function clearWordHighlight() {
    if (!wordPopWrap) return;
    var parent = wordPopWrap.parentNode;
    if (parent) {
      parent.replaceChild(document.createTextNode(wordPopWrap.textContent), wordPopWrap);
      parent.normalize();
    }
    wordPopWrap = null;
  }

  function highlightRange(range) {
    var span = document.createElement("span");
    span.className = "w-hit";
    try {
      range.surroundContents(span);
      wordPopWrap = span;
    } catch (e) {
      wordPopWrap = null;
    }
  }

  function positionWordPop(rect) {
    wordPop.hidden = false;
    wordPop.classList.remove("is-on");
    wordPop.style.left = "0px";
    wordPop.style.top = "0px";

    var popRect = wordPop.getBoundingClientRect();
    var vw = document.documentElement.clientWidth;
    var vh = window.innerHeight;
    var gap = 10;
    var pad = 8;

    var left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(pad, Math.min(left, vw - popRect.width - pad));

    var top = rect.top - popRect.height - gap;
    if (top < pad) top = rect.bottom + gap;
    if (top + popRect.height > vh - pad) top = Math.max(pad, vh - popRect.height - pad);

    wordPop.style.left = left + "px";
    wordPop.style.top = top + "px";

    window.requestAnimationFrame(function () {
      wordPop.classList.add("is-on");
    });
  }

  function openWordPop(word, translation, phrase, range, point) {
    var rect = range.getBoundingClientRect();
    highlightRange(range);

    wordPopWord.textContent = phrase ? phrase.text : word;
    wordPopKicker.textContent = phrase ? "Перевод словосочетания" : "Перевод слова";

    if (phrase) {
      wordPopTrans.textContent = phrase.translation;
      if (translation) {
        wordPopSub.hidden = false;
        var bold = document.createElement("b");
        bold.textContent = word;
        wordPopSub.replaceChildren(bold, " — " + translation);
      } else {
        wordPopSub.hidden = true;
      }
    } else {
      wordPopTrans.textContent = translation || "Перевод не найден";
      if (translation) {
        wordPopSub.hidden = true;
      } else {
        wordPopSub.hidden = false;
        wordPopSub.textContent = "Попробуйте нажать на другое слово.";
      }
    }

    if ((!rect || (!rect.width && !rect.height)) && wordPopWrap) {
      rect = wordPopWrap.getBoundingClientRect();
    }
    if (!rect || (!rect.width && !rect.height)) {
      rect = { left: point.x - 1, top: point.y - 1, width: 2, height: 2, bottom: point.y + 1 };
    }

    wordPopOpenedAt = Date.now();
    positionWordPop(rect);
  }

  function closeWordPop() {
    if (!wordPop) return;
    wordPop.classList.remove("is-on");
    wordPop.hidden = true;
    clearWordHighlight();
  }

  function handleWordTap(event) {
    if (!wordPop || event.defaultPrevented) return false;
    if (event.detail === 0) return false;
    if (event.button !== undefined && event.button !== 0) return false;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;

    var selection = window.getSelection();
    if (selection && !selection.isCollapsed && selection.toString().trim()) return false;

    var target = event.target;
    if (!target || !target.closest) return false;
    if (target.closest("a, button, input, textarea, select, label")) return false;

    var contentRoot = contentRootFor(target);
    if (!contentRoot) return false;

    // В закрытом вопросе обычное нажатие должно раскрывать ответ, а не переводить слово.
    if (contentRoot.classList.contains("q-text")) {
      var details = contentRoot.closest("details");
      if (details && !details.open) return false;
    }

    clearWordHighlight();
    var caret = caretAt(event.clientX, event.clientY);
    if (!caret) return false;

    var block = blockFor(caret.node, contentRoot);
    if (!block) return false;

    var offset = offsetIn(block, caret.node, caret.offset);
    if (offset < 0) return false;

    var text = block.textContent;
    var token = tokenAt(text, offset);
    if (!token) return false;

    var range = rangeFor(block, token.start, token.end);
    if (!range) return false;

    var rect = range.getBoundingClientRect();
    var pad = 3;
    if (rect.width || rect.height) {
      if (event.clientX < rect.left - pad || event.clientX > rect.right + pad ||
          event.clientY < rect.top - pad || event.clientY > rect.bottom + pad) {
        return false;
      }
    }

    var phrase = findPhrase(block, token);
    var translation = lookupTranslation(token.word);

    openWordPop(token.word, translation, phrase, range, { x: event.clientX, y: event.clientY });
    event.preventDefault();
    return true;
  }

  window.closeWordPop = closeWordPop;
  wordPopClose.addEventListener("click", closeWordPop);
  document.addEventListener("click", handleWordTap);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !wordPop.hidden) {
      event.preventDefault();
      closeWordPop();
    }
  });
  window.addEventListener("beforeprint", closeWordPop);
  document.addEventListener("pointerdown", function (event) {
    if (!wordPop || wordPop.hidden) return;
    if (wordPop.contains(event.target)) return;
    if (wordPopWrap && wordPopWrap.contains(event.target)) return;
    closeWordPop();
  }, true);

  window.addEventListener("scroll", function () {
    if (!wordPop || wordPop.hidden) return;
    if (Date.now() - wordPopOpenedAt < 350) return;
    closeWordPop();
  }, { passive: true });

  window.addEventListener("resize", function () {
    if (wordPop && !wordPop.hidden) closeWordPop();
  });
})();
