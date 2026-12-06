/*
 * RUS DOWNLOAD CONFIGURATION
 * Add or edit entries in DOWNLOAD_LINKS below.
 * Each entry creates a download card on the homepage.
 *
 * Example:
 * {
 *   title: "RUS AI 0.0.2",
 *   version: "Version 0.0.2",
 *   platform: "Android",
 *   url: "https://your-direct-download-link.apk",
 *   filename: "RusAi-V0.0.2-release.apk"
 * }
 *
 * Use a direct, trusted download URL. The button opens the URL you provide.
 */
const DOWNLOAD_LINKS = [
  // Add published downloads here. Example entry is documented above.
];

const downloadList = document.getElementById("downloadList");

function renderDownloads() {
  if (!downloadList) return;

  const validLinks = DOWNLOAD_LINKS.filter(item =>
    item && typeof item.title === "string" &&
    typeof item.url === "string" &&
    /^https?:\/\//i.test(item.url)
  );

  if (!validLinks.length) return;

  downloadList.innerHTML = "";
  validLinks.forEach(item => {
    const card = document.createElement("article");
    card.className = "download-card";

    const details = document.createElement("div");
    details.className = "download-details";

    const title = document.createElement("strong");
    title.textContent = item.title;

    const meta = document.createElement("span");
    meta.textContent = [item.version, item.platform, item.filename].filter(Boolean).join(" · ");

    const link = document.createElement("a");
    link.className = "download-button";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Download ↗";
    link.setAttribute("aria-label", "Download " + item.title);

    details.append(title, meta);
    card.append(details, link);
    downloadList.append(card);
  });
}

renderDownloads();
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const siteMenu = document.getElementById("siteMenu");
const menuBackdrop = document.getElementById("menuBackdrop");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  siteMenu.setAttribute("aria-hidden", String(!open));
  siteMenu.classList.toggle("open", open);
  menuToggle.classList.toggle("active", open);
  menuBackdrop.classList.toggle("visible", open);
  document.body.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});
menuBackdrop.addEventListener("click", () => setMenu(false));
siteMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") setMenu(false);
});
