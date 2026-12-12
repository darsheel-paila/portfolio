function escapeCardText(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function renderProjectCard(project, category) {
  const meta = [];
  if (project.status) {
    const active = /progress|ongoing|active/i.test(project.status) ? " doc-status--active" : "";
    meta.push(`<span class="doc-status${active}">${escapeCardText(project.status)}</span>`);
  }
  if (project.dates) meta.push(`<span>${escapeCardText(project.dates)}</span>`);

  const tags = (project.tags || [])
    .map((tag) => `<span class="doc-tag">${escapeCardText(tag)}</span>`)
    .join("");

  const thumb = project.image
    ? `<img src="${escapeCardText(project.image)}" alt="" loading="lazy">`
    : `<i class="fa-solid ${category.icon}" aria-hidden="true"></i>`;

  return `
    <article class="project-card">
      <a href="project.html?p=${project.id}" class="project-card-link">
        <div class="project-card-thumb${project.image ? "" : " project-card-thumb--empty"}">${thumb}</div>
        <div class="project-card-text">
          ${meta.length ? `<div class="doc-meta">${meta.join("")}</div>` : ""}
          <h4 class="project-card-title">${escapeCardText(project.title)}</h4>
          <p class="project-card-desc">${escapeCardText(project.summary)}</p>
          ${tags ? `<div class="doc-tags">${tags}</div>` : ""}
        </div>
        <span class="project-card-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
      </a>
    </article>
  `;
}

// One section per category (builds & research, art & games).
function renderProjectsGallery() {
  const list = document.querySelector(".projects-list");
  if (!list) return;

  list.innerHTML = PROJECT_CATEGORIES.map((category) => {
    const projects = getProjectsInCategory(category.id);
    if (!projects.length) return "";
    return `
      <section class="projects-group" id="${category.id}">
        <h3 class="projects-group-title">${escapeCardText(category.title)}</h3>
        <div class="projects-group-list">
          ${projects.map((project) => renderProjectCard(project, category)).join("")}
        </div>
      </section>
    `;
  }).join("");
}

renderProjectsGallery();
