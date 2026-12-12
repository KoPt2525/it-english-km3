(function () {
  "use strict";

  var STORAGE_KEY = "km3-learned-v1";
  var THEME_KEY = "km3-theme-v1";
  var root = document.getElementById("daysRoot");
  var searchInput = document.getElementById("searchInput");
  var clearSearchBtn = document.getElementById("clearSearch");
  var resultInfo = document.getElementById("resultInfo");
  var expandAllBtn = document.getElementById("expandAll");
  var randomBtn = document.getElementById("randomQ");
  var emptyState = document.getElementById("emptyState");
  var resetSearchBtn = document.getElementById("resetSearch");
  var learnedText = document.getElementById("learnedText");
  var learnedPct = document.getElementById("learnedPct");
  var progressBar = document.getElementById("progressBar");
  var progressTrack = document.getElementById("progressTrack");
  var themeBtn = document.getElementById("themeBtn");
  var toTopBtn = document.getElementById("toTop");
  var dayNav = document.getElementById("dayNav");
  var searchDock = document.getElementById("searchDock");
  var resetProgressBtn = document.getElementById("resetProgress");
  var totalBadge = document.getElementById("totalBadge");
  var wordPop = document.getElementById("wordPop");
  var wordPopKicker = document.getElementById("wordPopKicker");
  var wordPopWord = document.getElementById("wordPopWord");
  var wordPopPhrase = document.getElementById("wordPopPhrase");
  var wordPopTrans = document.getElementById("wordPopTrans");
  var wordPopSub = document.getElementById("wordPopSub");
  var wordPopClose = document.getElementById("wordPopClose");

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var glossary = window.KM3_GLOSSARY && window.KM3_GLOSSARY.words ? window.KM3_GLOSSARY : { words: {}, phrases: {} };
  var glossaryWords = glossary.words || {};
  var glossaryPhrases = glossary.phrases || {};
  var wordPopWrap = null;
  var wordPopOpenedAt = 0;

  var learned = new Set();
  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) {
      saved.forEach(function (n) {
        if (Number.isInteger(n) && n >= 1) learned.add(n);
      });
    }
  } catch (e) {
    /* localStorage может быть недоступен */
  }

  var TOTAL = 0;
  var query = "";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function getTerms() {
    return query
      .toLowerCase()
      .replace(/ё/g, "е")
      .split(/\s+/)
      .filter(Boolean);
  }

  function highlight(text, terms) {
    if (!terms.length) return escapeHtml(text);
    var re = new RegExp("(" + terms.map(escapeRegExp).join("|") + ")", "gi");
    return text
      .split(re)
      .map(function (part, index) {
        return index % 2 ? "<mark>" + escapeHtml(part) + "</mark>" : escapeHtml(part);
      })
      .join("");
  }

  /* ---------- Рендер ---------- */

  var CHEVRON =
    '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function render() {
    var number = 0;
    var html = "";

    DAYS.forEach(function (day) {
      html +=
        '<section class="day" id="day-' + day.n + '" style="--day:' + day.color + ";--day-soft:" + day.soft + '">' +
          '<div class="day-head">' +
            '<div class="day-num" aria-hidden="true">' + String(day.n).padStart(2, "0") + "</div>" +
            '<div class="day-title">' +
              '<div class="day-kicker">День ' + day.n + " · " + day.range + "</div>" +
              "<h2>" + escapeHtml(day.title) + "</h2>" +
            "</div>" +
            '<div class="day-count" data-day-count="' + day.n + '">0/0</div>' +
          "</div>" +
          '<div class="groups">';

      day.groups.forEach(function (group) {
        html +=
          '<div class="group">' +
            '<div class="group-head">' +
              '<span class="src-kind">' + escapeHtml(group.kind) + "</span>" +
              '<span class="src-path">' + escapeHtml(group.src) + "</span>" +
              '<span class="src-name">' + escapeHtml(group.name) + "</span>" +
            "</div>" +
            '<div class="q-list">';

        group.items.forEach(function (item) {
          number += 1;
          html +=
            '<details class="q" id="q' + number + '" data-n="' + number + '">' +
              '<summary class="q-head">' +
                '<span class="num" aria-hidden="true">' + number + "</span>" +
                '<span class="q-text">' + escapeHtml(item.q) + "</span>" +
                CHEVRON +
              "</summary>" +
              '<div class="q-body">' +
                '<div class="answer">' + item.a + "</div>" +
                '<div class="q-actions">' +
                  '<button class="learn-btn" type="button" data-n="' + number + '" aria-pressed="false">' +
                    '<span class="learn-check" aria-hidden="true">✓</span>' +
                    '<span class="learn-label">Отметить как изученное</span>' +
                  "</button>" +
                  '<a class="q-anchor" href="#q' + number + '" title="Прямая ссылка на вопрос">#' + number + "</a>" +
                "</div>" +
              "</div>" +
            "</details>";
        });

        html += "</div></div>";
      });

      html += "</div></section>";
    });

    root.innerHTML = html;
    TOTAL = number;
    totalBadge.textContent = TOTAL;

    var questions = root.querySelectorAll("details.q");
    questions.forEach(function (d) {
      var qText = d.querySelector(".q-text");
      d.dataset.q = qText.textContent;
      d.dataset.search = (qText.textContent + " " + d.querySelector(".answer").textContent)
        .toLowerCase()
        .replace(/ё/g, "е");
      d.addEventListener("toggle", updateExpandLabel);
    });

    learned.forEach(function (n) {
      if (n <= TOTAL) applyLearned(n, true);
    });
  }

  /* ---------- Прогресс ---------- */

  function saveLearned() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(learned).sort(function (a, b) { return a - b; })));
    } catch (e) {
      /* ignore */
    }
  }

  function applyLearned(n, on) {
    var d = document.getElementById("q" + n);
    if (!d) return;
    d.classList.toggle("is-learned", on);
    var btn = d.querySelector(".learn-btn");
    if (!btn) return;
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.title = on ? "Нажмите, чтобы снять отметку" : "Отметить вопрос как изученный";
    btn.querySelector(".learn-label").textContent = on ? "Изучено" : "Отметить как изученное";
  }

  function updateProgress() {
    var count = learned.size;
    var pct = TOTAL ? Math.round((count / TOTAL) * 100) : 0;

    learnedText.textContent = "Изучено " + count + " из " + TOTAL;
    learnedPct.textContent = pct + "%";
    progressBar.style.width = pct + "%";
    progressTrack.setAttribute("aria-valuenow", String(count));
    progressTrack.setAttribute("aria-valuemax", String(TOTAL));

    document.querySelectorAll(".day").forEach(function (section) {
      var all = section.querySelectorAll("details.q");
      var done = 0;
      all.forEach(function (d) {
        if (learned.has(Number(d.dataset.n))) done += 1;
      });
      var counter = section.querySelector(".day-count");
      if (counter) counter.textContent = done + "/" + all.length;
    });
  }

  function toggleLearned(n) {
    var on = !learned.has(n);
    if (on) learned.add(n);
    else learned.delete(n);
    applyLearned(n, on);
    saveLearned();
    updateProgress();
  }

  /* ---------- Поиск ---------- */

  function applyFilter() {
    closeWordPop();
    query = searchInput.value.trim().toLowerCase();
    var terms = getTerms();
    var visible = 0;

    root.querySelectorAll("details.q").forEach(function (d) {
      var match = terms.every(function (term) {
        return d.dataset.search.indexOf(term) !== -1;
      });
      d.hidden = !match;
      if (match) visible += 1;
      d.querySelector(".q-text").innerHTML = highlight(d.dataset.q, terms);
    });

    root.querySelectorAll(".group").forEach(function (group) {
      var hasVisible = Array.prototype.some.call(
        group.querySelectorAll("details.q"),
        function (d) { return !d.hidden; }
      );
      group.hidden = !hasVisible;
    });

    root.querySelectorAll(".day").forEach(function (section) {
      var hasVisible = Array.prototype.some.call(
        section.querySelectorAll(".group"),
        function (g) { return !g.hidden; }
      );
      section.hidden = !hasVisible;
    });

    var hasQuery = searchInput.value.trim().length > 0;
    clearSearchBtn.hidden = !hasQuery;

    if (!hasQuery) {
      resultInfo.textContent = TOTAL + " вопросов";
    } else if (visible === 0) {
      resultInfo.textContent = "Ничего не найдено";
    } else {
      resultInfo.textContent = "Найдено: " + visible;
    }

    emptyState.hidden = !(hasQuery && visible === 0);
    updateExpandLabel();
    updateActiveDay();
  }

  function clearSearch(focus) {
    searchInput.value = "";
    applyFilter();
    if (focus) searchInput.focus();
  }

  /* ---------- Развернуть / свернуть ---------- */

  function visibleQuestions() {
    return Array.prototype.filter.call(
      root.querySelectorAll("details.q"),
      function (d) { return !d.hidden; }
    );
  }

  function updateExpandLabel() {
    var list = visibleQuestions();
    var allOpen = list.length > 0 && list.every(function (d) { return d.open; });
    expandAllBtn.textContent = allOpen ? "Свернуть все" : "Развернуть все";
    expandAllBtn.disabled = list.length === 0;
  }

  /* ---------- Навигация по дням ---------- */

  function buildDayNav() {
    dayNav.innerHTML = DAYS.map(function (day) {
      return (
        '<button class="chip" type="button" data-target="day-' + day.n + '" aria-label="День ' + day.n +
        ": " + escapeHtml(day.title) + '">' +
          '<span class="cnum">Д' + day.n + "</span>" +
          "<span>" + escapeHtml(day.short) + "</span>" +
        "</button>"
      );
    }).join("");
  }

  var activeDay = null;

  function setActiveDay(n) {
    if (activeDay === n) return;
    activeDay = n;
    dayNav.querySelectorAll(".chip").forEach(function (chip) {
      var target = Number(chip.dataset.target.replace("day-", ""));
      chip.classList.toggle("active", target === n);
    });
  }

  function updateActiveDay() {
    if (query) {
      setActiveDay(null);
      return;
    }
    var current = null;
    root.querySelectorAll(".day:not([hidden])").forEach(function (section) {
      if (section.getBoundingClientRect().top <= 140) {
        current = Number(section.id.replace("day-", ""));
      }
    });
    setActiveDay(current);
  }

  /* ---------- Случайный вопрос ---------- */

  function openRandom() {
    if (query) clearSearch(false);

    var all = Array.prototype.slice.call(root.querySelectorAll("details.q"));
    var unlearned = all.filter(function (d) {
      return !learned.has(Number(d.dataset.n));
    });
    var pool = unlearned.length ? unlearned : all;
    if (!pool.length) return;

    var pick = pool[Math.floor(Math.random() * pool.length)];
    pick.open = true;
    pick.classList.add("q--flash");
    window.setTimeout(function () {
      pick.classList.remove("q--flash");
    }, 1800);

    pick.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    var summary = pick.querySelector("summary");
    if (summary) window.setTimeout(function () { summary.focus({ preventScroll: true }); }, reducedMotion ? 0 : 350);
  }

  /* ---------- Тема ---------- */

  function setTheme(theme, persist) {
    document.documentElement.dataset.theme = theme;
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* ignore */ }
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0b0d14" : "#f4f5fa");
    if (themeBtn) themeBtn.setAttribute("aria-label", theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему");
  }

  /* ---------- Прямые ссылки ---------- */

  function openFromHash() {
    var match = window.location.hash.match(/^#q(\d+)$/);
    if (!match) return;
    var d = document.getElementById("q" + match[1]);
    if (!d) return;
    d.open = true;
    window.setTimeout(function () {
      d.scrollIntoView({ behavior: "auto", block: "center" });
    }, 80);
  }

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

    if (glossaryWords[key]) return glossaryWords[key];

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
      if (glossaryWords[candidates[i]]) return glossaryWords[candidates[i]];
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
    clearWordHighlight();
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
    wordPopPhrase.hidden = true;

    if (phrase) {
      wordPopTrans.textContent = phrase.translation;
      if (translation) {
        wordPopSub.hidden = false;
        wordPopSub.innerHTML = "Слово: <b>" + escapeHtml(word) + "</b> — " + escapeHtml(translation);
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
      var details = contentRoot.closest("details.q");
      if (details && !details.open) return false;
    }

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

  /* ---------- События ---------- */

  function init() {
    render();
    buildDayNav();

    Array.from(learned).forEach(function (n) {
      if (n > TOTAL) learned.delete(n);
    });

    updateProgress();
    applyFilter();
    openFromHash();

    root.addEventListener("click", function (event) {
      if (handleWordTap(event)) return;

      var learnBtn = event.target.closest(".learn-btn");
      if (learnBtn) {
        event.preventDefault();
        toggleLearned(Number(learnBtn.dataset.n));
      }
    });

    if (wordPopClose) {
      wordPopClose.addEventListener("click", closeWordPop);
    }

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

    searchInput.addEventListener("input", function () {
      applyFilter();
    });

    clearSearchBtn.addEventListener("click", function () {
      clearSearch(true);
    });

    resetSearchBtn.addEventListener("click", function () {
      clearSearch(true);
    });

    expandAllBtn.addEventListener("click", function () {
      var list = visibleQuestions();
      if (!list.length) return;
      var allOpen = list.every(function (d) { return d.open; });
      list.forEach(function (d) { d.open = !allOpen; });
      updateExpandLabel();
    });

    randomBtn.addEventListener("click", openRandom);

    dayNav.addEventListener("click", function (event) {
      var chip = event.target.closest(".chip");
      if (!chip) return;
      if (query) clearSearch(false);
      var target = document.getElementById(chip.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      }
    });

    themeBtn.addEventListener("click", function () {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
    });

    resetProgressBtn.addEventListener("click", function () {
      if (!learned.size) {
        resetProgressBtn.textContent = "Пока нечего сбрасывать";
        window.setTimeout(function () { resetProgressBtn.textContent = "Сбросить прогресс"; }, 1600);
        return;
      }
      if (!window.confirm("Сбросить отметки у " + learned.size + " вопросов?")) return;
      learned.clear();
      saveLearned();
      root.querySelectorAll("details.q").forEach(function (d) {
        applyLearned(Number(d.dataset.n), false);
      });
      updateProgress();
    });

    toTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && wordPop && !wordPop.hidden) {
        closeWordPop();
        return;
      }
      var tag = (event.target.tagName || "").toLowerCase();
      var typing = tag === "input" || tag === "textarea" || tag === "select" || event.target.isContentEditable;
      if (event.key === "/" && !typing) {
        event.preventDefault();
        searchInput.focus();
      } else if (event.key === "Escape" && document.activeElement === searchInput) {
        if (searchInput.value) clearSearch(true);
        else searchInput.blur();
      }
    });

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        updateActiveDay();
        toTopBtn.classList.toggle("show", window.scrollY > 700);
        searchDock.classList.toggle("is-stuck", searchDock.getBoundingClientRect().top <= 0);
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    window.addEventListener("hashchange", openFromHash);

    var printBackup = null;
    window.addEventListener("beforeprint", function () {
      if (printBackup) return;
      printBackup = {
        value: searchInput.value,
        open: Array.prototype.map.call(root.querySelectorAll("details.q"), function (d) { return d.open; })
      };
      if (searchInput.value) clearSearch(false);
      root.querySelectorAll("details.q").forEach(function (d) { d.open = true; });
    });
    window.addEventListener("afterprint", function () {
      if (!printBackup) return;
      root.querySelectorAll("details.q").forEach(function (d, index) {
        d.open = printBackup.open[index];
      });
      if (printBackup.value) {
        searchInput.value = printBackup.value;
        applyFilter();
      }
      printBackup = null;
    });

    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);
    updateActiveDay();
    updateExpandLabel();

    if (TOTAL !== 68) {
      console.warn("Ожидалось 68 вопросов, отрисовано: " + TOTAL);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
