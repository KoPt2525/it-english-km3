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

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    var re = new RegExp("(" + terms.map(escapeRegExp).join("|").replace(/е/g, "[её]") + ")", "gi");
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
                '<span class="q-text" lang="en">' + escapeHtml(item.q) + "</span>" +
                CHEVRON +
              "</summary>" +
              '<div class="q-body">' +
                '<p class="q-ru">' + escapeHtml(TRAINING[number - 1].ru) + "</p>" +
                '<div class="answer" lang="en">' + item.a + "</div>" +
                '<div class="q-actions">' +
                  '<button class="learn-btn" type="button" data-n="' + number + '" aria-pressed="false">' +
                    '<span class="learn-check" aria-hidden="true">✓</span>' +
                    '<span class="learn-label">Знаю ответ</span>' +
                  "</button>" +
                  '<a class="practice-btn" href="index.html#lesson-' + number + '">Тренироваться</a>' +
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

    var questions = root.querySelectorAll("details.q");
    questions.forEach(function (d, index) {
      var qText = d.querySelector(".q-text");
      d.dataset.q = qText.textContent;
      d.dataset.ru = d.querySelector(".q-ru").textContent;
      d.dataset.search = [d.dataset.q, d.dataset.ru, TRAINING[index].title, d.querySelector(".answer").textContent]
        .join(" ")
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
    btn.querySelector(".learn-label").textContent = on ? "Изучено" : "Знаю ответ";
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
    window.closeWordPop();
    query = searchInput.value.trim().toLowerCase();
    var terms = getTerms();
    var visible = 0;

    root.querySelectorAll("details.q").forEach(function (d) {
      var match = terms.every(function (term) {
        if (/^#\d+$/.test(term)) return d.dataset.n === term.slice(1);
        return d.dataset.search.indexOf(term) !== -1;
      });
      d.hidden = !match;
      if (match) visible += 1;
      d.querySelector(".q-text").innerHTML = highlight(d.dataset.q, terms);
      d.querySelector(".q-ru").innerHTML = highlight(d.dataset.ru, terms);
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

    pick.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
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
    if (meta) meta.setAttribute("content", theme === "dark" ? "#1b1a28" : "#faf9f4");
    if (themeBtn) themeBtn.setAttribute("aria-label", theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему");
  }

  /* ---------- Прямые ссылки ---------- */

  function openFromHash() {
    var match = window.location.hash.match(/^#q(\d+)$/);
    if (!match) return;
    var d = document.getElementById("q" + match[1]);
    if (!d) return;
    if (d.hidden) clearSearch(false);
    d.open = true;
    window.setTimeout(function () {
      d.scrollIntoView({ behavior: "instant", block: "start" });
    }, 80);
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
      var learnBtn = event.target.closest(".learn-btn");
      if (learnBtn) {
        event.preventDefault();
        toggleLearned(Number(learnBtn.dataset.n));
      }
    });

    searchInput.addEventListener("input", function () {
      applyFilter();
      var tools = resultInfo.parentElement;
      if (tools.getBoundingClientRect().top < searchDock.getBoundingClientRect().bottom) {
        tools.scrollIntoView({ behavior: "instant", block: "start" });
      }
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
        window.setTimeout(function () { resetProgressBtn.textContent = "Сбросить отметки"; }, 1600);
        return;
      }
      if (!window.confirm("Сбросить все отметки «Изучено» в справочнике?")) return;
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
      if (event.defaultPrevented) return;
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
