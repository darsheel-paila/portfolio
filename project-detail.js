function getProjectSlug() {
  const params = new URLSearchParams(window.location.search);
  return params.get("p");
}

/* ---------- Text helpers ---------- */

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// **bold**, *italic*, and [links](url) inside otherwise plain text.
function formatInline(text) {
  return escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, url) => {
      const external = /^https?:/.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${url}"${external}>${label}</a>`;
    });
}

function renderParagraphs(text) {
  return String(text)
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => `<p>${formatInline(paragraph)}</p>`)
    .join("");
}

function slugify(text) {
  return (
    String(text)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "section"
  );
}

/* ---------- Blocks ---------- */

function renderCaption(caption) {
  return caption ? `<figcaption>${formatInline(caption)}</figcaption>` : "";
}

function renderFigure(item) {
  return `
    <figure class="doc-figure">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt || item.caption || "")}" loading="lazy" tabindex="0" data-zoomable>
      ${renderCaption(item.caption)}
    </figure>
  `;
}

// ratio sets the crop of every thumbnail, e.g. "3 / 4" for portrait photos.
function renderGallery(block) {
  const ratio = /^\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/.test(block.ratio || "") ? block.ratio : "";
  return `
    <div class="doc-gallery-wrap">
      <div class="doc-gallery${block.fit === "contain" ? " doc-gallery--contain" : ""}"${ratio ? ` style="--gallery-ratio: ${ratio}"` : ""}>
        ${block.gallery.map(renderFigure).join("")}
      </div>
      ${block.caption ? `<p class="doc-gallery-caption">${formatInline(block.caption)}</p>` : ""}
    </div>
  `;
}

// The first cell of each row is its label; the rest are values.
function renderTable(block) {
  const { head = [], rows = [] } = block.table;
  return `
    <figure class="doc-figure">
      <div class="doc-table-wrap">
        <table class="doc-table">
          ${head.length ? `<thead><tr>${head.map((cell) => `<th scope="col">${formatInline(cell)}</th>`).join("")}</tr></thead>` : ""}
          <tbody>
            ${rows
              .map(
                (row) =>
                  `<tr>${row
                    .map((cell, i) => (i === 0 ? `<th scope="row">${formatInline(cell)}</th>` : `<td>${formatInline(cell)}</td>`))
                    .join("")}</tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
      ${renderCaption(block.caption)}
    </figure>
  `;
}

function renderVideo(block) {
  const youtube = block.video.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  const media = youtube
    ? `<div class="doc-embed"><iframe src="https://www.youtube-nocookie.com/embed/${youtube[1]}" title="${escapeHtml(block.caption || "Video")}" loading="lazy" allowfullscreen></iframe></div>`
    : `<video src="${escapeHtml(block.video)}" controls preload="metadata"></video>`;
  return `<figure class="doc-figure">${media}${renderCaption(block.caption)}</figure>`;
}

function renderLog(entries) {
  return `
    <ol class="doc-log">
      ${entries
        .map(
          (entry) => `
        <li class="doc-log-entry">
          <div class="doc-log-date">${escapeHtml(entry.date || "")}</div>
          ${entry.title ? `<h4 class="doc-log-title">${formatInline(entry.title)}</h4>` : ""}
          ${renderBlocks([entry.text, ...(entry.blocks || [])])}
        </li>
      `
        )
        .join("")}
    </ol>
  `;
}

function renderBlock(block) {
  if (!block) return "";
  if (typeof block === "string") return renderParagraphs(block);
  if (block.subheading) return `<h3 class="doc-subheading">${formatInline(block.subheading)}</h3>`;
  if (block.image) return renderFigure(block);
  if (block.gallery) return renderGallery(block);
  if (block.table) return renderTable(block);
  if (block.video) return renderVideo(block);
  if (block.list) {
    const tag = block.ordered ? "ol" : "ul";
    return `<${tag} class="doc-list">${block.list.map((item) => `<li>${formatInline(item)}</li>`).join("")}</${tag}>`;
  }
  if (block.note) {
    return `
      <aside class="doc-note">
        ${block.label ? `<div class="doc-note-label">${escapeHtml(block.label)}</div>` : ""}
        ${renderParagraphs(block.note)}
      </aside>
    `;
  }
  if (block.specs) {
    return `
      <table class="doc-specs">
        <tbody>
          ${block.specs
            .map(([label, value]) => `<tr><th scope="row">${formatInline(label)}</th><td>${formatInline(value)}</td></tr>`)
            .join("")}
        </tbody>
      </table>
    `;
  }
  if (block.log) return renderLog(block.log);
  if (block.html) return block.html;
  return "";
}

function renderBlocks(blocks) {
  return blocks.map(renderBlock).join("");
}

/* ---------- Page ---------- */

function statusClass(status) {
  return /progress|ongoing|active/i.test(status) ? "doc-status doc-status--active" : "doc-status";
}

function renderProjectMeta(project) {
  const parts = [];
  if (project.status) parts.push(`<span class="${statusClass(project.status)}">${escapeHtml(project.status)}</span>`);
  if (project.dates) parts.push(`<span>${escapeHtml(project.dates)}</span>`);
  if (project.updated) parts.push(`<span>Updated ${escapeHtml(project.updated)}</span>`);
  return parts.length ? `<div class="doc-meta">${parts.join("")}</div>` : "";
}

function renderProjectTags(project) {
  if (!project.tags?.length) return "";
  return `<div class="doc-tags">${project.tags.map((tag) => `<span class="doc-tag">${escapeHtml(tag)}</span>`).join("")}</div>`;
}

function renderProjectPage(project) {
  document.title = `${project.title} - Darsheel Paila`;

  const titleText = document.getElementById("project-title-text");
  if (titleText) titleText.textContent = project.title;

  const usedIds = new Set();
  const sections = (project.sections || []).map((section) => {
    let id = slugify(section.heading);
    while (usedIds.has(id)) id += "-2";
    usedIds.add(id);
    return { id, heading: section.heading, blocks: section.blocks || [section.body] };
  });

  // A table of contents only earns its space on longer write-ups.
  const showToc = sections.length >= 3;
  const prev = getAdjacentProject(project.id, -1);
  const next = getAdjacentProject(project.id, 1);

  const doc = document.getElementById("project-doc");
  if (doc) {
    doc.innerHTML = `
      <header class="doc-hero${project.image ? "" : " doc-hero--text-only"}">
        ${
          project.image
            ? `<div class="doc-hero-media">
                <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.alt || project.title)}" tabindex="0" data-zoomable>
              </div>`
            : ""
        }
        <div class="doc-hero-text">
          ${renderProjectMeta(project)}
          <p class="project-lead">${formatInline(project.summary)}</p>
          ${renderProjectTags(project)}
          ${
            project.facts?.length
              ? `<dl class="doc-facts">${project.facts
                  .map(([label, value]) => `<dt>${escapeHtml(label)}</dt><dd>${formatInline(value)}</dd>`)
                  .join("")}</dl>`
              : ""
          }
        </div>
      </header>

      ${
        project.stats?.length
          ? `<div class="doc-stats">${project.stats
              .map(
                (stat) => `
              <div class="doc-stat">
                <span class="doc-stat-value">${escapeHtml(stat.value)}</span>
                <span class="doc-stat-label">${escapeHtml(stat.label)}</span>
              </div>
            `
              )
              .join("")}</div>`
          : ""
      }

      <div class="doc-body${showToc ? "" : " doc-body--no-toc"}">
        ${
          showToc
            ? `<nav class="doc-toc" aria-label="On this page">
                <div class="doc-toc-title">On this page</div>
                <ol>${sections.map((s) => `<li><a href="#${s.id}">${escapeHtml(s.heading)}</a></li>`).join("")}</ol>
              </nav>`
            : ""
        }
        <div class="doc-article">
          ${sections
            .map(
              (s) => `
            <section class="doc-section" id="${s.id}">
              <h2 class="doc-heading">${escapeHtml(s.heading)}</h2>
              ${renderBlocks(s.blocks)}
            </section>
          `
            )
            .join("")}
        </div>
      </div>

      <nav class="doc-pager" aria-label="More projects">
        <a class="doc-pager-prev" href="project.html?p=${prev.id}">
          <span class="doc-pager-label"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Previous</span>
          <span class="doc-pager-title">${escapeHtml(prev.title)}</span>
        </a>
        <a class="doc-pager-next" href="project.html?p=${next.id}">
          <span class="doc-pager-label">Next <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
          <span class="doc-pager-title">${escapeHtml(next.title)}</span>
        </a>
      </nav>
    `;
  }

  renderProjectDropdown(project.id);
  updateArrowLinks(project.id);
}

function renderProjectDropdown(currentId) {
  const dropdown = document.getElementById("project-dropdown");
  if (!dropdown) return;

  dropdown.innerHTML = PROJECT_CATEGORIES.map((category) => {
    const projects = getProjectsInCategory(category.id);
    if (!projects.length) return "";
    return `
      <li class="project-dropdown-label" role="presentation">${escapeHtml(category.title)}</li>
      ${projects
        .map(
          (p) => `
        <li>
          <a href="project.html?p=${p.id}" class="${p.id === currentId ? "is-current" : ""}">
            ${escapeHtml(p.title)}
          </a>
        </li>
      `
        )
        .join("")}
    `;
  }).join("");
}

function updateArrowLinks(currentId) {
  const prev = getAdjacentProject(currentId, -1);
  const next = getAdjacentProject(currentId, 1);
  const prevBtn = document.getElementById("prev-project");
  const nextBtn = document.getElementById("next-project");

  if (prevBtn && prev) {
    prevBtn.href = `project.html?p=${prev.id}`;
    prevBtn.setAttribute("aria-label", `Previous project: ${prev.title}`);
  }
  if (nextBtn && next) {
    nextBtn.href = `project.html?p=${next.id}`;
    nextBtn.setAttribute("aria-label", `Next project: ${next.title}`);
  }
}

function initProjectDropdown() {
  const toggle = document.getElementById("project-title-btn");
  const dropdown = document.getElementById("project-dropdown");
  if (!toggle || !dropdown) return;

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", isOpen);
    dropdown.hidden = !isOpen;
  });

  document.addEventListener("click", () => {
    dropdown.classList.remove("is-open");
    dropdown.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  });

  dropdown.addEventListener("click", (e) => e.stopPropagation());
}

function initProjectNavigation() {
  document.addEventListener("keydown", (e) => {
    // The image viewer uses the arrow keys while it is open.
    if (document.body.classList.contains("lightbox-open")) return;

    const slug = getProjectSlug();
    if (!slug) return;

    if (e.key === "ArrowLeft") {
      const prev = getAdjacentProject(slug, -1);
      if (prev) window.location.href = `project.html?p=${prev.id}`;
    } else if (e.key === "ArrowRight") {
      const next = getAdjacentProject(slug, 1);
      if (next) window.location.href = `project.html?p=${next.id}`;
    }
  });
}

// Highlights the table-of-contents entry for the section being read.
function initTocHighlight() {
  const links = [...document.querySelectorAll(".doc-toc a")];
  if (!links.length) return;

  const linkById = new Map(links.map((link) => [link.getAttribute("href").slice(1), link]));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.remove("is-current"));
        linkById.get(entry.target.id)?.classList.add("is-current");
      });
    },
    { rootMargin: "-20% 0px -70% 0px" }
  );

  document.querySelectorAll(".doc-section").forEach((section) => observer.observe(section));
}

// Click (or Enter on) any project image to view it full-screen.
function initLightbox() {
  const images = [...document.querySelectorAll("#project-doc img[data-zoomable]")];
  if (!images.length) return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image viewer");
  box.innerHTML = `
    <button type="button" class="lightbox-btn lightbox-close" aria-label="Close image"><i class="fa-solid fa-xmark"></i></button>
    <button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous image"><i class="fa-solid fa-chevron-left"></i></button>
    <figure class="lightbox-figure"><img alt=""><figcaption></figcaption></figure>
    <button type="button" class="lightbox-btn lightbox-next" aria-label="Next image"><i class="fa-solid fa-chevron-right"></i></button>
  `;
  document.body.appendChild(box);

  const viewImg = box.querySelector("img");
  const viewCaption = box.querySelector("figcaption");
  const single = images.length < 2;
  box.querySelector(".lightbox-prev").hidden = single;
  box.querySelector(".lightbox-next").hidden = single;

  let index = 0;
  let opener = null;

  function show(i) {
    index = (i + images.length) % images.length;
    const source = images[index];
    viewImg.src = source.currentSrc || source.src;
    viewImg.alt = source.alt;
    viewCaption.textContent =
      source.closest("figure")?.querySelector("figcaption")?.textContent ||
      source.closest(".doc-gallery-wrap")?.querySelector(".doc-gallery-caption")?.textContent ||
      "";
  }

  function open(i) {
    opener = images[i];
    show(i);
    box.hidden = false;
    document.body.classList.add("lightbox-open");
    box.querySelector(".lightbox-close").focus();
  }

  function close() {
    box.hidden = true;
    document.body.classList.remove("lightbox-open");
    opener?.focus();
  }

  images.forEach((image, i) => {
    image.addEventListener("click", () => open(i));
    image.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(i);
      }
    });
  });

  box.addEventListener("click", (e) => {
    if (e.target.closest(".lightbox-prev")) show(index - 1);
    else if (e.target.closest(".lightbox-next")) show(index + 1);
    else if (e.target !== viewImg) close();
  });

  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft" && !single) show(index - 1);
    else if (e.key === "ArrowRight" && !single) show(index + 1);
  });
}

// portfolio.js resets scroll on load, so links to a section are applied here.
function scrollToHashSection() {
  if (!window.location.hash) return;
  const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  if (target) requestAnimationFrame(() => target.scrollIntoView());
}

document.addEventListener("DOMContentLoaded", () => {
  initProjectPage();
});

function initProjectPage() {
  const slug = getProjectSlug();
  const project = getProjectById(slug);

  if (!project) {
    window.location.replace(`project.html?p=${getOrderedProjects()[0].id}`);
    return;
  }

  renderProjectPage(project);
  initProjectDropdown();
  initProjectNavigation();
  initTocHighlight();
  initLightbox();
  scrollToHashSection();
}
