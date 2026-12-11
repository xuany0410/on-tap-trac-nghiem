// Các hàm dùng chung cho mọi trang
const CFG = Object.assign(
  { siteName: "Ôn Tập Trắc Nghiệm", slogan: "", defaultAuthor: "" },
  window.SITE_CONFIG || {}
);

const SUBJECTS = [
  "Toán học", "Tiếng Việt", "Ngữ văn", "Tiếng Anh", "Tin học", "Khoa học", "Khoa học tự nhiên",
  "Vật lý", "Hóa học", "Sinh học", "Lịch sử", "Địa lý", "Lịch sử & Địa lý", "Công nghệ",
  "Giáo dục công dân", "Đạo đức", "Kinh tế - Pháp luật", "Tự nhiên và Xã hội", "Khác"
];
const KINDS = ["Ôn tập", "Đề kiểm tra", "Trắc nghiệm nhanh", "Luyện tập theo bài"];
const LEVEL_NAME = { tieu_hoc: "Tiểu học", thcs: "THCS", thpt: "THPT" };
const LEVEL_GRADES = { tieu_hoc: [1, 2, 3, 4, 5], thcs: [6, 7, 8, 9], thpt: [10, 11, 12] };
const TYPE_NAME = { mc: "Trắc nghiệm 4 lựa chọn", tf: "Đúng / Sai", short: "Trả lời ngắn" };
const SUBJECT_ICON = {
  "Toán học": "📐", "Tiếng Việt": "📖", "Ngữ văn": "✒️", "Tiếng Anh": "🔤", "Tin học": "💻",
  "Khoa học": "🔬", "Khoa học tự nhiên": "🧪", "Vật lý": "⚛️", "Hóa học": "⚗️", "Sinh học": "🧬",
  "Lịch sử": "🏛️", "Địa lý": "🌏", "Lịch sử & Địa lý": "🗺️", "Công nghệ": "⚙️",
  "Giáo dục công dân": "⚖️", "Đạo đức": "🤝", "Kinh tế - Pháp luật": "📊", "Tự nhiên và Xã hội": "🌱"
};
const LETTERS = ["A", "B", "C", "D", "E", "F"];

function levelKey(g) { g = +g; return g <= 5 ? "tieu_hoc" : g <= 9 ? "thcs" : "thpt"; }
function levelName(g) { return LEVEL_NAME[levelKey(g)]; }
function subjectIcon(s) { return SUBJECT_ICON[s] || "📝"; }

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
// Văn bản có xuống dòng; công thức $...$ được KaTeX hiển thị sau khi chèn vào trang.
// Các dòng bắt đầu bằng | được hiển thị thành bảng (dòng đầu là tiêu đề), ví dụ:
// | Năm | 2020 | 2025 |
// | Sản lượng | 10 | 12 |
function rich(s) {
  // Gom các dòng liền nhau thành từng khối: khối chữ hoặc khối bảng
  const blocks = [];
  String(s == null ? "" : s).split("\n").forEach(line => {
    const type = /^\s*\|/.test(line) ? "tbl" : "txt";
    const last = blocks[blocks.length - 1];
    if (last && last.type === type) last.lines.push(line);
    else blocks.push({ type, lines: [line] });
  });
  return blocks.map(b => {
    if (b.type === "txt") return b.lines.map(esc).join("<br>");
    const rows = b.lines.map((r, i) => {
      const tag = i === 0 ? "th" : "td";
      const cells = r.trim().replace(/^\||\|$/g, "").split("|");
      return "<tr>" + cells.map(c => `<${tag}>${esc(c.trim())}</${tag}>`).join("") + "</tr>";
    });
    return `<div class="qtable-wrap"><table class="qtable">${rows.join("")}</table></div>`;
  }).join("");
}

function renderMath(el) {
  if (!el || !window.renderMathInElement) return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false
    });
  } catch (e) { /* bỏ qua lỗi công thức */ }
}

function getQuizzes() { return Array.isArray(window.QUIZZES) ? window.QUIZZES : []; }

function shuffleArr(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// So sánh đáp án trả lời ngắn: bỏ khoảng trắng thừa, không phân biệt hoa/thường, 3.14 = 3,14
function normAnswer(s) {
  return String(s == null ? "" : s).trim().toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/(\d)\s+(?=\d{3}\b)/g, "$1")
    .replace(/(\d)\.(\d)/g, "$1,$2")
    .replace(/[.。]$/, "");
}

function fmtScore(x) { return (Math.round(x * 100) / 100).toString().replace(".", ","); }
function fmtTime(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-sitename]").forEach(el => el.textContent = CFG.siteName);
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
