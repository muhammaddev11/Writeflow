(function () {
  var S = window.SITE, T = window.TOOLS;
  var SITE_ORIGIN = (S.domain || window.location.origin).replace(/\/$/, "");
  var canonicalUrl = function (path) { return SITE_ORIGIN + (path || "/").split("?")[0].split("#")[0]; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---------- icons (line style) ---------- */
  var P = {
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
    leaf: '<path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.5 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5-6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    repeat: '<path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    cap: '<path d="M22 10L12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    gauge: '<path d="M12 14l4-4"/><path d="M3.3 17a10 10 0 1117.4 0"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 010 20 15 15 0 010-20z"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
    compare: '<path d="M16 3h5v5"/><path d="M21 3l-7 7"/><path d="M8 21H3v-5"/><path d="M3 21l7-7"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/>',
    download: '<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 21h16"/>',
    undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 00-15-6.7L3 13"/>',
    redo: '<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0115-6.7L21 13"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
    arrow: '<path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>',
    zap: '<path d="M13 2L3 14h8l-1 8 10-12h-8z"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    use: '<path d="M5 12h14"/><path d="M12 5l-7 7 7 7"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
  };
  var ic = function (n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || "") + "</svg>"; };

  /* ---------- theme ---------- */
  var saved = null; try { saved = localStorage.getItem("theme"); } catch (e) {}
  var dark = saved ? saved === "dark" : !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  function setTheme(d) { document.documentElement.dataset.theme = d ? "dark" : "light"; try { localStorage.setItem("theme", d ? "dark" : "light"); } catch (e) {} $("#themeBtn").innerHTML = ic(d ? "sun" : "moon"); }

  /* ---------- layout ---------- */
  var logoSvg = '<svg viewBox="0 0 34 34" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5873f2"/><stop offset="1" stop-color="#3347c4"/></linearGradient></defs><rect width="34" height="34" rx="10" fill="url(#lg)"/><path d="M8 12l3.4 11L17 14l5.6 9L26 12" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.insertAdjacentHTML("afterbegin",
    '<header class="site"><div class="wrap nav"><a class="logo" href="/">' + logoSvg + esc(S.name) + '</a>' +
    '<nav class="links" id="navLinks"><a href="/tools">All Tools</a><a href="/blog/">Blog</a><a href="/faq">FAQ</a><a href="/about">About</a><a href="/contact">Contact</a></nav>' +
    '<div class="nav-r"><button class="icon-btn" id="themeBtn" aria-label="Toggle dark mode"></button><button class="icon-btn menu-btn" id="menuBtn" aria-label="Menu">' + ic("menu") + '</button></div></div></header>');
  document.body.insertAdjacentHTML("beforeend",
    '<footer class="site"><div class="wrap"><div class="cols"><a href="/tools">All Tools</a><a href="/blog/">Blog</a><a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms</a><a href="/disclaimer">Disclaimer</a><a href="/faq">FAQ</a></div>© ' + new Date().getFullYear() + ' ' + esc(S.name) + ' · ' + esc(S.tagline) + '</div></footer><div class="toast" id="toast"></div>');
  setTheme(dark);
  $("#themeBtn").onclick = function () { dark = !dark; setTheme(dark); };
  $("#menuBtn").onclick = function () { $("#navLinks").classList.toggle("open"); };
  var tt; function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("show"); }, 1800); }

  function meta(title, desc, full) {
    document.title = full ? title : title + " | " + S.name;
    var rb = $('meta[name=robots]'); if (!rb) { rb = document.createElement("meta"); rb.name = "robots"; document.head.appendChild(rb); } rb.content = S.indexable ? "index,follow" : "noindex,nofollow";
    var m = $('meta[name=description]'); if (!m) { m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); } m.content = desc;
    var c = $('link[rel=canonical]'); if (!c) { c = document.createElement("link"); c.rel = "canonical"; document.head.appendChild(c); } c.href = canonicalUrl(location.pathname);
    [["og:title", title], ["og:description", desc], ["og:type", "website"], ["og:url", canonicalUrl(location.pathname)]].forEach(function (p) {
      var o = $('meta[property="' + p[0] + '"]'); if (!o) { o = document.createElement("meta"); o.setAttribute("property", p[0]); document.head.appendChild(o); } o.content = p[1];
    });
  }
  function ld(obj) {
    document.querySelectorAll('script[data-writeflow-schema="1"]').forEach(function (n) { n.remove(); });
    var s = document.createElement("script"); s.type = "application/ld+json";
    s.setAttribute("data-writeflow-schema", "1");
    s.textContent = JSON.stringify(obj); document.head.appendChild(s);
  }

  var path = location.pathname.replace(/\/+$/, "") || "/";
  var page = path === "/" ? "home" : path === "/tools" ? "tools" : /^\/tools\/[\w-]+$/.test(path) ? "tool" : "static";
  if (document.body.dataset.page === "404") page = "404";
  var root = $("#app");
  var live = T.filter(function (t) { return t.live; }), soon = T.filter(function (t) { return !t.live; });

  /* ---------- shared text state across tabs ---------- */
  var carry = { text: "", lock: true, explain: false, lang: "English", tone: "Neutral" };

  /* ---------- workspace ---------- */
  function workspace(tool, asLinks) {
    var opt = function (a, v) { return a.map(function (x) { return "<option" + (x === v ? " selected" : "") + ">" + x + "</option>"; }).join(""); };
    var tabs = live.map(function (t) {
      return (asLinks ? '<a class="tab' + (t.slug === tool.slug ? " on" : "") + '" href="/tools/' + t.slug + '">' : '<button class="tab' + (t.slug === tool.slug ? " on" : "") + '" data-slug="' + t.slug + '">') + ic(t.icon) + esc(t.name) + (asLinks ? "</a>" : "</button>");
    }).join("");
    return '<div class="ws fade" id="ws"><div class="tabs">' + tabs + '</div>' +
      '<div class="opts">' + (tool.tones ? '<label class="sel">Tone <select id="tone">' + opt(window.TONES, carry.tone) + '</select></label>' : '') +
      '<label class="sel">Language <select id="lang">' + opt(window.LANGS, carry.lang) + '</select></label>' +
      '<label class="sw"><input type="checkbox" id="lock"' + (carry.lock ? " checked" : "") + '><span class="dot"></span>' + ic("lock") + 'Meaning Lock</label>' +
      '<label class="sw"><input type="checkbox" id="explain"' + (carry.explain ? " checked" : "") + '><span class="dot"></span>' + ic("info") + 'Explain changes</label></div>' +
      '<div class="panes"><div class="panel"><div class="ph"><strong>Your text</strong><div class="tb"><button class="tbtn" id="ex">Try example</button><button class="tbtn" id="undo" title="Undo">' + ic("undo") + '</button><button class="tbtn" id="redo" title="Redo">' + ic("redo") + '</button><button class="tbtn" id="clear" title="Clear">' + ic("trash") + '</button></div></div>' +
      '<textarea class="in" id="inp" maxlength="' + S.maxChars + '" placeholder="Paste or type your text here..."></textarea><div class="sub" id="cin" style="margin-top:8px"></div></div>' +
      '<div class="panel"><div class="ph"><div class="rtabs"><button class="rt on" data-v="res">Result</button><button class="rt" data-v="cmp">Compare</button><button class="rt" data-v="exp">Explain</button></div><div class="tb"><button class="tbtn" id="copy">' + ic("copy") + 'Copy</button><button class="tbtn" id="dl">' + ic("download") + 'Download</button><button class="tbtn" id="use" title="Use result as input">' + ic("use") + 'Reuse</button></div></div>' +
      '<div class="res ph0" id="out">Your result will appear here.</div><div class="sub" id="cout" style="margin-top:8px"></div></div></div>' +
      '<div class="msg" id="msg"></div>' +
      '<div class="foot-bar"><div class="left-use">' + ic("zap") + '<span id="left"></span></div><button class="btn" id="go"><span class="spin"></span><span id="goTxt"></span></button></div>' +
      '<div class="hint"><b>Meaning Lock</b> asks the AI to preserve names, numbers and facts. It cannot guarantee perfect accuracy, so review important details before publishing. Avoid pasting sensitive or confidential information.</div></div>';
  }

  function bind(tool) {
    var inp = $("#inp"), out = $("#out"), view = "res", data = { res: "", orig: "", exp: "" }, busy = false;
    var hist = [carry.text], hp = 0;
    inp.value = carry.text;
    var wc = function (s) { var w = s.trim() ? s.trim().split(/\s+/).length : 0; return w + " words · " + s.length + " / " + S.maxChars; };
    var upd = function () { carry.text = inp.value; $("#cin").textContent = wc(inp.value); $("#cout").textContent = data.res ? wc(data.res) : ""; };
    // The server is authoritative for usage limits; browser storage can be reset or bypassed.
    var left = function () { $("#left").textContent = S.dailyLimit + " free requests per IP/day · no signup"; };
    var label = tool.mode === "grammar" ? "Check grammar" : tool.mode === "paraphrase" ? "Paraphrase" : tool.mode === "natural" ? "Make natural" : "Rewrite text";
    $("#goTxt").textContent = label;
    left(); upd();
    function render() {
      var empty = !data.res;
      out.className = "res" + (empty && view === "res" ? " ph0" : "");
      if (view === "res") out.textContent = data.res || "Your result will appear here.";
      if (view === "cmp") out.innerHTML = empty ? "Run the tool to compare your original and improved text." : '<div class="cmpgrid"><b>Original</b><div class="old">' + esc(data.orig) + '</div><b>Improved</b><div>' + esc(data.res) + '</div></div>';
      if (view === "exp") out.innerHTML = data.exp ? esc(data.exp) : (empty ? "Turn on “Explain changes”, then run the tool." : "Turn on “Explain changes” and run again to see why edits were made.");
      document.querySelectorAll(".rt").forEach(function (b) { b.classList.toggle("on", b.dataset.v === view); });
    }
    document.querySelectorAll(".rt").forEach(function (b) { b.onclick = function () { view = b.dataset.v; render(); }; });
    var push = function () { if (hist[hp] !== inp.value) { hist = hist.slice(0, hp + 1); hist.push(inp.value); hp = hist.length - 1; } };
    inp.addEventListener("input", upd); inp.addEventListener("blur", push);
    $("#undo").onclick = function () { push(); if (hp > 0) { hp--; inp.value = hist[hp]; upd(); } };
    $("#redo").onclick = function () { if (hp < hist.length - 1) { hp++; inp.value = hist[hp]; upd(); } };
    $("#clear").onclick = function () { push(); inp.value = ""; data = { res: "", orig: "", exp: "" }; push(); upd(); render(); };
    $("#ex").onclick = function () { inp.value = tool.example; push(); upd(); toast("Example added"); };
    $("#copy").onclick = function () { if (!data.res) return toast("Nothing to copy yet"); (navigator.clipboard ? navigator.clipboard.writeText(data.res) : Promise.reject()).then(function () { toast("Copied"); }).catch(function () { var t = document.createElement("textarea"); t.value = data.res; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); toast("Copied"); } catch (e) { toast("Copy not supported"); } t.remove(); }); };
    $("#dl").onclick = function () { if (!data.res) return toast("Nothing to download yet"); var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data.res], { type: "text/plain" })); a.download = tool.slug + ".txt"; a.click(); URL.revokeObjectURL(a.href); toast("Download started"); };
    $("#use").onclick = function () { if (!data.res) return toast("Nothing to reuse yet"); inp.value = data.res; push(); data = { res: "", orig: "", exp: "" }; upd(); render(); toast("Result moved to input"); };
    ["lock", "explain"].forEach(function (id) { $("#" + id).onchange = function () { carry[id] = this.checked; }; });
    $("#lang").onchange = function () { carry.lang = this.value; };
    if ($("#tone")) $("#tone").onchange = function () { carry.tone = this.value; };
    function err(m) { var e = $("#msg"); e.textContent = m; e.classList.toggle("show", !!m); }

    $("#go").onclick = function () {
      if (busy) return; err("");
      var text = inp.value.trim();
      if (!text) { err("Please add your text first."); inp.focus(); return; }
      if (text.length > S.maxChars) return err("Text is too long. Max " + S.maxChars + " characters.");
      busy = true; $("#go").disabled = true; $("#go").classList.add("loading"); $("#goTxt").textContent = "Working...";
      fetch("/api/process", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        mode: tool.mode, text: text, tone: tool.tones ? carry.tone : "Neutral", language: carry.lang, lock: carry.lock, explain: carry.explain }) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || "Something went wrong. Please try again."); return j; }); })
        .then(function (j) { data = { res: j.result, orig: text, exp: j.explanation || "" }; view = "res"; upd(); render(); })
        .catch(function (e) { err(e.message === "Failed to fetch" ? "Network problem. Check your internet and try again." : e.message); })
        .then(function () { busy = false; $("#go").disabled = false; $("#go").classList.remove("loading"); $("#goTxt").textContent = label; });
    };
    render();
  }

  function mountHome(slug) {
    var tool = live.filter(function (t) { return t.slug === slug; })[0];
    $("#wsHost").innerHTML = workspace(tool, false);
    document.querySelectorAll(".tab").forEach(function (b) { b.onclick = function () { mountHome(b.dataset.slug); }; });
    bind(tool);
  }

  function cards(list) {
    return list.map(function (t) {
      return t.live
        ? '<a class="card fade" href="/tools/' + t.slug + '"><div class="ic">' + ic(t.icon) + '</div><h3>' + esc(t.name) + '</h3><p>' + esc(t.desc) + '</p><span class="avail"><i></i>Available now</span></a>'
        : '<div class="card soon"><div class="ic">' + ic(t.icon) + '</div><h3>' + esc(t.name) + '<span class="badge">Soon</span></h3><p>' + esc(t.desc) + '</p></div>';
    }).join("");
  }
  var tick = function () { var one = soon.map(function (t) { return '<span class="ti">' + ic(t.icon) + '<b>' + esc(t.name) + '</b></span>'; }).join(""); return '<div class="ticker"><span class="soon-label">COMING SOON</span><div class="tw"><div class="tt">' + one + one + '</div></div></div>'; };

  /* ---------- HOME ---------- */
  if (page === "home") {
    meta(S.name + " – Free AI Writing Tools, No Signup", "Rewrite, humanize, fix grammar and paraphrase with free AI tools. Meaning Lock helps preserve key details. No signup.", true);
    ld({ "@context": "https://schema.org", "@type": "WebSite", name: S.name, url: SITE_ORIGIN });
    root.innerHTML = '<div class="wrap"><section class="hero"><span class="eyebrow"><i></i>Built for students &amp; writers</span>' +
      '<h1 class="big">Polish your essays.<br><span>Keep your voice.</span></h1>' +
      '<p class="lead">Free AI tools to rewrite, fix grammar and paraphrase. Meaning Lock asks AI to preserve your facts, names and numbers.</p>' +
      '<div class="trust"><span>' + ic("check") + 'Free, no signup\</span><span>' + ic("lock") + 'Meaning Lock\</span><span>' + ic("compare") + 'See every change\</span><span>' + ic("shield") + 'No text history\</span></div></section>' +
      '<div id="wsHost"></div>' + tick() +
      '<div class="sh"><div><h2>See the difference</h2><p>Clearer writing. Key details stay in focus.</p></div></div>' +
      '<div class="demo"><div class="box"><div class="tag">Before</div><p id="dBefore">In 1969, the team of <mark>NASA</mark> scientists <mark>were working really hard in order to</mark> land <mark>a total of 2</mark> astronauts on the Moon <mark>and it was a very big success</mark>.</p></div><div class="mid">' + ic("arrow") + '</div><div class="box after"><div class="tag">After · Meaning Lock on</div><p><span id="dAfter" class="caret"></span></p></div></div>' +
      '<div class="chips"><span>1969 kept</span><span>NASA kept</span><span>2 astronauts kept</span></div>' +
      '<div class="sh"><div><h2>Writing tools</h2><p>Choose a tool and start with your text.</p></div></div><div class="grid">' + cards(live) + '</div>' +
      '<div class="sh"><div><h2>Writing, with more control</h2><p>Features built to protect your meaning.</p></div></div>' +
      '<div class="grid"><div class="card"><div class="ic">' + ic("lock") + '</div><h3>Meaning Lock</h3><p>Meaning Lock asks the AI to preserve names, numbers, dates and facts while editing.</p></div><div class="card"><div class="ic">' + ic("compare") + '</div><h3>Original vs Improved</h3><p>Compare both versions side by side before you copy.</p></div><div class="card"><div class="ic">' + ic("info") + '</div><h3>Explain my changes</h3><p>Understand why each edit was made and learn as you write.</p></div></div>' +
      '<div class="sh"><div><h2>How it works</h2></div></div><div class="grid how"><div class="card"><h3>Paste your text</h3><p>Type or paste up to ' + S.maxChars + ' characters.</p></div><div class="card"><h3>Pick a tool and tone</h3><p>Turn Meaning Lock on to ask AI to preserve facts.</p></div><div class="card"><h3>Review and copy</h3><p>Compare, read the explanation, then copy or download.</p></div></div></div>';
    mountHome(live[0].slug);
    var full = "In 1969, a team of NASA scientists worked hard to land 2 astronauts on the Moon, and the mission was a great success.", el = $("#dAfter"), i = 0;
    (function type() { if (!el.isConnected) return; if (i <= full.length) { el.textContent = full.slice(0, i++); setTimeout(type, 28); } else { el.parentNode.classList.remove("caret"); } })();
  }
  if (page === "tools") {
    meta("All Writing Tools", "Browse all free AI writing tools.");
    root.innerHTML = '<div class="wrap"><div class="th"><h1>All Tools</h1><p>Pick a tool and start writing.</p></div><div class="grid">' + cards(live) + '</div><div class="sh"><div><h2>Coming soon</h2></div></div><div class="grid">' + cards(soon) + '</div></div>';
  }
  if (page === "tool") {
    var slug = path.split("/").pop();
    var tool = live.filter(function (t) { return t.slug === slug; })[0];
    if (!tool) { location.replace("/404"); return; }
    meta(tool.seo, tool.desc + " Free, no signup.");
    ld({ "@context": "https://schema.org", "@type": "WebApplication", name: tool.name, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", url: canonicalUrl("/tools/" + tool.slug), offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } });
    root.innerHTML = '<div class="wrap"><div class="th"><h1>' + esc(tool.name) + '</h1><p>' + esc(tool.desc) + '</p></div>' + workspace(tool, true) +
      '<div class="sh"><div><h2>Tips</h2></div></div><ul class="tips">' + tool.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul>' +
      '<div class="sh"><div><h2>More tools</h2></div></div><div class="grid">' + cards(live.filter(function (t) { return t.slug !== slug; })) + '</div></div>';
    bind(tool);
  }
  if (page === "static") {
    var key = path.slice(1) || "about";
    var Pg = window.PAGES && window.PAGES[key];
    if (!Pg) { location.replace("/404"); return; }
    meta(Pg.title, Pg.desc);
    root.innerHTML = '<div class="wrap"><article class="prose fade">' + Pg.html + '</article></div>';
    if (key === "faq") ld({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: window.FAQ.map(function (f) { return { "@type": "Question", name: f[0], acceptedAnswer: { "@type": "Answer", text: f[1] } }; }) });
    var f = $("#fbForm");
    if (f) f.onsubmit = function (e) { e.preventDefault(); var d = new FormData(f); location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(d.get("type") + " – " + S.name) + "&body=" + encodeURIComponent(d.get("msg") + "\n\nFrom: " + d.get("from")); };
  }
  if (page === "404") { meta("Page not found", "This page does not exist."); root.innerHTML = '<div class="wrap"><section class="hero"><h1 class="big">404</h1><p class="lead">Page not found.</p><br><a class="btn" href="/">Go home</a></section></div>'; }
})();
