import fs from "node:fs";
import path from "node:path";

/**
 * Generates the single-page resume PDF at public/resume/Sanket_Maurya_Resume.pdf
 * mirroring Sanket Maurya's latest resume with clickable hyperlink annotations.
 * Uses only built-in PDF Type1 fonts (Helvetica / Helvetica-Bold) with WinAnsiEncoding.
 */
function escapePdfText(text) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/\u2014/g, "\\227")
    .replace(/\u2013/g, "\\226")
    .replace(/\u2022/g, "\\225");
}

// Per-character Helvetica width estimates (in em units) for accurate alignment and link hitboxes
const NARROW = new Set("ijlI.,:;!|'`1()[] ");
const WIDE = new Set("mwMW@%&QGODCHNRU");

function estimateTextWidth(text, size, bold = false) {
  let em = 0;
  for (const ch of text) {
    if (ch === "\u2014") em += 1.0;
    else if (ch === "\u2013") em += 0.56;
    else if (NARROW.has(ch)) em += bold ? 0.30 : 0.27;
    else if (WIDE.has(ch)) em += bold ? 0.80 : 0.75;
    else if (ch >= "0" && ch <= "9") em += bold ? 0.59 : 0.56;
    else if (ch === "+") em += 0.58;
    else if (ch >= "A" && ch <= "Z") em += bold ? 0.69 : 0.64;
    else em += bold ? 0.57 : 0.52;
  }
  return em * size;
}

function wrapText(text, maxWidthPt, size, bold = false) {
  const words = text.split(" ");
  const out = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (estimateTextWidth(candidate, size, bold) > maxWidthPt && current) {
      out.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) out.push(current);
  return out;
}

const LEFT = 46;
const RIGHT = 566;
const CONTENT_W = RIGHT - LEFT;
const PAGE_W = 612;
const PAGE_H = 792;

const ops = [];
const linkAnnots = [];
let y = 744;

function addLinkAnnot(x1, y1, x2, y2, url) {
  linkAnnots.push(
    `<< /Type /Annot /Subtype /Link /Rect [${x1.toFixed(1)} ${y1.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}] /Border [0 0 0] /A << /S /URI /URI (${url}) >> >>`
  );
}

function drawText(text, { x = LEFT, yPos = y, font = "F1", size = 9.5, color = "0.14 0.17 0.23", url = null } = {}) {
  ops.push(`BT /${font} ${size} Tf ${color} rg ${x.toFixed(1)} ${yPos.toFixed(1)} Td (${escapePdfText(text)}) Tj ET`);
  if (url) {
    const w = estimateTextWidth(text, size, font === "F2");
    addLinkAnnot(x, yPos - 2, x + w, yPos + size, url);
  }
}

function drawLine(x1, y1, x2, y2, color = "0.80 0.84 0.89", width = 0.7) {
  ops.push(`${color} RG ${width} w ${x1} ${y1.toFixed(1)} m ${x2} ${y2.toFixed(1)} l S`);
}

function addSectionHeading(title) {
  y -= 12;
  drawText(title.toUpperCase(), { font: "F2", size: 9.8, color: "0.09 0.13 0.20" });
  drawLine(LEFT, y - 4.5, RIGHT, y - 4.5, "0.78 0.82 0.88", 0.65);
  y -= 18;
}

function addParagraph(text, { width = CONTENT_W, size = 9.1, gap = 12.6, color = "0.22 0.26 0.33" } = {}) {
  for (const line of wrapText(text, width, size)) {
    drawText(line, { size, color });
    y -= gap;
  }
}

function addBullet(text, { size = 8.95, gap = 12.1 } = {}) {
  const wrapped = wrapText(text, CONTENT_W - 14, size);
  wrapped.forEach((line, idx) => {
    if (idx === 0) {
      ops.push(`0.22 0.26 0.33 rg ${LEFT + 5} ${(y + 2.6).toFixed(1)} 2.2 2.2 re f`);
    }
    drawText(line, { x: LEFT + 14, size, color: "0.22 0.26 0.33" });
    y -= gap;
  });
}

// Header
drawText("SANKET MAURYA", { font: "F2", size: 22.5, color: "0.08 0.11 0.18" });
y -= 17.5;
drawText("MACHINE LEARNING STUDENT  |  AI DEVELOPER", { font: "F2", size: 10.2, color: "0.14 0.36 0.82" });
y -= 15.5;

// Contact row with balanced spacing and clickable links
const contactItems = [
  { text: "India", url: null },
  { text: "+91 8528011868", url: "tel:+918528011868" },
  { text: "sanketms.0408@gmail.com", url: "mailto:sanketms.0408@gmail.com" },
  { text: "GitHub", url: "https://github.com/SanketMaurya0408" },
  { text: "LinkedIn", url: "https://www.linkedin.com/in/sanket-maurya-9817a8342" },
  { text: "Portfolio", url: "https://sanket-verse.vercel.app" },
];
let cx = LEFT;
contactItems.forEach((item, idx) => {
  drawText(item.text, {
    x: cx,
    font: "F1",
    size: 8.9,
    color: item.url ? "0.15 0.36 0.78" : "0.27 0.31 0.38",
    url: item.url,
  });
  cx += estimateTextWidth(item.text, 8.9) + 11;
  if (idx < contactItems.length - 1) {
    drawText("|", { x: cx, font: "F1", size: 8.9, color: "0.62 0.67 0.75" });
    cx += 11;
  }
});
y -= 11;
drawLine(LEFT, y, RIGHT, y, "0.12 0.16 0.24", 1.6);
y -= 10;

// Professional Summary
addSectionHeading("Professional Summary");
addParagraph(
  "Computer Science student specializing in Machine Learning, with hands-on project work in Python, NLP, recommendation systems and AI-powered applications. Built a TF-IDF and cosine-similarity movie recommender and AI desktop assistants integrating Gemini APIs, browser control and agent workflows."
);

// Education
addSectionHeading("Education");
const uniText = "Shobhit University, Meerut";
drawText("Bachelor of Technology (B.Tech), Computer Science \u2014 Machine", { font: "F2", size: 9.6, color: "0.08 0.11 0.18" });
drawText(uniText, { x: RIGHT - estimateTextWidth(uniText, 9.3), font: "F1", size: 9.3, color: "0.18 0.22 0.29" });
y -= 12.8;
drawText("Learning Specialization", { font: "F2", size: 9.6, color: "0.08 0.11 0.18" });
y -= 13;
drawText("Expected Graduation: 2027  |  CGPA: 7", { font: "F1", size: 8.95, color: "0.30 0.35 0.42" });
y -= 12;

// Technical Skills
addSectionHeading("Technical Skills");
const skillRows = [
  ["Programming", "Python, JavaScript, TypeScript"],
  ["Machine Learning & Data", "Machine Learning, NLP, scikit-learn, NumPy, pandas, TF-IDF, cosine similarity, recommendation systems"],
  ["AI & Computer Vision", "Google Gemini API, Gemini Live API, OpenCV"],
  ["Application Frameworks & Tools", "Streamlit, FastAPI, Node.js, Playwright"],
  ["Tools", "Git, GitHub, VS Code, Google Antigravity, Claude, Codex"],
];
skillRows.forEach(([label, val], idx) => {
  const labelLines = wrapText(label, 128, 8.9, true);
  const valLines = wrapText(val, RIGHT - 186, 8.9, false);
  labelLines.forEach((line, lIdx) => {
    drawText(line, { yPos: y - lIdx * 12, font: "F2", size: 8.9, color: "0.10 0.14 0.22" });
  });
  valLines.forEach((line, lIdx) => {
    drawText(line, { x: 186, yPos: y - lIdx * 12, font: "F1", size: 8.9, color: "0.22 0.26 0.33" });
  });
  const rowLines = Math.max(labelLines.length, valLines.length);
  y -= rowLines * 12 + 5.5;
  if (idx < skillRows.length - 1) {
    drawLine(LEFT, y + 7.5, RIGHT, y + 7.5, "0.90 0.92 0.95", 0.45);
  }
});

// Selected Projects
addSectionHeading("Selected Projects");

function addProject({ title, subtitle, tech, description, bullets, repoUrl, demoUrl = null }) {
  const prefix = `${title} \u2014 `;
  drawText(prefix, { font: "F2", size: 9.6, color: "0.08 0.11 0.18" });
  drawText(subtitle, { x: LEFT + estimateTextWidth(prefix, 9.6, true), font: "F1", size: 9.1, color: "0.26 0.30 0.38" });

  if (demoUrl) {
    const repoText = "GitHub repository";
    const sepText = " | ";
    const demoText = "Live demo";
    const repoW = estimateTextWidth(repoText, 8.6, true);
    const sepW = estimateTextWidth(sepText, 8.6, false);
    const demoW = estimateTextWidth(demoText, 8.6, true);
    const rx = RIGHT - (repoW + sepW + demoW);
    drawText(repoText, { x: rx, font: "F2", size: 8.6, color: "0.14 0.36 0.82", url: repoUrl });
    drawText(sepText, { x: rx + repoW, font: "F1", size: 8.6, color: "0.55 0.60 0.68" });
    drawText(demoText, { x: rx + repoW + sepW, font: "F2", size: 8.6, color: "0.14 0.36 0.82", url: demoUrl });
  } else {
    const repoText = "GitHub repository";
    drawText(repoText, { x: RIGHT - estimateTextWidth(repoText, 8.6, true), font: "F2", size: 8.6, color: "0.14 0.36 0.82", url: repoUrl });
  }

  y -= 12.8;
  drawText("Technologies: ", { font: "F2", size: 8.9, color: "0.12 0.16 0.24" });
  drawText(tech, { x: LEFT + estimateTextWidth("Technologies: ", 8.9, true), font: "F1", size: 8.9, color: "0.24 0.28 0.35" });
  y -= 13.5;

  addParagraph(description, { size: 8.95, gap: 12.1 });
  y -= 2;
  for (const b of bullets) {
    addBullet(b, { size: 8.9, gap: 11.9 });
  }
  y -= 12;
}

addProject({
  title: "CINEMATCH",
  subtitle: "Content-Based Movie Recommendation System",
  tech: "Python, Streamlit, scikit-learn, pandas",
  description:
    "Built a movie recommender using the TMDB 5000 dataset. Combines genres, keywords, cast and director details into tags, vectorizes them with TF-IDF and ranks similar movies using cosine similarity.",
  bullets: [
    "Added genre filtering, selectable recommendation counts and movie cards with poster, year and rating details.",
    "Separated recommendation logic from the Streamlit interface and added tests for parsing and ranking.",
  ],
  repoUrl: "https://github.com/SanketMaurya0408/cinematch-movie-recommender",
  demoUrl: "https://cinematch-movie-recommender-f9tyz3tpwyn9e7urghmapk.streamlit.app/",
});

addProject({
  title: "MR. FRIDAY AI",
  subtitle: "Voice-First Windows Desktop Assistant",
  tech: "Python, Gemini Live API, Playwright, OpenCV",
  description:
    "Developed a voice-first desktop assistant with real-time Gemini Live conversations, multi-step task planning, browser control, screen understanding and local JSON memory.",
  bullets: [
    "Implemented wake/mute handling, task queues and execution recovery; added automated tests and CI workflows.",
  ],
  repoUrl: "https://github.com/SanketMaurya0408/friday-ai",
});

addProject({
  title: "UNKNOWN AI",
  subtitle: "Local-First AI Desktop Assistant",
  tech: "TypeScript, Electron, Node.js, Python, FastAPI",
  description:
    "Built a desktop AI companion with local and hosted model-provider options, offline voice features and a Python desktop-agent service.",
  bullets: [
    "Implemented permission checks and explicit confirmation for high-risk actions, with automated checks across core components.",
  ],
  repoUrl: "https://github.com/SanketMaurya0408/Claude-open-source-project",
});

// Footer
drawLine(LEFT, 48, RIGHT, 48, "0.86 0.89 0.93", 0.55);
drawText("SANKET MAURYA  |  MACHINE LEARNING & AI", { x: LEFT, yPos: 34, font: "F1", size: 7.8, color: "0.42 0.47 0.54" });

const streamContent = ops.join("\n");
const annotRefs = linkAnnots.map((_, i) => `${7 + i} 0 R`).join(" ");

const objects = [
  "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
  "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
  `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Annots [${annotRefs}] >>\nendobj\n`,
  `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n",
  "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n",
  ...linkAnnots.map((annot, idx) => `${7 + idx} 0 obj\n${annot}\nendobj\n`),
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, "utf8"));
  pdf += obj;
}

const xrefOffset = Buffer.byteLength(pdf, "utf8");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let i = 1; i <= objects.length; i += 1) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

const outputPath = path.join(process.cwd(), "public", "resume", "Sanket_Maurya_Resume.pdf");
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, pdf, "binary");
console.log(`Generated ${outputPath} (${Buffer.byteLength(pdf, "binary")} bytes), content bottom y=${y.toFixed(1)}`);

