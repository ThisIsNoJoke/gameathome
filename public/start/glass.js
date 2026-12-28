// GEMEINSAM (Branch "basis"): Lichtbrechung am Rand der Glasflächen.
// Nur Chromium kann SVG-Filter auf den Hintergrund anwenden, alle anderen behalten das Milchglas aus start.css.
// Handys ebenfalls: Dort müsste der Filter bei jedem Scrollen neu rechnen.
const able = /Chrome\/\d/.test(navigator.userAgent) && matchMedia("(min-width: 761px)").matches && !matchMedia("(prefers-reduced-transparency: reduce)").matches;
const NS = "http://www.w3.org/2000/svg";
let defs = null;

/** Verschiebungskarte: Rot = waagerecht, Blau = senkrecht, Grau in der Mitte = keine Verschiebung */
function lensMap(w, h, r) {
  const edge = Math.min(16, h / 4);
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="${NS}" width="${w}" height="${h}"><defs><linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${edge / 2}"/></filter></defs><rect width="${w}" height="${h}"/><rect width="${w}" height="${h}" fill="url(#x)"/><rect width="${w}" height="${h}" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="${edge}" y="${edge}" width="${w - 2 * edge}" height="${h - 2 * edge}" rx="${r}" fill="#808080" filter="url(#s)"/></svg>`)}`;
}

function lensFor(w, h, r) {
  const id = `lens-${w}-${h}-${r}`;
  if (document.getElementById(id)) return id;
  if (!defs) {
    defs = document.createElementNS(NS, "svg");
    defs.setAttribute("style", "position:absolute;width:0;height:0");
    defs.setAttribute("aria-hidden", "true");
    document.body.append(defs);
  }
  // Beim Ziehen am Fenster entstehen viele Größen, alte fallen hinten heraus
  if (defs.childElementCount > 40) defs.firstChild.remove();
  const t = document.createElementNS(NS, "svg");
  t.innerHTML = `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${lensMap(w, h, r)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="70" xChannelSelector="R" yChannelSelector="B"/></filter>`;
  defs.append(t.firstChild);
  return id;
}

const sizes = able && new ResizeObserver((list) => {
  for (const { target } of list) {
    const w = target.offsetWidth, h = target.offsetHeight;
    if (w && h) target.style.setProperty("--lens", `url(#${lensFor(w, h, Math.round(parseFloat(getComputedStyle(target).borderTopLeftRadius)) || 0)})`);
  }
});

export function refract(node) { if (sizes) sizes.observe(node); }
