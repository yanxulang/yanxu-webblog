/* 言笺（yanxu-webblog 2.0）默认主题交互脚本
 * 功能：宣纸/松烟暗色切换、顶部阅读进度线、目录滚动联动、代码块复制与 Ctrl+K 站内全文检索。
 */
(function () {
  "use strict";

  var THEME_KEY = "yanjian-theme";
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle-btn");
  var themeLabel = document.getElementById("theme-toggle-label");

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (themeLabel) themeLabel.textContent = "日";
    } else {
      root.removeAttribute("data-theme");
      if (themeLabel) themeLabel.textContent = "夜";
    }
  }

  var saved = null;
  try {
    saved = window.localStorage.getItem(THEME_KEY);
  } catch (e) {
    saved = null;
  }
  if (saved === "dark" || saved === "light") {
    applyTheme(saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        // 忽略受限存储环境
      }
    });
  }

  // 顶部朱砂阅读进度线
  var progressBar = document.getElementById("reading-progress");
  function updateReadingProgress() {
    if (!progressBar) return;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) {
      progressBar.style.width = "0";
      return;
    }
    var ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
    progressBar.style.width = (ratio * 100).toFixed(2) + "%";
  }
  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress, { passive: true });
  updateReadingProgress();

  // 目录滚动高亮联动
  var tocNav = document.getElementById("toc-nav");
  if (tocNav) {
    var tocLinks = Array.prototype.slice.call(tocNav.querySelectorAll("a[data-toc-anchor]"));
    var headings = tocLinks
      .map(function (link) {
        var id = link.getAttribute("data-toc-anchor");
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    function highlightCurrentHeading() {
      if (!headings.length) return;
      var activeId = headings[0].id;
      for (var i = 0; i < headings.length; i++) {
        var rect = headings[i].getBoundingClientRect();
        if (rect.top <= 128) {
          activeId = headings[i].id;
        }
      }
      tocLinks.forEach(function (link) {
        var isHit = link.getAttribute("data-toc-anchor") === activeId;
        link.classList.toggle("is-active", isHit);
      });
    }
    window.addEventListener("scroll", highlightCurrentHeading, { passive: true });
    highlightCurrentHeading();
  }

  // 代码块一键复制
  var codeBlocks = document.querySelectorAll(".prose pre");
  codeBlocks.forEach(function (pre) {
    var code = pre.querySelector("code");
    if (!code) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "code-copy-btn";
    btn.textContent = "复制";
    btn.addEventListener("click", function () {
      var text = code.textContent || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "已复制";
          window.setTimeout(function () {
            btn.textContent = "复制";
          }, 1500);
        });
      }
    });
    pre.appendChild(btn);
  });

  // Ctrl+K / ⌘K 站内全文检索（读取静态 search.json）
  var modal = document.getElementById("search-modal");
  var openBtn = document.getElementById("search-open-btn");
  var closeBtn = document.getElementById("search-close-btn");
  var input = document.getElementById("search-input");
  var statusEl = document.getElementById("search-status");
  var resultsEl = document.getElementById("search-results");
  var searchUrl = (document.body && document.body.getAttribute("data-search-url")) || "/search.json";
  var searchIndex = null;
  var loadingPromise = null;
  var activeIdx = -1;

  function loadSearchIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    if (loadingPromise) return loadingPromise;
    if (statusEl) statusEl.textContent = "正在加载站内索引…";
    loadingPromise = window
      .fetch(searchUrl)
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .then(function (data) {
        searchIndex = Array.isArray(data) ? data : [];
        return searchIndex;
      })
      .catch(function () {
        loadingPromise = null;
        if (statusEl) statusEl.textContent = "未能读取 search.json，请确认已完成静态站点生成。";
        return [];
      });
    return loadingPromise;
  }

  function renderResults(items, query) {
    if (!resultsEl || !statusEl) return;
    resultsEl.textContent = "";
    activeIdx = -1;

    if (!query) {
      statusEl.textContent = "共索引 " + (searchIndex ? searchIndex.length : 0) + " 篇文章，输入关键词开始检索";
      return;
    }

    if (!items.length) {
      statusEl.textContent = "未找到与「" + query + "」匹配的文章";
      return;
    }

    statusEl.textContent = "找到 " + items.length + " 篇匹配文章";
    items.slice(0, 12).forEach(function (item, idx) {
      var li = document.createElement("li");
      li.className = "search-result-item";
      li.setAttribute("role", "option");

      var a = document.createElement("a");
      a.className = "search-result-link" + (idx === 0 ? " is-selected" : "");
      a.href = item.url || "/";

      var title = document.createElement("span");
      title.className = "search-result-title";
      title.textContent = item.title || "";

      var meta = document.createElement("span");
      meta.className = "search-result-meta";
      var tagsText = Array.isArray(item.tags) && item.tags.length ? " · #" + item.tags.join(" #") : "";
      meta.textContent = (item.date || "") + " · " + (item.category || "") + tagsText;

      var excerpt = document.createElement("span");
      excerpt.className = "search-result-excerpt";
      excerpt.textContent = item.summary || "";

      a.appendChild(title);
      a.appendChild(meta);
      a.appendChild(excerpt);
      li.appendChild(a);
      resultsEl.appendChild(li);
    });
    activeIdx = 0;
  }

  function runQuery() {
    if (!input) return;
    var raw = input.value.trim();
    if (!raw) {
      renderResults([], "");
      return;
    }
    var terms = raw.toLowerCase().split(/\s+/).filter(Boolean);
    var pool = searchIndex || [];
    var scored = [];
    pool.forEach(function (item) {
      var title = (item.title || "").toLowerCase();
      var cat = (item.category || "").toLowerCase();
      var tags = Array.isArray(item.tags) ? item.tags.join(" ").toLowerCase() : "";
      var summary = (item.summary || "").toLowerCase();
      var content = (item.content || "").toLowerCase();
      var hay = title + " " + cat + " " + tags + " " + summary + " " + content;

      var allHit = terms.every(function (t) {
        return hay.indexOf(t) !== -1;
      });
      if (!allHit) return;

      var score = 0;
      terms.forEach(function (t) {
        if (title.indexOf(t) !== -1) score += 5;
        if (tags.indexOf(t) !== -1 || cat.indexOf(t) !== -1) score += 3;
        if (summary.indexOf(t) !== -1) score += 2;
        if (content.indexOf(t) !== -1) score += 1;
      });
      scored.push({ item: item, score: score });
    });
    scored.sort(function (a, b) {
      return b.score - a.score;
    });
    renderResults(
      scored.map(function (s) {
        return s.item;
      }),
      raw
    );
  }

  function openSearch() {
    if (!modal) return;
    modal.hidden = false;
    loadSearchIndex().then(function () {
      runQuery();
    });
    if (input) {
      input.focus();
      input.select();
    }
  }

  function closeSearch() {
    if (!modal) return;
    modal.hidden = true;
  }

  if (openBtn) openBtn.addEventListener("click", openSearch);
  if (closeBtn) closeBtn.addEventListener("click", closeSearch);
  if (modal) {
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) closeSearch();
    });
  }
  if (input) {
    input.addEventListener("input", runQuery);
    input.addEventListener("keydown", function (ev) {
      var links = resultsEl ? Array.prototype.slice.call(resultsEl.querySelectorAll(".search-result-link")) : [];
      if (ev.key === "ArrowDown" && links.length) {
        ev.preventDefault();
        activeIdx = (activeIdx + 1) % links.length;
      } else if (ev.key === "ArrowUp" && links.length) {
        ev.preventDefault();
        activeIdx = (activeIdx - 1 + links.length) % links.length;
      } else if (ev.key === "Enter" && activeIdx >= 0 && links[activeIdx]) {
        ev.preventDefault();
        window.location.href = links[activeIdx].href;
        return;
      } else {
        return;
      }
      links.forEach(function (link, i) {
        link.classList.toggle("is-selected", i === activeIdx);
      });
    });
  }

  document.addEventListener("keydown", function (ev) {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      if (modal && modal.hidden) {
        openSearch();
      } else {
        closeSearch();
      }
    } else if (ev.key === "Escape" && modal && !modal.hidden) {
      closeSearch();
    }
  });

  // 本地开发预览（yanjian server --watch）自动热重载：仅在 localhost/127.0.0.1 启用，静态托管遇 404 自动停止
  var host = window.location && window.location.hostname;
  if (host === "127.0.0.1" || host === "localhost" || host === "::1" || host === "[::1]") {
    var liveVersion = null;
    var reloadTimer = null;
    var pollReload = function () {
      window
        .fetch("/__yanjian_reload", { cache: "no-store" })
        .then(function (resp) {
          if (!resp.ok) {
            if (reloadTimer) window.clearInterval(reloadTimer);
            return null;
          }
          return resp.json();
        })
        .then(function (data) {
          if (!data || typeof data.version !== "number") return;
          if (liveVersion === null) {
            liveVersion = data.version;
          } else if (data.version !== liveVersion) {
            window.location.reload();
          }
        })
        .catch(function () {
          // 忽略瞬时重启期间的连接错误
        });
    };
    pollReload();
    reloadTimer = window.setInterval(pollReload, 900);
  }
})();
