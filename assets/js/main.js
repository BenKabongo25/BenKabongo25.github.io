/* ==========================================================================
   Moteur d'affichage du site (toutes les pages).
   Vous n'avez normalement PAS besoin de modifier ce fichier :
   - le contenu se trouve dans data/content.js ;
   - les textes de l'interface (boutons, titres) sont dans le dictionnaire UI ci-dessous.
   ========================================================================== */
(function () {
  "use strict";

  const S = window.SITE;
  const PAGE = document.body.dataset.page || "home";
  const $ = (sel) => document.querySelector(sel);

  if (!S) {
    document.body.insertAdjacentHTML("afterbegin",
      '<p style="margin:0;padding:14px 18px;background:#fde2e2;color:#7a1010;font:14px system-ui">' +
      "data/content.js could not be read: check for a missing comma or quotation mark.</p>");
    return;
  }

  /* ------------------------------------------------------------ Langue */
  const qs = new URLSearchParams(location.search).get("lang");
  let LANG = qs === "fr" || qs === "en" ? qs : localStorage.getItem("lang") === "fr" ? "fr" : "en";
  // Texte simple ou { en, fr }
  const L = (x) => (x == null ? "" : typeof x === "object" && !Array.isArray(x) ? (x[LANG] ?? x.en ?? "") : x);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (url) => (/^(mailto:|#)/.test(url) || !/^https?:/.test(url) ? "" : ' target="_blank" rel="noopener"');

  // Textes de l'interface
  const UI = {
    en: {
      nav: { home: "Home", publications: "Publications", datasets: "Datasets", thesis: "Thesis", experience: "Experience", education: "Education", talks: "Talks" },
      siteTitle: "PhD candidate, Sorbonne Université",
      about: "About", interests: "Research interests", projects: "Current projects", news: "News",
      showOlder: (n) => `Show ${n} older`, showLess: "Show less",
      contact: "Get in touch", copyEmail: "Copy email address", emailCopied: "Email address copied",
      selected: "Selected", all: "All", search: "Search publications", noMatch: "No publication matches your search.",
      pubCount: (n, y) => `${n} publications · ${y}`,
      types: { conference: "Conferences", journal: "Journals", workshop: "Workshops", preprint: "Preprints", national: "French-language venues" },
      inLang: { fr: "In French", en: "In English" },
      abstract: "Abstract", cite: "Cite", citeTitle: "Cite this paper", copyBib: "Copy BibTeX", bibCopied: "BibTeX copied", copyFail: "Select the text to copy it",
      linkLabels: { pdf: "PDF", arxiv: "arXiv", doi: "DOI", hal: "HAL", code: "Code", data: "Dataset", model: "Model", slides: "Slides", poster: "Poster", video: "Video", project: "Project", paper: "Paper", event: "Event" },
      enlarge: "Enlarge figure", close: "Close",
      datasetsIntro: "Datasets released with my work, hosted on Hugging Face.",
      relatedPaper: "Associated paper", openDataset: "Open on Hugging Face",
      thesisLabel: "PhD thesis", supervisors: "Supervisors", lab: "Laboratory", school: "Doctoral school", period: "Period",
      researchAxes: "Research axes", relatedPubs: "Related publications", viewTheses: "View on theses.fr",
      research: "Research experience", teaching: "Teaching", education: "Education", honors: "Honors & scholarships", talks: "Talks & presentations",
      lastUpdated: "Last updated", backToTop: "Back to top", switchLang: "Version française", darkMode: "Dark mode", lightMode: "Light mode",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    },
    fr: {
      nav: { home: "Accueil", publications: "Publications", datasets: "Données", thesis: "Thèse", experience: "Expérience", education: "Formation", talks: "Exposés" },
      siteTitle: "Doctorant, Sorbonne Université",
      about: "À propos", interests: "Thèmes de recherche", projects: "Projets en cours", news: "Actualités",
      showOlder: (n) => `Afficher ${n} de plus`, showLess: "Afficher moins",
      contact: "Me contacter", copyEmail: "Copier l'adresse e-mail", emailCopied: "Adresse e-mail copiée",
      selected: "Sélection", all: "Toutes", search: "Rechercher une publication", noMatch: "Aucune publication ne correspond à votre recherche.",
      pubCount: (n, y) => `${n} publications · ${y}`,
      types: { conference: "Conférences", journal: "Revues", workshop: "Ateliers", preprint: "Prépublications", national: "Conférences francophones" },
      inLang: { fr: "En français", en: "En anglais" },
      abstract: "Résumé", cite: "Citer", citeTitle: "Citer cet article", copyBib: "Copier le BibTeX", bibCopied: "BibTeX copié", copyFail: "Sélectionnez le texte pour le copier",
      linkLabels: { pdf: "PDF", arxiv: "arXiv", doi: "DOI", hal: "HAL", code: "Code", data: "Données", model: "Modèle", slides: "Diapositives", poster: "Poster", video: "Vidéo", project: "Projet", paper: "Article", event: "Événement" },
      enlarge: "Agrandir la figure", close: "Fermer",
      datasetsIntro: "Jeux de données publiés avec mes travaux, hébergés sur Hugging Face.",
      relatedPaper: "Article associé", openDataset: "Ouvrir sur Hugging Face",
      thesisLabel: "Thèse de doctorat", supervisors: "Direction", lab: "Laboratoire", school: "École doctorale", period: "Période",
      researchAxes: "Axes de recherche", relatedPubs: "Publications associées", viewTheses: "Voir sur theses.fr",
      research: "Expérience de recherche", teaching: "Enseignement", education: "Formation", honors: "Prix et bourses", talks: "Exposés et présentations",
      lastUpdated: "Dernière mise à jour", backToTop: "Haut de page", switchLang: "English version", darkMode: "Mode sombre", lightMode: "Mode clair",
      months: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
    },
  };
  let T = UI[LANG];

  /* ------------------------------------------------------------ Icônes */
  const ICONS = {
    github: { f: 1, d: "M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" },
    scholar: { f: 1, d: "M5.24 13.77 0 9.5 12 0l12 9.5-5.24 4.27A7.48 7.48 0 0 0 12 9.5a7.48 7.48 0 0 0-6.76 4.27ZM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z" },
    huggingface: { f: 1, eo: 1, d: "M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21ZM8.3 7.9a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Zm7.4 0a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM6.9 13.4a5.1 5.1 0 0 0 10.2 0Z" },
    linkedin: { f: 1, d: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" },
    x: { f: 1, d: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.25 6.93 6.06-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" },
    orcid: { f: 1, d: "M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24ZM8.06 17.6H6.6V7.73h1.46v9.87Zm-.73-11.2a.97.97 0 1 1 0-1.94.97.97 0 0 1 0 1.94Zm3.36 1.33h3.95c3.76 0 5.41 2.69 5.41 4.94 0 2.44-1.91 4.93-5.39 4.93h-3.97V7.73Zm1.46 1.31v7.25h2.32c3.3 0 4.06-2.5 4.06-3.62 0-1.83-1.17-3.63-4.13-3.63h-2.25Z" },
    hal: { d: "M7 3.5h7l4.5 4.5v12.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Zm6.5 0v5h5M9 13h6M9 16.5h4" },
    semanticscholar: { d: "M2.5 8.5 12 4l9.5 4.5L12 13 2.5 8.5Zm4 2v5c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-5" },
    thesis: { d: "M5 4.5h10.5a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2v-13Zm0 13a2 2 0 0 1 2-2h10.5M9 8.5h5" },
    dblp: { d: "M4 6.5h9l7 4v7H11l-7-4v-7Z" },
    arxiv: { d: "M5 4.5 19 19.5M19 4.5l-5.5 6M10.5 13.5 5 19.5" },
    pdf: { d: "M7 3.5h7l4.5 4.5v12.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Zm6.5 0v5h5" },
    paper: { d: "M7 3.5h7l4.5 4.5v12.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Zm6.5 0v5h5" },
    doi: { d: "M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" },
    event: { d: "M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4" },
    slides: { d: "M3.5 4.5h17M5 4.5v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-10M12 15.5v4M9 20.5l3-1 3 1" },
    poster: { d: "M5.5 3.5h13v17h-13zM8.5 7.5h7M8.5 11h7M8.5 14.5h4" },
    video: { d: "M3.5 6.5h12v11h-12zM15.5 10.5l5-3v9l-5-3" },
    project: { d: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm-8.5 8.5h17M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5s1.2-6.1 3.5-8.5Z" },
    database: { d: "M4.5 6c0-1.4 3.4-2.5 7.5-2.5s7.5 1.1 7.5 2.5-3.4 2.5-7.5 2.5S4.5 7.4 4.5 6Zm0 0v12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5V6M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" },
    model: { d: "M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5Zm0 9.5 8.5-5M12 12 3.5 7M12 12v9.5" },
    quote: { d: "M7 8.5c-1.7 0-2.5 1-2.5 2.5S5.3 13.5 7 13.5c0 2-1 3.5-2.5 4M15.5 8.5c-1.7 0-2.5 1-2.5 2.5s.8 2.5 2.5 2.5c0 2-1 3.5-2.5 4" },
    chevron: { d: "m6 9 6 6 6-6" },
    arrow: { d: "M7 17 17 7M9 7h8v8" },
    right: { d: "M5 12h14M13 6l6 6-6 6" },
    pin: { d: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
    mail: { d: "M3.5 5.5h17a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm-.6 1 9.1 6.6 9.1-6.6" },
    copy: { d: "M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4" },
    download: { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" },
    zoom: { d: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM20 20l-4.6-4.6M10.5 7.5v6M7.5 10.5h6" },
    close: { d: "M6 6l12 12M18 6 6 18" },
    moon: { d: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" },
    sun: { d: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" },
    trophy: { d: "M8 4.5h8v5a4 4 0 0 1-8 0v-5ZM8 6.5H4.5V8A3 3 0 0 0 8 11M16 6.5h3.5V8A3 3 0 0 1 16 11M12 13.5V17M8.5 20.5h7M9.5 17h5l.5 3.5H9l.5-3.5Z" },
    star: { d: "m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" },
    medal: { d: "M8 3.5h8l-2.5 6h-3L8 3.5ZM12 20.5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" },
    rec: { d: "M4 6.5h7v7H4zM13 6.5h7v3h-7zM13 11.5h7v3h-7zM4 17.5h16" },
    llm: { d: "M4.5 5.5h15v10h-8l-4 3.5v-3.5h-3zM8 9.5h8M8 12h5" },
    ir: { d: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM20 20l-4.6-4.6M7.5 10.5h6" },
    ml: { d: "M5 6.5a1.5 1.5 0 1 0 0-.01M5 17.5a1.5 1.5 0 1 0 0-.01M12 12a1.5 1.5 0 1 0 0-.01M19 6.5a1.5 1.5 0 1 0 0-.01M19 17.5a1.5 1.5 0 1 0 0-.01M6.3 7.3l4.4 3.9M6.3 16.7l4.4-3.9M13.3 11.2l4.4-3.9M13.3 12.8l4.4 3.9" },
  };
  const icon = (name) => {
    const i = ICONS[name] || ICONS.project;
    return i.f
      ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path style="fill:currentColor;stroke:none"${i.eo ? ' fill-rule="evenodd"' : ""} d="${i.d}"/></svg>`
      : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${i.d}"/></svg>`;
  };

  /* ------------------------------------------------------------ Outils */
  const fmtDate = (d) => {
    const [y, m, day] = String(d).split("-");
    if (!m) return y;
    return `${day ? +day + " " : ""}${T.months[+m - 1]} ${y}`;
  };
  const orgHTML = (org) => (Array.isArray(org) ? org : org ? [{ label: org }] : [])
    .map((o) => (o.url ? `<a href="${esc(o.url)}"${ext(o.url)}>${esc(L(o.label))}</a>` : esc(L(o.label)))).join('<span class="sep">·</span>');
  const PUBS = [...(S.publications || [])].sort((a, b) => b.year - a.year);
  const pubById = (id) => PUBS.find((p) => p.id === id);
  const ME = S.profile.name;
  const authorsHTML = (list) => list.map((a) => (a === ME ? `<span class="me">${esc(a)}</span>` : esc(a))).join(", ");
  const mainUrl = (p) => { const l = p.links || {}; return l.doi || l.arxiv || l.hal || l.pdf || ""; };
  const sec = (id, title, body, extra = "") =>
    `<section class="sec" id="${id}">${title ? `<div class="sec__head"><h2>${title}</h2>${extra}</div>` : ""}${body}</section>`;

  /* ------------------------------------------------------------ Profil (colonne) */
  const NAV = ["home", "publications", "datasets", "thesis", "experience", "education", "talks"];
  const FILE = { home: "index.html", publications: "publications.html", datasets: "datasets.html", thesis: "thesis.html", experience: "experience.html", education: "education.html", talks: "talks.html" };

  function renderProfile() {
    const P = S.profile;
    $("#profile").innerHTML = `
      <div class="profile__inner">
        <a class="profile__photo" href="index.html" aria-label="${esc(T.nav.home)}"><img src="${esc(P.photo)}" alt="${esc(P.name)}" width="168" height="168" /></a>
        <div class="profile__id">
          <p class="profile__name"><a href="index.html">${esc(P.name)}</a></p>
          <p class="profile__role">${esc(L(P.role))}</p>
          <p class="profile__aff">${(P.affiliation || []).map((a) => `<span><a href="${esc(a.url)}"${ext(a.url)}>${esc(L(a.label))}</a></span>`).join("")}</p>
          ${P.location ? `<p class="profile__loc">${icon("pin")}${esc(L(P.location))}</p>` : ""}
        </div>
        <div class="profile__actions">
          <a class="btn btn--solid" href="mailto:${esc(P.email)}">${icon("mail")}${esc(T.contact)}</a>
          <button class="btn btn--line btn--icon" type="button" id="copyEmail" title="${esc(T.copyEmail)}" aria-label="${esc(T.copyEmail)}">${icon("copy")}</button>
          ${P.cv ? `<a class="btn btn--line" href="${esc(P.cv)}"${ext(P.cv)}>${icon("download")}CV</a>` : ""}
        </div>
        <nav class="profile__links" aria-label="Links">
          ${(S.links || []).map((g) => `
            <div class="lgroup">
              <p class="lgroup__t">${esc(L(g.group))}</p>
              <ul>${g.items.map((l) => `<li><a href="${esc(l.url)}"${ext(l.url)} title="${esc(l.label)}">${icon(l.icon)}<span>${esc(l.label)}</span></a></li>`).join("")}</ul>
            </div>`).join("")}
        </nav>
      </div>`;
    $("#copyEmail").addEventListener("click", () => copy(P.email, T.emailCopied));
  }

  /* ------------------------------------------------------------ Barre de navigation */
  function renderTopbar() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    $("#topbar").innerHTML = `
      <nav class="tabs" aria-label="Pages">
        ${NAV.map((k) => `<a href="${FILE[k]}"${k === PAGE ? ' class="is-on" aria-current="page"' : ""}>${esc(T.nav[k])}</a>`).join("")}
      </nav>
      <div class="tools">
        <button class="tool tool--lang" type="button" id="langToggle" title="${esc(T.switchLang)}" aria-label="${esc(T.switchLang)}">${LANG === "en" ? "FR" : "EN"}</button>
        <button class="tool" type="button" id="themeToggle" title="${esc(dark ? T.lightMode : T.darkMode)}" aria-label="${esc(dark ? T.lightMode : T.darkMode)}">${icon(dark ? "sun" : "moon")}</button>
      </div>`;
    const on = $(".tabs .is-on");
    if (on) { const bar = on.parentElement; bar.scrollLeft = Math.max(0, on.offsetLeft - 24); }
    $("#langToggle").addEventListener("click", () => {
      LANG = LANG === "en" ? "fr" : "en";
      localStorage.setItem("lang", LANG);
      const u = new URL(location.href); u.searchParams.delete("lang"); history.replaceState(null, "", u);
      render();
    });
    $("#themeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      renderTopbar();
    });
  }

  /* ------------------------------------------------------------ Publications : composants */
  const LINKS = [["pdf", "pdf"], ["arxiv", "arxiv"], ["doi", "doi"], ["hal", "hal"], ["code", "github"], ["data", "huggingface"], ["model", "model"], ["slides", "slides"], ["poster", "poster"], ["video", "video"], ["project", "project"]];
  const linksHTML = (p) => {
    const l = p.links || {};
    const out = LINKS.filter(([k]) => l[k]).map(([k, ic]) => {
      const i = k === "data" && !/huggingface\.co/.test(l[k]) ? "database" : k === "code" && !/github\.com/.test(l[k]) ? "project" : ic;
      return `<a class="lnk${k === "code" || k === "data" ? " lnk--res" : ""}" href="${esc(l[k])}"${ext(l[k])}>${icon(i)}${T.linkLabels[k]}</a>`;
    });
    if (p.abstract) out.push(`<button class="lnk" type="button" data-abs aria-expanded="false">${icon("chevron")}${T.abstract}</button>`);
    out.push(`<button class="lnk" type="button" data-bib="${esc(p.id)}">${icon("quote")}${T.cite}</button>`);
    return `<div class="links">${out.join("")}</div>`;
  };
  const metaHTML = (p) =>
    `<span class="venue${p.type === "preprint" ? " venue--muted" : ""}">${p.venueUrl ? `<a href="${esc(p.venueUrl)}"${ext(p.venueUrl)}>${esc(p.venue)}</a>` : esc(p.venue)}</span>` +
    (p.award ? `<span class="award">${icon("trophy")}${esc(L(p.award))}</span>` : "") +
    (p.lang ? `<span class="badge">${esc(T.inLang[p.lang] || p.lang)}</span>` : "");
  const titleHTML = (p) => (mainUrl(p) ? `<a href="${esc(mainUrl(p))}"${ext(mainUrl(p))}>${esc(p.title)}</a>` : esc(p.title));
  const absHTML = (p) => (p.abstract ? `<div class="abstract"><div><p>${esc(p.abstract)}</p></div></div>` : "");
  const figHTML = (p) => (p.image ? `
    <figure class="fig">
      <button class="fig__btn" type="button" data-fig="${esc(p.id)}" aria-label="${esc(T.enlarge)}">
        <img src="${esc(p.image)}" alt="${esc(L(p.caption) || p.title)}" loading="lazy" />
        <span class="fig__zoom">${icon("zoom")}</span>
      </button>
    </figure>` : "");

  const paperHTML = (p, full) => `
    <article class="paper${p.image ? " paper--fig" : ""}" id="${esc(p.id)}">
      <div class="paper__body">
        <div class="paper__meta">${metaHTML(p)}<span class="paper__year">${p.year}</span></div>
        <h3 class="paper__title">${titleHTML(p)}</h3>
        <p class="authors">${authorsHTML(p.authors)}</p>
        ${full ? `<p class="paper__venue">${esc(p.venueFull || p.venue)}${p.location ? ", " + esc(p.location) : ""}${p.pages ? ", pp. " + esc(p.pages) : ""}</p>` : ""}
        ${p.summary ? `<p class="paper__summary">${esc(L(p.summary))}</p>` : ""}
        ${linksHTML(p)}
        ${absHTML(p)}
      </div>
      ${figHTML(p)}
    </article>`;

  /* ------------------------------------------------------------ Pages */
  const pages = {};

  pages.home = () => {
    let h = "";
    h += sec("about", "", `<h1 class="sr-only">${esc(ME)}</h1><div class="bio">${(S.about || []).map((p) => `<p>${L(p)}</p>`).join("")}</div>`);
    if ((S.interests || []).length) h += sec("interests", esc(T.interests), `<ul class="interests">${S.interests.map((i) => `<li>${icon(i.icon)}<span>${esc(L(i.label))}</span></li>`).join("")}</ul>`);
    if ((S.projects || []).length) h += sec("projects", esc(T.projects), `<div class="projects">${S.projects.map((p) => `
      <a class="project" href="${esc(p.url)}"${ext(p.url)}>
        <span class="project__org">${esc(L(p.org))}</span>
        <span class="project__t">${esc(L(p.title))}</span>
        <span class="project__d">${esc(L(p.text))}</span>
        <span class="project__go">${icon(/^https?:/.test(p.url) ? "arrow" : "right")}</span>
      </a>`).join("")}</div>`);
    if ((S.news || []).length) {
      const N = 5, extra = S.news.length - N;
      h += sec("news", esc(T.news), `<ol class="news" id="newsList">${S.news.map((n, i) => `
        <li${i >= N ? ' class="is-extra"' : ""}><time>${fmtDate(n.date)}</time><p>${L(n.text)}</p></li>`).join("")}</ol>
        ${extra > 0 ? `<button class="more" type="button" id="newsMore">${T.showOlder(extra)}</button>` : ""}`);
    }
    return h;
  };
  pages.home.after = () => {
    const b = $("#newsMore"); if (!b) return;
    const extra = S.news.length - 5;
    b.addEventListener("click", () => { const o = $("#newsList").classList.toggle("is-open"); b.textContent = o ? T.showLess : T.showOlder(extra); });
  };

  let pubView = null;
  pages.publications = () => {
    const years = PUBS.map((p) => p.year);
    const yr = Math.min(...years) === Math.max(...years) ? years[0] : `${Math.min(...years)}–${Math.max(...years)}`;
    const types = Object.keys(T.types).filter((t) => PUBS.some((p) => p.type === t));
    return sec("pubs", esc(T.nav.publications), `
      <div class="seg" role="tablist">
        <button class="seg__btn" type="button" role="tab" data-view="selected">${T.selected}</button>
        <button class="seg__btn" type="button" role="tab" data-view="all">${T.all}</button>
      </div>
      <div id="pubSelected" class="papers">${PUBS.filter((p) => p.selected).map((p) => paperHTML(p, false)).join("")}</div>
      <div id="pubAll" hidden>
        <div class="filters">
          <div class="chips" id="pubFilters">
            <button class="chip is-on" type="button" data-type="all">${T.all}<span>${PUBS.length}</span></button>
            ${types.map((t) => `<button class="chip" type="button" data-type="${t}">${T.types[t]}<span>${PUBS.filter((p) => p.type === t).length}</span></button>`).join("")}
          </div>
          <label class="search">${icon("ir")}<input type="search" id="pubSearch" placeholder="${esc(T.search)}" aria-label="${esc(T.search)}" /></label>
        </div>
        <div id="pubList"></div>
      </div>`, `<p class="sec__meta">${T.pubCount(PUBS.length, yr)}</p>`);
  };
  pages.publications.after = () => {
    let fType = "all", fQ = "";
    const renderAll = () => {
      const q = fQ.trim().toLowerCase();
      const list = PUBS.filter((p) => (fType === "all" || p.type === fType) &&
        (!q || [p.title, p.venue, p.venueFull, p.authors.join(" "), L(p.summary), p.year].join(" ").toLowerCase().includes(q)));
      if (!list.length) { $("#pubList").innerHTML = `<p class="empty">${T.noMatch}</p>`; return; }
      const g = {}; list.forEach((p) => (g[p.year] = g[p.year] || []).push(p));
      $("#pubList").innerHTML = Object.keys(g).sort((a, b) => b - a).map((y) =>
        `<div class="ygroup"><h3 class="ygroup__y">${y}</h3><div class="papers">${g[y].map((p) => paperHTML(p, true)).join("")}</div></div>`).join("");
    };
    const setView = (v) => {
      pubView = v;
      document.querySelectorAll(".seg__btn").forEach((b) => { const on = b.dataset.view === v; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
      $("#pubSelected").hidden = v !== "selected";
      $("#pubAll").hidden = v !== "all";
      // Les identifiants doivent être uniques : on ne garde la liste complète que si elle est affichée.
      if (v === "all") renderAll(); else $("#pubList").innerHTML = "";
    };
    // Un lien vers un article non sélectionné ouvre directement « All ».
    const target = decodeURIComponent(location.hash.slice(1));
    const tp = target && pubById(target);
    setView(pubView || (tp && !tp.selected ? "all" : "selected"));
    if (tp) setTimeout(() => { const el = document.getElementById(target); if (el) { el.scrollIntoView({ block: "start" }); el.classList.add("is-target"); } }, 50);
    document.querySelectorAll(".seg__btn").forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));
    $("#pubFilters").addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      fType = b.dataset.type;
      document.querySelectorAll("#pubFilters .chip").forEach((c) => c.classList.toggle("is-on", c === b));
      renderAll();
    });
    $("#pubSearch").addEventListener("input", (e) => { fQ = e.target.value; renderAll(); });
  };

  pages.datasets = () => sec("data", esc(T.nav.datasets), `
    <p class="lead">${T.datasetsIntro}</p>
    <div class="datasets">${(S.datasets || []).map((d) => {
      const p = d.paper && pubById(d.paper);
      return `
      <article class="dataset">
        <div class="dataset__head">
          <span class="dataset__icon">${icon(/huggingface\.co/.test(d.url) ? "huggingface" : "database")}</span>
          <div>
            <h3 class="dataset__name">${esc(L(d.name))}</h3>
            <p class="dataset__id">${esc(d.title)}</p>
          </div>
        </div>
        <p class="dataset__text">${L(d.text)}</p>
        ${(d.facts || []).length ? `<ul class="facts">${d.facts.map((f) => `<li>${esc(L(f))}</li>`).join("")}</ul>` : ""}
        ${p ? `<div class="dataset__paper"><span class="label">${T.relatedPaper}</span>
          <a href="publications.html#${esc(p.id)}">${esc(p.title)}</a>
          <span class="dataset__venue">${esc(p.venue)}</span></div>` : ""}
        <div class="links"><a class="lnk lnk--res" href="${esc(d.url)}"${ext(d.url)}>${icon("huggingface")}${T.openDataset}</a></div>
      </article>`;
    }).join("")}</div>`);

  pages.thesis = () => {
    const t = S.thesis; if (!t) return "";
    const people = (t.supervisors || []).map((s) => (s.url ? `<a href="${esc(s.url)}"${ext(s.url)}>${esc(L(s.label))}</a>` : esc(L(s.label)))).join(LANG === "fr" ? " et " : " and ");
    const link = (o) => (o ? (o.url ? `<a href="${esc(o.url)}"${ext(o.url)}>${esc(L(o.label))}</a>` : esc(L(o.label))) : "");
    return sec("thesis", "", `
      <header class="thesis-head">
        <p class="kicker">${T.thesisLabel} · <span class="status">${esc(L(t.status))}</span></p>
        <h1 class="thesis-head__t">${esc(LANG === "fr" && t.titleFr ? t.titleFr : t.title)}</h1>
        <p class="thesis-head__alt" lang="${LANG === "fr" ? "en" : "fr"}">${esc(LANG === "fr" ? t.title : t.titleFr)}</p>
        <dl class="facts-grid">
          <div><dt>${T.supervisors}</dt><dd>${people}</dd></div>
          <div><dt>${T.lab}</dt><dd>${link(t.lab)}</dd></div>
          <div><dt>${T.school}</dt><dd>${link(t.school)}</dd></div>
          <div><dt>${T.period}</dt><dd>${esc(t.period)}</dd></div>
        </dl>
      </header>
      <div class="bio thesis-intro">${(t.intro || []).map((p) => `<p>${L(p)}</p>`).join("")}</div>
      <h2 class="h2">${T.researchAxes}</h2>
      <ol class="axes">${(t.axes || []).map((a, i) => `
        <li class="axis">
          <span class="axis__n">${String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 class="axis__t">${esc(L(a.title))}${a.note ? ` <span class="badge">${esc(L(a.note))}</span>` : ""}</h3>
            <p class="axis__d">${L(a.text)}</p>
            ${(a.papers || []).length ? `<ul class="axis__pubs">${a.papers.map(pubById).filter(Boolean).map((p) =>
              `<li><a href="publications.html#${esc(p.id)}">${esc(p.title)}</a><span>${esc(p.venue)}</span></li>`).join("")}</ul>` : ""}
          </div>
        </li>`).join("")}</ol>
      ${t.evaluation ? `<p class="callout">${L(t.evaluation)}</p>` : ""}
      ${t.url ? `<a class="btn btn--line" href="${esc(t.url)}"${ext(t.url)}>${T.viewTheses}${icon("arrow")}</a>` : ""}`);
  };

  const tlHTML = (list) => `<ol class="tl">${list.map((x) => `
    <li${x.highlight ? ' class="tl--hl"' : ""}>
      <span class="tl__period">${esc(L(x.period))}</span>
      <h3 class="tl__title">${esc(L(x.title))}</h3>
      <p class="tl__org">${orgHTML(x.org)}</p>
      ${L(x.text) ? `<p class="tl__text">${L(x.text)}</p>` : ""}
      ${(x.tags || []).length ? `<ul class="tags">${x.tags.map((t) => `<li>${esc(L(t))}</li>`).join("")}</ul>` : ""}
    </li>`).join("")}</ol>`;

  pages.experience = () => {
    let h = "";
    if ((S.experience || []).length) h += sec("research", esc(T.research), tlHTML(S.experience));
    if ((S.teaching || []).length) h += sec("teaching", esc(T.teaching), `<ol class="tl">${S.teaching.map((t) => `
      <li>
        <span class="tl__period">${esc(L(t.period))}</span>
        <h3 class="tl__title">${esc(L(t.title))}</h3>
        <p class="tl__org">${orgHTML(t.org)}</p>
        <ul class="bullets">${(t.items || []).map((x) => `<li>${L(x)}</li>`).join("")}</ul>
      </li>`).join("")}</ol>`);
    return h;
  };

  pages.education = () => {
    let h = "";
    if ((S.education || []).length) h += sec("education", esc(T.education), tlHTML(S.education));
    if ((S.honors || []).length) h += sec("honors", esc(T.honors), `<ul class="honors">${S.honors.map((x) => `
      <li>
        <div class="honor__top"><span class="honor__icon">${icon(x.icon || "star")}</span><span class="honor__year">${esc(x.year)}</span></div>
        <h3>${esc(L(x.title))}</h3>
        <p class="honor__org">${orgHTML(x.org)}</p>
        ${L(x.text) ? `<p class="honor__text">${L(x.text)}</p>` : ""}
      </li>`).join("")}</ul>`);
    return h;
  };

  pages.talks = () => sec("talks", esc(T.talks), `<ol class="talks">${(S.talks || []).map((t) => {
    const l = t.links || {};
    const links = ["slides", "paper", "event"].filter((k) => l[k]).map((k) =>
      `<a class="lnk" href="${esc(l[k])}"${ext(l[k])}>${icon(k === "slides" ? "slides" : k)}${T.linkLabels[k]}</a>`).join("");
    const photos = (t.photos || []).map((ph) =>
      `<button class="photo" type="button" data-photo="${esc(ph.src)}" data-alt="${esc(L(ph.alt))}" data-ctx="${esc(L(t.where))}" aria-label="${esc(L(ph.alt) || T.enlarge)}"><img src="${esc(ph.src)}" alt="${esc(L(ph.alt))}" loading="lazy" /></button>`).join("");
    return `<li><time>${fmtDate(t.date)}</time><div>
      <p class="talk__t">${esc(L(t.title))}</p><p class="talk__w">${esc(L(t.where))}</p>
      ${links ? `<div class="links">${links}</div>` : ""}
      ${photos ? `<div class="photos">${photos}</div>` : ""}</div></li>`;
  }).join("")}</ol>`);

  /* ------------------------------------------------------------ Interactions communes */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-abs]");
    if (a) { const box = a.closest(".paper__body").querySelector(".abstract"); a.setAttribute("aria-expanded", box.classList.toggle("is-open")); return; }
    const b = e.target.closest("[data-bib]");
    if (b) { const p = pubById(b.dataset.bib); if (p) { $("#bibTitle").textContent = T.citeTitle; $("#bibCopy").textContent = T.copyBib; $("#bibCode").textContent = toBib(p); $("#bibModal").showModal(); } return; }
    const ph = e.target.closest("[data-photo]");
    if (ph) {
      $("#figImg").src = ph.dataset.photo; $("#figImg").alt = ph.dataset.alt;
      $("#figCap").innerHTML = `${esc(ph.dataset.alt)}<span>${esc(ph.dataset.ctx)}</span>`;
      $("#figModal").classList.add("is-photo"); $("#figModal").showModal(); return;
    }
    const f = e.target.closest("[data-fig]");
    if (f) {
      const p = pubById(f.dataset.fig); if (!p) return;
      $("#figImg").src = p.image; $("#figImg").alt = L(p.caption) || p.title;
      $("#figCap").innerHTML = `${esc(L(p.caption))}<span>${esc(p.title)} · ${esc(p.venue)}</span>`;
      $("#figModal").classList.remove("is-photo"); $("#figModal").showModal();
    }
  });
  ["bibModal", "figModal"].forEach((id) => {
    const m = document.getElementById(id);
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) m.close(); });
  });
  $("#bibCopy").addEventListener("click", () => copy($("#bibCode").textContent, T.bibCopied));

  const toBib = (p) => {
    const l = p.links || {};
    const f = [["title", `{${p.title}}`], ["author", p.authors.join(" and ")]];
    if (p.bibtype === "misc" && l.arxiv) { const id = l.arxiv.split("/abs/")[1]; f.push(["journal", `arXiv preprint arXiv:${id}`], ["eprint", id], ["archivePrefix", "arXiv"]); }
    else if (p.bibtype === "article") f.push(["journal", p.venueFull || p.venue]);
    else f.push(["booktitle", p.venueFull || p.venue]);
    f.push(["year", String(p.year)]);
    if (p.pages) f.push(["pages", p.pages.replace("–", "--")]);
    if (p.location) f.push(["address", p.location]);
    if (p.publisher) f.push(["publisher", p.publisher]);
    if (l.doi) f.push(["doi", l.doi.replace(/^https?:\/\/doi\.org\//, "")]);
    const url = l.doi || l.arxiv || l.hal; if (url) f.push(["url", url]);
    const w = Math.max(...f.map(([k]) => k.length));
    return `@${p.bibtype || "inproceedings"}{${p.id},\n` + f.map(([k, v]) => `  ${k.padEnd(w)} = {${v}}`).join(",\n") + "\n}";
  };

  let tT;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("is-on"); clearTimeout(tT); tT = setTimeout(() => t.classList.remove("is-on"), 2000); }
  async function copy(text, msg) { try { await navigator.clipboard.writeText(text); toast(msg); } catch { toast(T.copyFail); } }

  // Suit le thème du système tant que l'utilisateur n'a rien choisi.
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (localStorage.getItem("theme")) return;
    document.documentElement.setAttribute("data-theme", e.matches ? "dark" : "light");
    renderTopbar();
  });

  /* ------------------------------------------------------------ Rendu */
  function render() {
    T = UI[LANG];
    document.documentElement.lang = LANG;
    document.title = PAGE === "home" ? `${ME} — ${T.siteTitle}` : `${T.nav[PAGE]} — ${ME}`;
    renderProfile();
    renderTopbar();
    $("#main").innerHTML = (pages[PAGE] || pages.home)();
    if (pages[PAGE] && pages[PAGE].after) pages[PAGE].after();
    $("#footer").innerHTML = `<p>© ${new Date().getFullYear()} ${esc(ME)}${S.updated ? ` · ${T.lastUpdated} : ${esc(L(S.updated))}`.replace(" : ", LANG === "fr" ? " : " : ": ") : ""}</p>
      <a href="#top" class="footer__top">${T.backToTop} ↑</a>`;
    $("#figModal [data-close]").setAttribute("aria-label", T.close);
    $("#bibModal [data-close]").setAttribute("aria-label", T.close);
  }
  render();
})();
