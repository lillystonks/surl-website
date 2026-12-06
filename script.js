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
// Alt texts live on the tabs (data-alt) so the translated pages carry their own.
const firstAlt = shot ? shot.alt : "";
// The folder the pictures are in ("../assets/shots/" on the translated pages).
const shots = shot ? shot.getAttribute("src").replace(/[^/]*$/, "") : "assets/shots/";

function select(tab, focus) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
  });
  if (focus) tab.focus();
  pane.setAttribute("aria-labelledby", tab.id);
  says.textContent = tab.dataset.says;
  const src = `${shots}${tab.dataset.shot}.jpg`;
  if (shot.getAttribute("src") === src) return;
  shot.classList.add("fading");
  const next = new Image();
  next.onload = () => {
    shot.src = src;
    shot.alt = tab.dataset.alt || firstAlt;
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
  setTimeout(() => tabs.forEach((t) => { new Image().src = `${shots}${t.dataset.shot}.jpg`; }), 1500);
});
