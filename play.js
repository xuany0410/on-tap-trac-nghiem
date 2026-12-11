// Trang làm bài: nhập thông tin → làm bài → chấm điểm, xem lời giải, gửi kết quả
(function () {
  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const previewId = params.get("preview");
  let quiz = null;

  if (previewId) {
    try {
      const drafts = JSON.parse(localStorage.getItem("ottn_drafts") || "[]");
      quiz = drafts.find(x => x.id === previewId);
    } catch (e) { quiz = null; }
  } else {
    quiz = getQuizzes().find(x => x.id === params.get("id"));
  }

  if (!quiz) {
    app.innerHTML = `<div class="card panel empty"><div class="big">😕</div>
      <h2>Không tìm thấy đề</h2><p>Đề này không tồn tại hoặc đã bị xóa.</p>
      <a class="btn btn-primary" href="index.html">← Về kho đề</a></div>`;
    return;
  }
  document.title = quiz.title + " – " + CFG.siteName;

  const PART = { mc: "Phần I. Trắc nghiệm nhiều lựa chọn", tf: "Phần II. Trắc nghiệm đúng / sai", short: "Phần III. Trả lời ngắn" };
  let qs = [];           // câu hỏi sau khi xáo trộn
  let ans = [];          // câu trả lời của học sinh
  let student = {};
  let startAt = 0, timerId = null, submitted = false;

  // ---------------- Màn hình bắt đầu ----------------
  function renderIntro() {
    const saved = JSON.parse(localStorage.getItem("ottn_student") || "{}");
    const counts = { mc: 0, tf: 0, short: 0 };
    (quiz.questions || []).forEach(q => counts[q.type] = (counts[q.type] || 0) + 1);
    app.innerHTML = `
      ${previewId ? `<div class="preview-banner">👁 Đang <b>xem thử</b> bản nháp từ trang Soạn đề. Kết quả sẽ không được gửi đi.</div>` : ""}
      <section class="card panel">
        <span class="chip pink">${esc(levelName(quiz.grade))} • Lớp ${esc(quiz.grade)} • ${esc(quiz.subject)}</span>
        <h1>${esc(quiz.title)}</h1>
        ${quiz.description ? `<p class="muted">${rich(quiz.description)}</p>` : ""}
        <div class="qcard-meta">
          <span class="chip">📝 ${qs.length || quiz.questions.length} câu hỏi</span>
          ${counts.mc ? `<span class="chip gray">${counts.mc} câu 4 lựa chọn</span>` : ""}
          ${counts.tf ? `<span class="chip gray">${counts.tf} câu đúng/sai</span>` : ""}
          ${counts.short ? `<span class="chip gray">${counts.short} câu trả lời ngắn</span>` : ""}
          <span class="chip orange">⏱ ${quiz.time ? quiz.time + " phút" : "Không giới hạn thời gian"}</span>
          ${quiz.author ? `<span class="chip green">✍️ ${esc(quiz.author)}</span>` : ""}
        </div>
      </section>
      <section class="card panel">
        <h2>Nhập thông tin trước khi bắt đầu</h2>
        <p class="muted" style="margin:0">Thông tin dùng để ghi nhận kết quả làm bài của em.</p>
        <form id="infoForm">
          <div class="info-grid">
            <div class="field"><label>Trường</label><input class="input" name="school" value="${esc(saved.school || "")}" placeholder="VD: Trường THCS Lê Lợi"></div>
            <div class="field"><label>Họ và tên <span class="req">*</span></label><input class="input" name="name" required value="${esc(saved.name || "")}" placeholder="VD: Nguyễn Minh An"></div>
            <div class="field"><label>Lớp <span class="req">*</span></label><input class="input" name="className" required value="${esc(saved.className || "")}" placeholder="VD: 6A1"></div>
          </div>
          <button class="btn btn-primary btn-lg" type="submit">🚀 Bắt đầu làm bài</button>
        </form>
      </section>`;
    renderMath(app);
    document.getElementById("infoForm").addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(e.target);
      student = { school: f.get("school").trim(), name: f.get("name").trim(), className: f.get("className").trim() };
      if (!student.name || !student.className) return;
      localStorage.setItem("ottn_student", JSON.stringify(student));
      startQuiz();
    });
  }

  // ---------------- Chuẩn bị đề ----------------
  function prepare() {
    const clone = JSON.parse(JSON.stringify(quiz.questions || []));
    clone.forEach((q, i) => {
      q._orig = i + 1;
      if (q.type === "mc" && quiz.shuffleOptions !== false) {
        const idx = shuffleArr(q.options.map((_, k) => k));
        q.options = idx.map(k => q.options[k]);
        q.answer = idx.indexOf(q.answer);
      }
    });
    const groups = ["mc", "tf", "short"].map(t => clone.filter(q => q.type === t));
    if (quiz.shuffle) groups.forEach(shuffleArr);
    qs = groups.flat();
    ans = qs.map(q => q.type === "tf" ? q.items.map(() => null) : q.type === "mc" ? null : "");
  }

  function isAnswered(i) {
    const a = ans[i], q = qs[i];
    if (q.type === "mc") return a !== null;
    if (q.type === "tf") return a.every(v => v !== null);
    return String(a).trim() !== "";
  }

  // ---------------- Làm bài ----------------
  function startQuiz() {
    prepare();
    submitted = false;
    startAt = Date.now();
    let html = `
      ${previewId ? `<div class="preview-banner">👁 Chế độ xem thử – kết quả không được gửi đi.</div>` : ""}
      <div class="card quiz-bar">
        <span class="timer" id="timer">00:00</span>
        <div class="progress"><div id="prog"></div></div>
        <b id="progTxt" style="font-size:.9rem">0/${qs.length}</b>
        <button class="btn btn-primary btn-sm" id="btnSubmitTop">Nộp bài</button>
      </div>
      <div class="card panel" style="padding:16px 18px">
        <b>${esc(quiz.title)}</b><div class="muted" style="font-size:.9rem">${esc(student.name)} – Lớp ${esc(student.className)}${student.school ? " – " + esc(student.school) : ""}</div>
        <div class="qnav" id="qnav">${qs.map((_, i) => `<button data-go="${i}">${i + 1}</button>`).join("")}</div>
      </div>`;
    let last = "";
    qs.forEach((q, i) => {
      if (q.type !== last) { html += `<div class="part-title">${PART[q.type]}</div>`; last = q.type; }
      html += questionHTML(q, i, false);
    });
    html += `<div class="actions" style="justify-content:center"><button class="btn btn-primary btn-lg" id="btnSubmit">✅ Nộp bài</button></div>`;
    app.innerHTML = html;
    renderMath(app);
    window.scrollTo(0, 0);
    bindQuiz();
    updateProgress();
    tick();
    timerId = setInterval(tick, 1000);
  }

  function questionHTML(q, i, review) {
    const img = q.image ? `<img class="qimg" src="${esc(q.image)}" alt="Hình minh họa câu ${i + 1}">` : "";
    let body = "";
    let cls = "", verdict = "";
    if (review) {
      const r = q._result;
      cls = r.score >= 1 ? "is-ok" : r.score > 0 ? "is-part" : "is-bad";
      verdict = r.score >= 1 ? `<span class="verdict ok">✔ Đúng</span>`
        : r.score > 0 ? `<span class="verdict part">◐ Đúng ${r.right}/${q.items.length} ý</span>`
        : `<span class="verdict bad">✘ ${isAnswered(i) ? "Sai" : "Chưa làm"}</span>`;
    }
    if (q.type === "mc") {
      body = `<div class="opts">${q.options.map((o, k) => {
        let c = "";
        if (review) { if (k === q.answer) c = "correct"; else if (ans[i] === k) c = "wrong"; }
        else if (ans[i] === k) c = "sel";
        return `<button class="opt ${c}" data-q="${i}" data-k="${k}" ${review ? "disabled" : ""}><span class="L">${LETTERS[k]}</span><span>${rich(o)}</span></button>`;
      }).join("")}</div>`;
    } else if (q.type === "tf") {
      body = `<table class="tf-table">${q.items.map((it, k) => {
        const btn = (val, label) => {
          let c = "";
          if (review) {
            if (ans[i][k] === val) c = val === it.answer ? "correct" : "wrong";
            else if (val === it.answer) c = "hint";
          } else if (ans[i][k] === val) c = "sel";
          return `<button class="tfb ${c}" data-q="${i}" data-k="${k}" data-v="${val}" ${review ? "disabled" : ""}>${label}</button>`;
        };
        return `<tr><td class="lbl">${"abcdefgh"[k]})</td><td>${rich(it.text)}</td><td class="btns">${btn(true, "Đúng")}${btn(false, "Sai")}</td></tr>`;
      }).join("")}</table>`;
    } else {
      body = `<input class="input short-input" data-q="${i}" placeholder="Nhập câu trả lời..." value="${esc(ans[i])}" ${review ? "disabled" : ""}>`;
      if (review) body += `<div style="margin-top:8px">Đáp án đúng: <b>${q.answers.map(rich).join("</b> hoặc <b>")}</b></div>`;
    }
    const explain = review && q.explain ? `<div class="explain">💡 <b>Giải thích:</b> ${rich(q.explain)}</div>` : "";
    return `<article class="card qbox ${cls}" id="q${i}">
      <div class="qhead"><span class="qnum">Câu ${i + 1}</span><div class="qtext">${rich(q.text)}</div>${verdict}</div>
      ${img}${body}${explain}</article>`;
  }

  let bound = false;
  function bindQuiz() {
    if (bound) return;
    bound = true;
    app.addEventListener("click", onClick);
    app.addEventListener("input", e => {
      const el = e.target;
      if (el.matches("input[data-q]") && !submitted) { ans[+el.dataset.q] = el.value; updateProgress(); }
    });
  }

  function onClick(e) {
    const go = e.target.closest("[data-go]");
    if (go) { document.getElementById("q" + go.dataset.go).scrollIntoView({ behavior: "smooth" }); return; }
    if (e.target.closest("#btnSubmit, #btnSubmitTop")) { trySubmit(); return; }
    if (submitted) return;
    const opt = e.target.closest(".opt[data-q]");
    if (opt) {
      const i = +opt.dataset.q, k = +opt.dataset.k;
      ans[i] = k;
      opt.parentElement.querySelectorAll(".opt").forEach(b => b.classList.toggle("sel", +b.dataset.k === k));
      updateProgress(); return;
    }
    const tfb = e.target.closest(".tfb[data-q]");
    if (tfb) {
      const i = +tfb.dataset.q, k = +tfb.dataset.k, v = tfb.dataset.v === "true";
      ans[i][k] = v;
      tfb.parentElement.querySelectorAll(".tfb").forEach(b => b.classList.toggle("sel", (b.dataset.v === "true") === v));
      updateProgress();
    }
  }

  function updateProgress() {
    const done = qs.filter((_, i) => isAnswered(i)).length;
    document.getElementById("prog").style.width = (done / qs.length * 100) + "%";
    document.getElementById("progTxt").textContent = done + "/" + qs.length;
    document.querySelectorAll("#qnav button").forEach((b, i) => b.classList.toggle("done", isAnswered(i)));
  }

  function tick() {
    const el = document.getElementById("timer"); if (!el) return;
    const used = (Date.now() - startAt) / 1000;
    if (quiz.time > 0) {
      const left = quiz.time * 60 - used;
      el.textContent = "⏱ " + fmtTime(left);
      el.classList.toggle("low", left <= 60);
      if (left <= 0) { submit(true); }
    } else {
      el.textContent = "⏱ " + fmtTime(used);
    }
  }

  function trySubmit() {
    if (submitted) return;
    const left = qs.filter((_, i) => !isAnswered(i)).length;
    const msg = left ? `Em còn ${left} câu chưa làm xong. Em vẫn muốn nộp bài?` : "Em chắc chắn muốn nộp bài?";
    if (confirm(msg)) submit(false);
  }

  // ---------------- Chấm điểm ----------------
  // Câu 4 lựa chọn, trả lời ngắn: đúng = 1 điểm phần.
  // Câu đúng/sai (4 ý) theo cách tính của Bộ GD&ĐT: đúng 1 ý = 0,1; 2 ý = 0,25; 3 ý = 0,5; 4 ý = 1.
  function grade() {
    let total = 0;
    qs.forEach((q, i) => {
      let score = 0, right = 0;
      if (q.type === "mc") score = ans[i] === q.answer ? 1 : 0;
      else if (q.type === "short") score = q.answers.some(a => normAnswer(a) === normAnswer(ans[i])) && String(ans[i]).trim() ? 1 : 0;
      else {
        right = q.items.filter((it, k) => ans[i][k] === it.answer).length;
        score = q.items.length === 4 ? [0, 0.1, 0.25, 0.5, 1][right] : right / q.items.length;
      }
      q._result = { score, right };
      total += score;
    });
    return { total, score10: qs.length ? total / qs.length * 10 : 0, correct: qs.filter(q => q._result.score >= 1).length };
  }

  function submit(auto) {
    if (submitted) return;
    submitted = true;
    clearInterval(timerId);
    const duration = Math.round((Date.now() - startAt) / 1000);
    const r = grade();
    renderResult(r, duration, auto);
  }

  function renderResult(r, duration, auto) {
    const pct = r.score10 * 10;
    const color = r.score10 >= 8 ? "var(--ok)" : r.score10 >= 5 ? "var(--primary)" : "var(--bad)";
    const praise = r.score10 >= 9 ? "Xuất sắc! 🏆" : r.score10 >= 8 ? "Giỏi lắm! 🎉" : r.score10 >= 6.5 ? "Khá tốt! 👍" : r.score10 >= 5 ? "Đạt yêu cầu, cố gắng thêm nhé! 💪" : "Em cần ôn tập thêm nhé! 📚";
    let html = `
      ${auto ? `<div class="preview-banner">⏰ Hết giờ! Bài làm đã được nộp tự động.</div>` : ""}
      <section class="card panel">
        <div class="score-wrap">
          <div class="score-circle" style="--p:${pct};--c:${color}"><div><div><b>${fmtScore(r.score10)}</b><small>/ 10 điểm</small></div></div></div>
          <div>
            <span class="chip pink">${esc(quiz.subject)} • Lớp ${esc(quiz.grade)}</span>
            <h1 style="margin:6px 0">${praise}</h1>
            <div>${esc(student.name)} – Lớp ${esc(student.className)}${student.school ? " – " + esc(student.school) : ""}</div>
            <div class="muted">Đúng hoàn toàn <b>${r.correct}/${qs.length}</b> câu · Thời gian làm: <b>${fmtTime(duration)}</b></div>
            <div class="actions">
              <button class="btn btn-primary" id="btnCopy">📋 Sao chép kết quả</button>
              <button class="btn" id="btnTxt">⬇ Tải phiếu kết quả</button>
              <button class="btn" id="btnRetry">↻ Làm lại</button>
              <button class="btn" id="btnWrong">Chỉ xem câu sai</button>
              <button class="btn" onclick="window.print()">🖨 In kết quả</button>
              <a class="btn" href="index.html">← Kho đề</a>
            </div>
          </div>
        </div>
        <div class="qnav no-print">${qs.map((q, i) => {
          const s = q._result.score; return `<button data-go="${i}" class="${s >= 1 ? "ok" : s > 0 ? "part" : "bad"}">${i + 1}</button>`;
        }).join("")}</div>
      </section>`;
    let last = "";
    qs.forEach((q, i) => {
      if (q.type !== last) { html += `<div class="part-title">${PART[q.type]}</div>`; last = q.type; }
      html += questionHTML(q, i, true);
    });
    app.innerHTML = html;
    renderMath(app);
    window.scrollTo(0, 0);
    let onlyWrong = false;
    document.getElementById("btnWrong").addEventListener("click", e => {
      onlyWrong = !onlyWrong;
      e.target.textContent = onlyWrong ? "Xem tất cả câu" : "Chỉ xem câu sai";
      document.querySelectorAll(".qbox.is-ok").forEach(el => el.classList.toggle("hidden", onlyWrong));
    });
    document.getElementById("btnRetry").addEventListener("click", () => startQuiz());

    const report = resultText(r, duration);
    document.getElementById("btnCopy").addEventListener("click", e => copyText(report, e.target));
    document.getElementById("btnTxt").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["﻿" + report.replace(/\n/g, "\r\n")], { type: "text/plain;charset=utf-8" }));
      a.download = `KetQua_${slug(student.name)}_${slug(student.className)}_${slug(quiz.id)}.txt`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
  }

  // ---------------- Phiếu kết quả (để học sinh gửi giáo viên qua Zalo, email...) ----------------
  function slug(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d")
      .replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "x";
  }

  function resultText(r, duration) {
    const mark = q => q._result.score >= 1 ? "Đúng" : q._result.score > 0 ? `Đúng ${q._result.right}/${q.items.length} ý` : "Sai";
    return [
      "PHIẾU KẾT QUẢ ÔN TẬP – " + CFG.siteName,
      "Đề: " + quiz.title,
      `Môn: ${quiz.subject} – Lớp ${quiz.grade}`,
      "------------------------------",
      "Họ và tên: " + student.name,
      "Lớp: " + student.className,
      student.school ? "Trường: " + student.school : null,
      "------------------------------",
      `ĐIỂM: ${fmtScore(r.score10)} / 10`,
      `Số câu đúng hoàn toàn: ${r.correct}/${qs.length}`,
      "Thời gian làm bài: " + fmtTime(duration),
      "Nộp lúc: " + new Date().toLocaleString("vi-VN"),
      "------------------------------",
      "Chi tiết từng câu:",
      ...qs.map((q, i) => `  Câu ${i + 1}: ${mark(q)}`)
    ].filter(x => x !== null).join("\n");
  }

  function copyText(text, btn) {
    const done = () => { const old = btn.textContent; btn.textContent = "✔ Đã sao chép"; setTimeout(() => btn.textContent = old, 2000); };
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { alert(text); }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }

  renderIntro();
})();
