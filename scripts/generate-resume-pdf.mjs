import fs from "node:fs";
import path from "node:path";

/**
 * Generates a clean, valid single-page PDF resume at public/Sanket_Maurya_Resume.pdf
 * using only verified information provided in the portfolio specification.
 */
function escapePdfText(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapText(text, maxChars) {
  const words = text.split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = (current + " " + word).trim();
    }
  }
  if (current) lines.push(current);
  return lines;
}

const lines = [];
let y = 752;

function addText(text, { font = "F1", size = 10, x = 52, gap = 14, color = "0.12 0.14 0.18" } = {}) {
  lines.push(`BT /${font} ${size} Tf ${color} rg ${x} ${y} Td (${escapePdfText(text)}) Tj ET`);
  y -= gap;
}

function addHeading(title) {
  y -= 8;
  addText(title.toUpperCase(), { font: "F2", size: 10.5, gap: 10, color: "0.15 0.35 0.78" });
  lines.push(`0.82 0.85 0.90 RG 0.6 w 52 ${y + 5} m 560 ${y + 5} l S`);
  y -= 8;
}

function addParagraph(text, maxChars = 92) {
  for (const line of wrapText(text, maxChars)) {
    addText(line, { font: "F1", size: 9.8, gap: 13.5, color: "0.20 0.24 0.30" });
  }
}

// Header
addText("SANKET MAURYA", { font: "F2", size: 20, gap: 20, color: "0.06 0.08 0.12" });
addText("AI Engineer & Full-Stack Developer  |  India", { font: "F2", size: 11, gap: 15, color: "0.18 0.38 0.80" });
addText("Email: sanketms1303@gmail.com   |   GitHub: github.com/SanketMaurya0408", {
  font: "F1",
  size: 9.5,
  gap: 13,
  color: "0.28 0.32 0.38",
});
addText("LinkedIn: linkedin.com/in/sanket-maurya-9817a8342", {
  font: "F1",
  size: 9.5,
  gap: 14,
  color: "0.28 0.32 0.38",
});

// Summary
addHeading("Profile Summary");
addParagraph(
  "Final-year Computer Science student specializing in Machine Learning, focused on building intelligent applications, AI-powered experiences, and modern full-stack software solutions. Core interests span Artificial Intelligence, Machine Learning, Full-Stack Development, Python Development, Intelligent Automation, and Android Development."
);

// Education
addHeading("Education");
addText("Bachelor of Technology (B.Tech) - Computer Science / Machine Learning specialization", {
  font: "F2",
  size: 10.2,
  gap: 13,
  color: "0.08 0.10 0.14",
});
addText("Shobhit University, Meerut (Final year)", {
  font: "F1",
  size: 9.8,
  gap: 14,
  color: "0.24 0.28 0.34",
});

// Technical Skills
addHeading("Technical Skills");
addParagraph("Programming: Python, JavaScript, TypeScript, Kotlin (Learning)");
addParagraph("AI & Machine Learning: Machine Learning, NLP, Scikit-learn, TF-IDF, Cosine Similarity, Google Gemini API, OpenCV");
addParagraph("Development: React, Next.js, Streamlit, FastAPI, Playwright, Android Development (Learning), Jetpack Compose (Learning)");
addParagraph("Tools: Git, GitHub, VS Code, Google Antigravity");

// Projects
addHeading("Featured Projects");

addText("MR. FRIDAY AI - Personal AI Desktop Assistant", {
  font: "F2",
  size: 10.2,
  gap: 13,
  color: "0.08 0.10 0.14",
});
addText("Repository: https://github.com/SanketMaurya0408/friday-ai", {
  font: "F1",
  size: 9,
  gap: 12,
  color: "0.18 0.38 0.80",
});
addParagraph(
  "A Windows-first personal AI desktop assistant inspired by JARVIS featuring real-time Gemini Live API voice conversations, wake-word and clap detection, planner/executor agent orchestration, Playwright browser control, OpenCV screen understanding, Windows desktop automation, and long-term JSON memory."
);

y -= 6;
addText("CINEMATCH - Content-Based Movie Recommender", {
  font: "F2",
  size: 10.2,
  gap: 13,
  color: "0.08 0.10 0.14",
});
addText("Repository: https://github.com/SanketMaurya0408/cinematch-movie-recommender", {
  font: "F1",
  size: 9,
  gap: 12,
  color: "0.18 0.38 0.80",
});
addParagraph(
  "A content-based movie recommendation platform built on the TMDB 5000 dataset using Python, Streamlit, Scikit-learn, Pandas, and Pillow. Implements TF-IDF vectorization, cosine similarity match scoring, genre and popularity filtering, concurrent poster caching, and rich movie metadata cards."
);

const streamContent = lines.join("\n");

const objects = [
  "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
  "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
  "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n",
  `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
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
console.log(`Generated ${outputPath} (${Buffer.byteLength(pdf, "binary")} bytes)`);
