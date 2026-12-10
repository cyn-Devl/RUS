/* RUS download links */
const DOWNLOAD_LINKS = [
  {
    title: "RUS AI 0.0.4",
    version: "Version 0.0.4 · Android",
    platform: "Official GitHub release",
    url: "https://github.com/cyn-Devl/RUS/releases/tag/Ai-modeldownloads",
    filename: "Open release assets"
  }
];

const downloadList = document.getElementById("downloadList");

function renderDownloads() {
  if (!downloadList) return;
  downloadList.replaceChildren();

  DOWNLOAD_LINKS.forEach(item => {
    const card = document.createElement("article");
    card.className = "download-card";
    const details = document.createElement("div");
    details.className = "download-details";
    const title = document.createElement("strong");
    title.textContent = item.title;
    const meta = document.createElement("span");
    meta.textContent = [item.version, item.platform].filter(Boolean).join(" · ");
    const link = document.createElement("a");
    link.className = "download-button";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Download ↗";
    details.append(title, meta);
    card.append(details, link);
    downloadList.append(card);
  });
}

renderDownloads();
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const siteMenu = document.getElementById("siteMenu");
const menuBackdrop = document.getElementById("menuBackdrop");

function setMenu(open) {
  if (!menuToggle || !siteMenu || !menuBackdrop) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  siteMenu.setAttribute("aria-hidden", String(!open));
  siteMenu.classList.toggle("open", open);
  menuToggle.classList.toggle("active", open);
  menuBackdrop.classList.toggle("visible", open);
  document.body.classList.toggle("menu-open", open);
}

if (menuToggle && siteMenu && menuBackdrop) {
  menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
  menuBackdrop.addEventListener("click", () => setMenu(false));
  siteMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
  });
}
