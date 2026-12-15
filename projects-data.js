/*
  Project registry. Each project lives in its own file in content/ and
  registers itself with defineProject({...}). To add a project, create
  content/<name>.js and add a <script> tag for it in projects.html and
  project.html. Projects appear in the order the script tags are listed.

  Project fields
    id        used in the URL: project.html?p=<id>
    title, summary
    category  "builds" (default) or "art-games"; see PROJECT_CATEGORIES below
    image, alt  cover image (optional; a placeholder icon is shown without one)
    status    "In progress" or "Completed"          (optional)
    dates     e.g. "Apr 2026 – present"             (optional)
    updated   e.g. "Dec 2026"                       (optional)
    tags      ["Robotics", "CAD"]                   (optional)
    facts     [["Role", "Founding engineer"], ...]  (optional)
    stats     [{ value: "$95", label: "prototype cost" }, ...]  (optional)
    sections  [{ heading: "Overview", blocks: [ ...blocks ] }, ...]

  Blocks (anything inside a section's blocks array)
    `Text`                      Paragraphs; leave a blank line between them.
                                Supports **bold**, *italic*, [links](https://...).
    { subheading: "..." }
    { image: "images/x.jpg", alt: "...", caption: "..." }
    { gallery: [{ image, alt, caption }, ...], caption: "...", ratio: "3 / 4" }
                                ratio is the thumbnail crop (default "4 / 3";
                                use "3 / 4" for portrait photos). Add
                                fit: "contain" to show CAD renders and
                                diagrams whole instead of cropping them.
    { video: "images/x.mp4" or a YouTube link, caption: "..." }
    { list: ["...", "..."], ordered: true }
    { note: "...", label: "Lesson learned" }
    { specs: [["Mass", "2.4 kg"], ...] }
    { table: { head: ["Model", "RMSE"], rows: [["FFN", "292"], ...] }, caption: "..." }
    { log: [{ date: "Apr 2026", title: "...", text: `...`, blocks: [...] }, ...] }
    { html: "<p>raw HTML</p>" }

  Every image can be clicked to enlarge. Put new photos in images/<project>/.
*/

const PROJECTS = [];

// Sections of the projects page, in display order. icon is the Font Awesome
// icon shown on cards that have no cover image.
const PROJECT_CATEGORIES = [
  { id: "builds", title: "builds & research", icon: "fa-gear" },
  { id: "art-games", title: "art & games", icon: "fa-gamepad" },
];

// Old or alternate ids that should still open the right project.
const PROJECT_ALIASES = {
  "dexter-demo": "dexter",
  looter: "scavenger",
  smu: "wind-wake",
};

function defineProject(project) {
  PROJECTS.push(project);
}

function resolveProjectId(id) {
  return PROJECT_ALIASES[id] || id;
}

function getProjectCategory(project) {
  return PROJECT_CATEGORIES.find((c) => c.id === project.category) || PROJECT_CATEGORIES[0];
}

function getProjectsInCategory(categoryId) {
  return PROJECTS.filter((p) => getProjectCategory(p).id === categoryId);
}

// Every project, grouped by category, in the order the site shows them.
function getOrderedProjects() {
  return PROJECT_CATEGORIES.flatMap((c) => getProjectsInCategory(c.id));
}

function getProjectById(id) {
  return PROJECTS.find((p) => p.id === resolveProjectId(id));
}

function getAdjacentProject(id, direction) {
  const ordered = getOrderedProjects();
  const index = ordered.findIndex((p) => p.id === resolveProjectId(id));
  if (index === -1) return null;
  return ordered[(index + direction + ordered.length) % ordered.length];
}
