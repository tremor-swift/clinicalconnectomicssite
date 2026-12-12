/* ------------------------------------------------------------------
   site.js: the shared header and footer, the little traveling
   "signals" on the network drawings, and the lists (papers, news,
   people) built from data.js.

   Written by a neurologist. If something looks over-engineered, it
   probably is; if something looks under-engineered, that is also
   probably true. Both can be fixed with a pull request.
   ------------------------------------------------------------------ */
{
  const LAB = window.LAB || { papers: [], news: [], members: [], faculty: [] };
  const page = document.body.dataset.page || "home";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const NAV = [
    ["home", "index.html", "Home"],
    ["research", "research.html", "Research"],
    ["papers", "publications.html", "Papers"],
    ["team", "team.html", "Team"],
    ["campus", "campus.html", "Campus"],
    ["join", "join.html", "Join us"]
  ];

  const TAGS = {
    conn: "Connectomics", ml: "Machine learning", mod: "Neuromodulation",
    net: "Network theory", clin: "Clinical biomarkers"
  };

  /* ---------- header ---------- */
  const head = $("#site-header");
  if (head) {
    head.className = "site-head";
    head.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html" aria-label="Clinical Connectomics Lab, home">
        <img class="lg-l" src="assets/logo-mark.png" alt="" width="81" height="46">
        <img class="lg-d" src="assets/logo-mark-light.png" alt="" width="81" height="46">
        <span><b>Clinical Connectomics Lab</b><small>Martinez Lab, University of Florida</small></span>
      </a>
      <button class="theme-sw" id="theme-sw" type="button" role="switch" aria-checked="false" aria-label="Light mode">
        <span class="knob">
          <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>
          <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>
        </span>
      </button>
      <button class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="nav" id="site-nav" aria-label="Main">
        ${NAV.map(([k, href, label]) => {
          const cur = k === page ? ' aria-current="page"' : "";
          const cls = k === "join" && k !== page ? ' class="join"' : "";
          return `<a href="${href}"${cur}${cls}>${label}</a>`;
        }).join("")}
      </nav>
    </div>`;
    const btn = $("#menu-btn", head), nav = $("#site-nav", head);
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- light / dark switch ----------
     Remembers the choice in this browser. With no choice saved, the site
     follows the computer's own setting, like a polite houseguest. */
  const root = document.documentElement;
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const sw = $("#theme-sw");
  const mode = () => root.dataset.theme || (dark.matches ? "dark" : "light");
  const syncSwitch = () => {
    if (!sw) return;
    const light = mode() === "light";
    sw.setAttribute("aria-checked", String(light));
    sw.title = light ? "Switch to dark mode" : "Switch to light mode";
  };
  if (sw) {
    sw.addEventListener("click", () => {
      const next = mode() === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try { localStorage.setItem("ccl-theme", next); } catch (e) { /* private browsing; we tried */ }
      syncSwitch();
    });
    dark.addEventListener("change", syncSwitch);
    const themeWatch = new MutationObserver(syncSwitch);
    themeWatch.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    syncSwitch();
  }

  /* ---------- photos ----------
     Anything marked data-photo="key" gets swapped for the photo in LAB.photos[key],
     if there is one. No photo yet? The drawing stays. */
  document.querySelectorAll("[data-photo]").forEach(el => {
    const src = (LAB.photos || {})[el.dataset.photo];
    if (!src) return;
    const img = document.createElement("img");
    img.src = src;
    img.alt = el.dataset.alt || "";
    img.className = el.dataset.cls || "";
    img.loading = "lazy";
    el.replaceWith(img);
  });
  const p = LAB.photos || {};
  if (p.uf && p.fixel && p.mbi) document.querySelectorAll(".photo-note").forEach(n => n.remove());

  /* ---------- footer ---------- */
  const foot = $("#site-footer");
  if (foot) {
    foot.className = "site-foot";
    foot.innerHTML = `<div class="wrap">
      <div class="foot-grid">
        <div>
          <img src="assets/logo-full-light.png" alt="Clinical Connectomics Lab logo" width="170" height="119">
          <p>Enrique Martinez' Clinical Connectomics Laboratory at the Norman Fixel Institute for Neurological Diseases, University of Florida College of Medicine.</p>
        </div>
        <div>
          <h3>Find us</h3>
          <p>Norman Fixel Institute for Neurological Diseases<br>3009 SW Williston Rd<br>Gainesville, FL 32608</p>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li><a href="mailto:martineznuneza@ufl.edu">martineznuneza@ufl.edu</a></li>
            <li>(352) 294-5400</li>
            <li><a href="join.html">Join the lab</a></li>
            <li><a href="https://neurology.ufl.edu/profile/martinez-nunez-alfonso/">UF faculty profile</a></li>
          </ul>
        </div>
      </div>
      <div class="foot-legal">
        <span>&copy; 2026 Clinical Connectomics Lab, University of Florida</span>
        <span>Hand-built in plain HTML. Hubs and modules included.</span>
      </div>
    </div>`;
  }

  /* ---------- small helpers for the network drawings ---------- */
  // A seeded random generator, so the decorative networks look the same on every visit.
  const rng = seed => () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const NS = "http://www.w3.org/2000/svg";
  const COLORS = ["#21789C", "#458BD9", "#21789C", "#458BD9", "#EBB10B", "#D82424", "#7FA463"];

  // Decorative network in the title band of inner pages: <svg class="deco" data-net="seed">
  document.querySelectorAll("svg.deco[data-net]").forEach(svg => {
    const r = rng(+svg.dataset.net || 7);
    const nodes = Array.from({ length: 18 }, () => {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 170;
      return [250 + Math.cos(a) * d * 1.15, 200 + Math.sin(a) * d * .95];
    });
    let html = "";
    const seen = new Set();
    nodes.forEach((p, i) => {
      nodes.map((q, j) => [j, Math.hypot(p[0] - q[0], p[1] - q[1])])
        .sort((a, b) => a[1] - b[1]).slice(1, 4)
        .forEach(([j]) => {
          const key = Math.min(i, j) + "-" + Math.max(i, j);
          if (seen.has(key)) return;
          seen.add(key);
          html += `<line class="ed" x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${nodes[j][0].toFixed(1)}" y2="${nodes[j][1].toFixed(1)}"/>`;
        });
    });
    nodes.forEach((p, i) => {
      const big = i % 6 === 0;
      html += `<circle class="nd" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${big ? 9 : 5 + r() * 2.5}" fill="${COLORS[i % COLORS.length]}"/>`;
    });
    svg.innerHTML = html;
  });

  // Little white dots that travel along the edges, like signals hopping between regions.
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("svg[data-pulse]").forEach(svg => {
    const lines = [...svg.querySelectorAll("line.ed")];
    if (!lines.length || still) return;
    const count = Math.min(+svg.dataset.pulse || 6, lines.length);
    const pick = p => {
      const l = lines[Math.floor(Math.random() * lines.length)];
      const g = k => +l.getAttribute(k);
      p.a = [g("x1"), g("y1")]; p.b = [g("x2"), g("y2")];
      if (Math.random() < .5) [p.a, p.b] = [p.b, p.a];
      p.t = 0; p.v = .005 + Math.random() * .007;
    };
    const dots = Array.from({ length: count }, () => {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("r", "3"); c.setAttribute("class", "pulse");
      svg.appendChild(c);
      const p = { c }; pick(p); p.t = Math.random(); return p;
    });
    let visible = false, running = false;
    const step = () => {
      if (!visible) { running = false; return; }
      for (const p of dots) {
        p.t += p.v;
        if (p.t >= 1) pick(p);
        p.c.setAttribute("cx", (p.a[0] + (p.b[0] - p.a[0]) * p.t).toFixed(1));
        p.c.setAttribute("cy", (p.a[1] + (p.b[1] - p.a[1]) * p.t).toFixed(1));
        p.c.setAttribute("opacity", Math.sin(Math.PI * p.t).toFixed(2));
      }
      requestAnimationFrame(step);
    };
    const pulseWatch = new IntersectionObserver(es => {
      visible = es[0].isIntersecting;
      if (visible && !running) { running = true; requestAnimationFrame(step); }
    });
    pulseWatch.observe(svg);
  });

  /* ---------- papers ---------- */
  const me = s => esc(s).replace(/Martinez-Nunez AE/g, "<b>Martinez-Nunez AE</b>");
  const paperHTML = p => `<li class="pub">
      <a class="pt" href="https://doi.org/${esc(p.doi)}">${esc(p.title)}</a>
      <div class="pa">${me(p.authors)}</div>
      <div class="pj"><i>${esc(p.journal)}</i>, ${esc(p.year)}</div>
      <div class="ptags">${(p.tags || []).map(t => `<span class="tag t-${esc(t)}">${esc(TAGS[t] || t)}</span>`).join("")}${p.featured ? '<span class="feat">Featured</span>' : ""}</div>
    </li>`;
  const byYear = list => [...list].sort((a, b) => b.year - a.year);

  // Full list with filters (publications page)
  const pubs = $("#pubs");
  if (pubs) {
    const chips = $("#pub-chips"), q = $("#pub-q"), count = $("#pub-count");
    let tag = "all";
    const used = Object.keys(TAGS).filter(k => LAB.papers.some(p => (p.tags || []).includes(k)));
    chips.innerHTML = [["all", "All"], ...used.map(k => [k, TAGS[k]])]
      .map(([k, label]) => `<button type="button" class="chip" data-tag="${k}" aria-pressed="${k === tag}">${label}</button>`).join("");
    const draw = () => {
      const term = (q.value || "").trim().toLowerCase();
      const list = byYear(LAB.papers).filter(p =>
        (tag === "all" || (p.tags || []).includes(tag)) &&
        (!term || `${p.title} ${p.authors} ${p.journal}`.toLowerCase().includes(term)));
      const years = [...new Set(list.map(p => p.year))];
      pubs.innerHTML = years.length
        ? years.map(y => `<section class="yr"><h2>${esc(y)}</h2><ol class="publist">${list.filter(p => p.year === y).map(paperHTML).join("")}</ol></section>`).join("")
        : `<p class="note">Nothing matches that search yet. Give us a year or two.</p>`;
      count.textContent = `${list.length} of ${LAB.papers.length} papers`;
    };
    chips.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      tag = b.dataset.tag;
      chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c === b)));
      draw();
    });
    q.addEventListener("input", draw);
    draw();
  }

  // Short lists: <ol data-papers="latest|featured|tagname" data-n="3">
  document.querySelectorAll("[data-papers]").forEach(el => {
    const k = el.dataset.papers, n = +el.dataset.n || 3;
    let list = byYear(LAB.papers);
    if (k === "featured") list = list.filter(p => p.featured);
    else if (k !== "latest") list = list.filter(p => (p.tags || []).includes(k));
    el.innerHTML = list.slice(0, n).map(paperHTML).join("") ||
      `<li class="note">Papers from this line of work are in preparation.</li>`;
  });

  /* ---------- news ---------- */
  const news = $("#news");
  if (news) {
    news.innerHTML = LAB.news.slice(0, +news.dataset.n || 6).map(n => `<li>
      <span class="nd-date">${esc(n.date)}</span>
      <span>${esc(n.text)}${n.link ? ` <a href="${esc(n.link)}">Read</a>` : ""}</span>
    </li>`).join("");
  }

  /* ---------- people ---------- */
  const face = p => p.photo
    ? `<img class="av" src="${esc(p.photo)}" alt="${esc(p.name)}">`
    : `<span class="av" style="background:${esc(p.color)}" aria-hidden="true">${esc(p.initials)}</span>`;
  const members = $("#members");
  if (members) members.innerHTML = LAB.members.map(p => `<article class="person">
      ${face(p)}<div><h3>${esc(p.name)}</h3><p class="role">${esc(p.role)}</p><p>${esc(p.bio)}</p></div>
    </article>`).join("");
  const faculty = $("#faculty");
  if (faculty) faculty.innerHTML = LAB.faculty.map(p => `<article class="person">
      ${face(p)}<div><h3>${esc(p.name)}</h3><p class="role">${esc(p.role)}</p><p>${esc(p.focus)}</p>
      <a href="${esc(p.link)}">Faculty profile</a></div>
    </article>`).join("");

  /* ---------- for whoever opens the console ---------- */
  console.log("%cClinical Connectomics Lab", "font:700 16px Montserrat,sans-serif;color:#21789C");
  console.log("You opened the console. That already puts you ahead of half the applicants.\n" +
    "Fair warning: this site was built by a neurologist, so the code has more hubs than strictly necessary\n" +
    "and at least one region with poor connectivity. Found a bug? Email martineznuneza@ufl.edu and consider it your interview.");
}
