// Surl — the website.

// Where the App Store button goes. Until it is filled in, the button says Surl is on its way.
const APP_STORE = "";

const soon = document.getElementById("soon");
document.querySelectorAll('[data-action="download"]').forEach((link) => {
  if (APP_STORE) { link.href = APP_STORE; return; }
  if (link.closest(".ticket")) {
    link.addEventListener("click", (e) => { e.preventDefault(); if (soon) soon.hidden = false; });
  }
});

// ---- the tour: one window, a tab for each part of the app ----------------------------
const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
const shot = document.getElementById("tour-shot");
const says = document.getElementById("tour-says");
const pane = document.getElementById("tour-pane");
const alts = {
  library: shot ? shot.alt : "",
  compare: "Desktop, tablet and mobile screenshots of pngpeel.com side by side in Surl, at their true relative widths.",
  detail: "A capture of sirsprout.com in Surl, the desktop screenshot beside its info panel with category, groups, tags and notes.",
  assets: "Surl's Assets view for sirsprout.com: a list of the page's pictures, fonts, stylesheets and scripts with previews, sizes and devices.",
  style: "Surl's Colours and Fonts view for gov.uk: the page's palette as swatches and its named CSS colours.",
  fonts: "The fonts pngpeel.com uses, each drawn in its own type, with its weights and where it is used.",
};

function select(tab, focus) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
  });
  if (focus) tab.focus();
  pane.setAttribute("aria-labelledby", tab.id);
  says.textContent = tab.dataset.says;
  const src = `assets/shots/${tab.dataset.shot}.jpg`;
  if (shot.getAttribute("src") === src) return;
  shot.classList.add("fading");
  const next = new Image();
  next.onload = () => {
    shot.src = src;
    shot.alt = alts[tab.dataset.shot] || "";
    requestAnimationFrame(() => shot.classList.remove("fading"));
  };
  next.src = src;
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => select(tab));
  tab.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (e.key === "Home") select(tabs[0], true);
    else if (e.key === "End") select(tabs[tabs.length - 1], true);
    else if (step) select(tabs[(i + step + tabs.length) % tabs.length], true);
    else return;
    e.preventDefault();
  });
});

// Load the other tour pictures once the page is idle, so tabs switch at once.
window.addEventListener("load", () => {
  setTimeout(() => tabs.forEach((t) => { new Image().src = `assets/shots/${t.dataset.shot}.jpg`; }), 1500);
});
