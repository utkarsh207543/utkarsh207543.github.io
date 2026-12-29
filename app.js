(() => {
  "use strict";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function makeLink(href, label) {
    const a = el("a", "link-pill", label);
    a.href = href;
    if (href.startsWith("http")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function render(d) {
    document.getElementById("cv-name").textContent = d.name;
    document.getElementById("cv-headline").textContent = d.headline;
    document.getElementById("cv-summary").textContent = d.summary;

    document.getElementById("cv-links").replaceChildren(
      el("span", "link-pill", d.location),
      makeLink(`mailto:${d.public_links.email_primary}`, d.public_links.email_primary),
      makeLink(`mailto:${d.public_links.email_ieee}`, d.public_links.email_ieee),
      makeLink(d.public_links.linkedin, "LinkedIn"),
      makeLink(d.public_links.github, "GitHub")
    );

    document.getElementById("cv-memberships").replaceChildren(
      ...d.memberships.map((m) => el("span", "chip", m))
    );

    document.getElementById("education-list").replaceChildren(
      ...d.education.map((ed) => {
        const box = el("div", "item-box");
        const head = el("div", "item-header");
        head.append(el("span", "item-title", ed.degree), el("span", "item-meta", ed.duration));
        box.append(head, el("div", "item-sub", `${ed.institution} • ${ed.score}`));
        if (ed.details) box.append(el("div", "item-sub", ed.details));
        return box;
      })
    );

    document.getElementById("experience-list").replaceChildren(
      ...d.experience.map((ex) => {
        const box = el("div", "item-box");
        const head = el("div", "item-header");
        head.append(el("span", "item-title", ex.role), el("span", "item-meta", ex.duration));
        box.append(head, el("div", "item-sub", ex.org));
        if (ex.bullets && ex.bullets.length) {
          const ul = el("ul", "item-bullets");
          for (const b of ex.bullets) ul.appendChild(el("li", "", b));
          box.appendChild(ul);
        }
        return box;
      })
    );

    document.getElementById("publications-list").replaceChildren(
      ...d.publications.map((pub) => {
        const box = el("div", "item-box");
        box.append(el("div", "item-meta", pub.type), el("div", "item-sub", pub.citation));
        return box;
      })
    );

    document.getElementById("grants-list").replaceChildren(
      ...d.grants_and_awards.map((g) => {
        const box = el("div", "item-box");
        box.append(el("div", "item-title", g.title), el("div", "item-sub", g.subtitle));
        return box;
      })
    );

    document.getElementById("leadership-list").replaceChildren(
      ...d.leadership_and_training.map((l) => {
        const box = el("div", "item-box");
        box.append(el("div", "item-title", l.title), el("div", "item-sub", l.subtitle));
        return box;
      })
    );

    document.getElementById("skills-list").replaceChildren(
      ...d.skills.map((s) => {
        const box = el("div", "item-box");
        box.append(el("div", "item-title", s.category), el("div", "item-sub", s.items));
        return box;
      })
    );
  }

  async function init() {
    try {
      const res = await fetch("data/public.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      render(await res.json());
    } catch (err) {
      document.getElementById("cv-summary").textContent =
        "Unable to load resume data. Open via a local HTTP server (python -m http.server 8000) or GitHub Pages.";
      console.error(err);
    }
  }

  init();
})();
