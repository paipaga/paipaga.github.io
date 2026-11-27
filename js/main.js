/* =====================================================================
   PAGE LOGIC
   Renders the content from content.js and wires up the interactions.
   You shouldn't need to edit this file to change what the site says.
   ===================================================================== */

(() => {
  const { skills, languages, projects, experience, focus, links } = window.SITE;

  /* ---------- helpers ---------- */
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const tagList = tags => tags.map(t => `<li>${esc(t)}</li>`).join("");


  /* ---------- skills ticker + about boxes ---------- */
  const tickerRun = skills.map(s => `<span>${esc(s)}</span><b>✦</b>`).join("");
  $("#ticker").innerHTML = tickerRun + tickerRun;   // doubled so the loop is seamless

  $("#skills").innerHTML = skills.map(s => `<li>${esc(s)}</li>`).join("");
  $("#langs").innerHTML = languages
    .map(([l, lvl]) => `<li><b>${esc(l)}</b><span>${esc(lvl)}</span></li>`).join("");


  /* ---------- work: project cards with image galleries ---------- */
  $("#pcount").textContent = `[${pad(projects.length)}]`;

  const media = (p, i) => {
    if (!p.images || !p.images.length) {
      return `<div class="media empty"><span>${esc(p.t)}</span><small>screenshots coming soon</small></div>`;
    }
    const multi = p.images.length > 1;
    return `
      <div class="media">
        <button class="media-open" data-p="${i}" aria-label="Enlarge image of ${esc(p.t)}">
          <img src="${esc(p.images[0])}" alt="${esc(p.t)} screenshot 1" loading="lazy">
        </button>
        ${multi ? `
          <button class="g-btn prev" data-p="${i}" data-step="-1" aria-label="Previous image">←</button>
          <button class="g-btn next" data-p="${i}" data-step="1" aria-label="Next image">→</button>
          <span class="g-count"><span class="g-cur">1</span>/${p.images.length}</span>` : ""}
      </div>`;
  };

  $("#projects").innerHTML = projects.map((p, i) => `
    <article class="card rv" data-p="${i}">
      ${media(p, i)}
      <div class="card-body">
        <p class="card-sub"><span>${pad(i + 1)}</span>${esc(p.sub)}</p>
        <h3>${esc(p.t)}</h3>
        <p class="card-desc">${esc(p.d)}</p>
        <ul class="tags">${tagList(p.tags)}</ul>
        <a class="card-link" href="${esc(p.url)}" target="_blank" rel="noopener">View on GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </article>`).join("");

  // current image index per project
  const current = projects.map(() => 0);

  const setCardImage = (pi, idx) => {
    const imgs = projects[pi].images;
    current[pi] = (idx + imgs.length) % imgs.length;
    const card = document.querySelector(`.card[data-p="${pi}"]`);
    const img = card.querySelector(".media img");
    img.src = imgs[current[pi]];
    img.alt = `${projects[pi].t} screenshot ${current[pi] + 1}`;
    const cur = card.querySelector(".g-cur");
    if (cur) cur.textContent = current[pi] + 1;
  };

  $$(".g-btn").forEach(b => b.addEventListener("click", () =>
    setCardImage(+b.dataset.p, current[+b.dataset.p] + +b.dataset.step)));


  /* ---------- lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  let lbProject = 0;

  const showLightbox = () => {
    const p = projects[lbProject], i = current[lbProject];
    lbImg.src = p.images[i];
    lbImg.alt = `${p.t} screenshot ${i + 1}`;
    lbCap.textContent = `${p.t} — ${i + 1} / ${p.images.length}`;
    const multi = p.images.length > 1;
    $("#lbPrev").hidden = $("#lbNext").hidden = !multi;
  };
  const stepLightbox = step => {
    if (projects[lbProject].images.length < 2) return;
    setCardImage(lbProject, current[lbProject] + step);
    showLightbox();
  };

  $$(".media-open").forEach(b => b.addEventListener("click", () => {
    lbProject = +b.dataset.p;
    showLightbox();
    lb.showModal();
  }));
  $("#lbClose").addEventListener("click", () => lb.close());
  $("#lbPrev").addEventListener("click", () => stepLightbox(-1));
  $("#lbNext").addEventListener("click", () => stepLightbox(1));
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });   // click on backdrop
  lb.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });


  /* ---------- experience timeline ---------- */
  const person = p => p.url
    ? `<li><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.name)} <span aria-hidden="true">↗</span></a></li>`
    : `<li><span>${esc(p.name)}</span></li>`;

  const thanks = t => !t ? "" : `
    <aside class="thanks">
      <p class="thanks-label"><span aria-hidden="true">♥</span> ${esc(t.title || "Thanks to the team")}</p>
      ${t.note ? `<p class="thanks-note">${esc(t.note)}</p>` : ""}
      ${t.people && t.people.length ? `<ul class="thanks-people">${t.people.map(person).join("")}</ul>` : ""}
    </aside>`;

  $("#timeline").innerHTML = experience.map(e => `
    <li class="tl rv">
      <div class="tl-when">${esc(e.when)}</div>
      <div class="tl-body">
        <p class="tl-kind">${esc(e.kind)}</p>
        <h3>${esc(e.t)}${e.badge ? ` <span class="sticker">${esc(e.badge[0])} ${esc(e.badge[1])}</span>` : ""}</h3>
        <p class="tl-org">${esc(e.org)}</p>
        <p class="tl-desc">${esc(e.d)}</p>
        <ul class="tags">${tagList(e.tags)}</ul>
        ${thanks(e.team)}
      </div>
    </li>`).join("");


  /* ---------- focus ---------- */
  $("#focusGrid").innerHTML = focus.map((f, i) => `
    <div class="focus-item rv">
      <div class="focus-top">
        <span class="focus-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f.i}</svg></span>
        <span class="focus-n">${pad(i + 1)}</span>
      </div>
      <h3>${esc(f.t)}</h3>
      <p>${esc(f.d)}</p>
      <span class="focus-st">${esc(f.st)}</span>
    </div>`).join("");


  /* ---------- contact links ---------- */
  $("#links").innerHTML = links.map(l => {
    const external = l.h.startsWith("http");
    return `
    <a class="lk" href="${esc(l.h)}"${external ? ' target="_blank" rel="noopener"' : ""}>
      <span class="lk-k">${esc(l.k)}</span>
      <span class="lk-v">${esc(l.v)}</span>
      <span class="lk-a" aria-hidden="true">↗</span>
    </a>`;
  }).join("");

  /* Email: mailto only works if the visitor has a mail app set up, so the
     click also copies the address and shows a "Copied" confirmation. */
  $$('.lk[href^="mailto:"]').forEach(a => {
    a.addEventListener("click", () => {
      const address = a.getAttribute("href").replace(/^mailto:/, "");
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(address).then(() => {
        const arrow = a.querySelector(".lk-a");
        a.classList.add("copied");
        arrow.textContent = "Copied ✓";
        clearTimeout(a._t);
        a._t = setTimeout(() => { a.classList.remove("copied"); arrow.textContent = "↗"; }, 2200);
      }).catch(() => {});
    });
  });


  /* ---------- header: border on scroll + mobile menu ---------- */
  const header = $("#top"), nav = $("#nav"), menuBtn = $("#menuBtn");

  const onScroll = () => header.classList.toggle("scrolled", scrollY > 20);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setMenu = open => {
    header.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
  };
  menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("open")));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });


  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.1 });
  $$(".rv").forEach(el => io.observe(el));
})();
