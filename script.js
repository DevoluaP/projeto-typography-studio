const stepNames = ["xs", "sm", "base", "md", "lg", "xl", "2xl", "3xl", "4xl"];
const stepLabels = {
  xs: "Caption",
  sm: "Small",
  base: "Body",
  md: "Lead",
  lg: "H4",
  xl: "H3",
  "2xl": "H2",
  "3xl": "H1",
  "4xl": "Display",
};

const pairings = [
  {
    display: "DM Sans + Georgia",
    fonts: { heading: "Georgia,serif", body: "'DM Sans',sans-serif" },
    note: "Warm, editorial balance",
  },
  {
    display: "Inter + Roboto Slab",
    fonts: {
      heading: "'Roboto Slab',Georgia,serif",
      body: "'Inter',sans-serif",
    },
    note: "Clean, modern technical",
  },
  {
    display: "Playfair + Source Sans",
    fonts: {
      heading: "'Playfair Display',Georgia,serif",
      body: "'Source Sans Pro',sans-serif",
    },
    note: "Editorial, magazine-like",
  },
  {
    display: "Mono + Inter",
    fonts: {
      heading: "'JetBrains Mono',monospace",
      body: "'Inter',sans-serif",
    },
    note: "Technical, code-forward",
  },
];

let vpWidth = 1280;

function getScale() {
  const base = parseInt(document.getElementById("baseSize").value);
  const ratio = parseFloat(document.getElementById("scaleRatio").value);
  const steps = {};

  stepNames.forEach((name, i) => {
    const power = i - 2;
    steps[name] = Math.round(base * Math.pow(ratio, power) * 100) / 100;
  });

  return steps;
}

function clampFormula(minSize, maxSize, minVp = 320, maxVp = 1440) {
  const slope = (maxSize - minSize) / (maxVp - minVp);
  const intercept = minSize - slope * minVp;
  const preferred = `${(intercept / 16).toFixed(4)}rem + ${(slope * 100).toFixed(4)}vw`;
  return `clamp(${(minSize / 16).toFixed(3)}rem, ${preferred}, ${(maxSize / 16).toFixed(3)}rem)`;
}

function updatePreview() {
  const base = parseInt(document.getElementById("baseSize").value);
  const lh = parseInt(document.getElementById("lineHeight").value) / 100;
  const ls = parseInt(document.getElementById("letterSpacing").value) / 1000;
  const font = document.getElementById("fontFamily").value;
  const scale = getScale();
  document.getElementById("baseSizeVal").textContent = base + "px";
  document.getElementById("lineHeightVal").textContent = lh.toFixed(1);
  document.getElementById("lsVal").textContent = ls.toFixed(3) + "em";

  const content = document.getElementById("previewContent");
  content.style.fontFamily = font;
  content.innerHTML = `
    <div class="specimen-block">
      <div class="spec-meta">
        <span class="spec-style">Display</span>
        <span class="spec-size">${scale["4xl"]}px &middot; ${clampFormula(scale["2xl"], scale["4xl"])}</span>
      </div>
      <div style="font-size:${scale["4xl"]}px;line-height:${Math.max(1, lh * 0.85)};letter-spacing:${ls}em;font-weight:800;font-family:${font}">
        The quick brown fox jumps over the lazy dog.
      </div>
    </div>
    <div class="specimen-block">
      <div class="spec-meta">
        <span class="spec-style">H1</span>
        <span class="spec-size">${scale["3xl"]}px</span>
      </div>
      <div style="font-size:${scale["3xl"]}px;line-height:${lh * 0.9};letter-spacing:${ls}em;font-weight:700;font-family:${font}">
        Designing for the modern web with fluid typography
      </div>
    </div>
    <div class="specimen-block">
      <div class="spec-meta">
        <span class="spec-style">H2</span>
        <span class="spec-size">${scale["2xl"]}px</span>
      </div>
      <div style="font-size:${scale["2xl"]}px;line-height:${lh * 0.9};letter-spacing:${ls * 0.5}em;font-weight:700;font-family:${font}">
        Typography is the backbone of every great design system
      </div>
    </div>
    <div class="specimen-block">
      <div class="spec-meta">
        <span class="spec-style">H3</span>
        <span class="spec-size">${scale["xl"]}px</span>
      </div>
      <div style="font-size:${scale["xl"]}px;line-height:${lh};letter-spacing:${ls * 0.3}em;font-weight:600;font-family:${font}">
        A well-chosen typeface can transform the feel of your entire product
      </div>
    </div>
    <div class="specimen-block">
      <div class="spec-meta">
        <span class="spec-style">Lead / H4</span>
        <span class="spec-size">${scale["lg"]}px</span>
      </div>
      <div style="font-size:${scale["lg"]}px;line-height:${lh};letter-spacing:${ls * 0.2}em;font-weight:500;font-family:${font}">
        Scale ratios create visual harmony between heading levels. The golden ratio and musical intervals have been used for centuries to create pleasing proportions.
      </div>
    </div>
    <div class="specimen-block">
      <div class="spec-meta">
        <span class="spec-style">Body</span>
        <span class="spec-size">${scale["base"]}px</span>
      </div>
      <div style="font-size:${scale["base"]}px;line-height:${lh};letter-spacing:${ls * 0.1}em;max-width:65ch;font-family:${font}">
        Good typography is invisible. When readers are engaged with content, they don't think about the typeface, the line height, or the letter spacing. These elements work together seamlessly to create an effortless reading experience. The best typographers understand that their job is to get out of the way and let the words speak for themselves.
      </div>
    </div>
    <div class="specimen-block">
      <div class="spec-meta">
        <span class="spec-style">Small / Caption</span>
        <span class="spec-size">${scale["sm"]}px &middot; ${scale["xs"]}px</span>
      </div>
      <div style="font-size:${scale["sm"]}px;line-height:${lh};color:var(--muted);font-family:${font}">
        Metadata, captions, and helper text use smaller sizes from the scale to create clear visual hierarchy.
      </div>
      <div style="font-size:${scale["xs"]}px;line-height:${lh};color:var(--muted);margin-top:8px;font-family:${font};letter-spacing:${ls + 0.02}em;text-transform:uppercase;font-weight:600">
        Label text &middot; Caption &middot; Eyebrow
      </div>
    </div>
    <div class="specimen-block">
      <div class="spec-meta">
        <span class="spec-style">Alphabet</span>
      </div>
      <div style="font-size:${scale["lg"]}px;line-height:1.6;letter-spacing:0.05em;color:var(--muted);font-family:${font}">
        AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz
      </div>
      <div style="font-size:${scale["base"]}px;line-height:1.6;letter-spacing:0.02em;color:var(--muted);margin-top:8px;font-family:${font}">
        0123456789 &amp; ! ? @ # $ % . , ; : ' " ( ) [ ] &lt; &gt;
      </div>
    </div>
  `;

  const maxSize = scale["4xl"];
  document.getElementById("scaleVis").innerHTML = [...stepNames]
    .reverse()
    .map(
      (name) => `
        <div class="scale-row">
          <div class="scale-name">${name}</div>
          <div class="scale-bar-wrap">
            <div class="scale-bar-fill" style="width:${(scale[name] / maxSize) * 100}%"></div>
          </div>
          <div class="scale-val">${scale[name].toFixed(1)}px</div>
        </div>
      `,
    ).join("");

  document.getElementById("formulaDisplay").innerHTML = `
    <div class="formula-line">
        <span class="f-prop">--font-h1</span>: 
        <span class="f-fn">clamp</span>(\n  
        <span class="f-num">${(scale["2xl"] / 16).toFixed(3)}</span>
        <span class="f-unit">rem</span>,\n  
        <span class="f-num">${(((scale["3xl"] - scale["2xl"]) / (1440 - 320)) * 100).toFixed(3)}</span>
        <span class="f-unit">vw</span>,\n  
        <span class="f-num">${(scale["3xl"] / 16).toFixed(3)}</span>
        <span class="f-unit">rem</span>\n);
    </div>
  `;

  const css = [
    ":root {",
    ...stepNames.map(
      (name) =>
        `  --text-${name}: ${clampFormula(scale[name] * 0.8, scale[name])};`,
    ),
    "}",
  ].join("\n");
  document.getElementById("cssVarsOutput").textContent = css;

  document.getElementById("settingsMeta").innerHTML =
    `
        Base: <strong>${base}px</strong> &middot; 
        Ratio: <strong>${document.getElementById("scaleRatio").value}</strong> &middot; 
        Line height: <strong>${lh}</strong> &middot; 
        Letter spacing: <strong>${ls}em</strong>
    `;
}

function setVp(btn, width) {
  if (btn) {
    document
      .querySelectorAll(".vp-btn")
      .forEach((b) => b.classList.remove("active"));

    btn.classList.add("active");
  }

  vpWidth = width;
  const frame = document.getElementById("previewFrame");
  frame.style.width = width === "100%" ? "100%" : width + "px";
  document.getElementById("vpRange").value = width === "100%" ? 1600 : width;
  document.getElementById("vpPx").textContent =
    width === "100%" ? "fluid" : width + "px";
}

function copyCSS() {
  navigator.clipboard.writeText(
    document.getElementById("cssVarsOutput").textContent,
  );

  const btn = document.querySelector(".cp-copy");
  btn.textContent = "Copied!";
  setTimeout(() => (btn.textContent = "Copy CSS Variables"), 1500);
}

const pb = document.getElementById("pairingBtns");
pairings.forEach((p, i) => {
  const btn = document.createElement("button");
  btn.className = "pair-btn" + (i === 2 ? " active" : "");
  btn.innerHTML = `<span class="pair-btn-display">${p.display}</span><span class="pair-btn-sub">${p.note}</span>`;
  btn.onclick = () => {
    document
      .querySelectorAll(".pair-btn")
      .forEach((b) => b.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById("fontFamily").value = p.fonts.body;
    updatePreview();
  };

  pb.appendChild(btn);
});

document.getElementById("vpRange").addEventListener("input", function () {
  setVp(null, parseInt(this.value));
  document
    .querySelectorAll(".vp-btn")
    .forEach((b) => b.classList.remove("active"));
});

updatePreview();
