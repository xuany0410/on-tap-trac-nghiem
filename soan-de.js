// Trang soạn đề: sửa đề, lưu tạm trên trình duyệt, xuất ra file quizzes.js
(function () {
  const KEY = "ottn_drafts";
  const $ = id => document.getElementById(id);
  const clone = o => JSON.parse(JSON.stringify(o));

  let drafts = load();
  let cur = drafts.length ? drafts[0].id : null;
  let pendingImgQ = null;

  function load() {
    try { const s = localStorage.getItem(KEY); if (s) return JSON.parse(s); } catch (e) { }
    return clone(getQuizzes());
  }
  let saveTimer;
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 300); }
  function saveNow() {
    clearTimeout(saveTimer);
    try { localStorage.setItem(KEY, JSON.stringify(drafts)); }
    catch (e) { toast("⚠ Bộ nhớ trình duyệt đã đầy (có thể do ảnh quá lớn). Hãy tải file quizzes.js về ngay!"); }
  }
  function quiz() { return drafts.find(x => x.id === cur); }

  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2800);
  }

  function slugify(s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "de";
  }
  function uniqueId(base, except) {
    let id = base, n = 2;
    while (drafts.some(x => x.id === id && x !== except)) id = base + "-" + n++;
    return id;
  }

  function newQuestion(type) {
    if (type === "mc") return { type, text: "", image: "", options: ["", "", "", ""], answer: 0, explain: "" };
    if (type === "tf") return { type, text: "", image: "", items: [0, 1, 2, 3].map(() => ({ text: "", answer: true })), explain: "" };
    return { type: "short", text: "", image: "", answers: [""], explain: "" };
  }

  // ---------- Kiểm tra lỗi ----------
  function qProblems(q) {
    const p = [];
    if (!String(q.text || "").trim()) p.push("Chưa có nội dung câu hỏi");
    if (q.type === "mc" && q.options.some(o => !String(o).trim())) p.push("Còn phương án để trống");
    if (q.type === "tf" && q.items.some(it => !String(it.text).trim())) p.push("Còn ý để trống");
    if (q.type === "short" && !q.answers.some(a => String(a).trim())) p.push("Chưa có đáp án");
    return p;
  }

  // ---------- Danh sách đề ----------
  function renderList() {
    $("cnt").textContent = drafts.length;
    $("qlist").innerHTML = drafts.map(x => `
      <div class="qlist-item ${x.id === cur ? "active" : ""}" data-id="${esc(x.id)}">
        <b>${esc(x.title || "(Chưa đặt tên)")}</b>
        <small>Lớp ${esc(x.grade)} · ${esc(x.subject)} · ${(x.questions || []).length} câu</small>
      </div>`).join("") || `<p class="muted">Chưa có đề nào.</p>`;
  }

  // ---------- Khung soạn đề ----------
  function renderEditor() {
    const q = quiz();
    if (!q) {
      $("editor").innerHTML = `<div class="card empty"><div class="big">📝</div><p>Bấm “＋ Tạo đề mới” để bắt đầu soạn.</p></div>`;
      return;
    }
    const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
      .map(g => `<option value="${g}" ${+q.grade === g ? "selected" : ""}>Lớp ${g}</option>`).join("");
    let html = `
    <section class="card panel">
      <div class="eq-head">
        <h2 style="margin:0">Thông tin đề</h2>
        <div class="tools">
          <button class="btn btn-sm btn-primary" data-act="preview">👁 Xem thử</button>
          <button class="btn btn-sm" data-act="dupQuiz">⧉ Nhân bản</button>
          <button class="btn btn-sm btn-danger" data-act="delQuiz">🗑 Xóa đề</button>
        </div>
      </div>
      <div class="meta-grid">
        <div class="field span4"><label>Tên đề <span class="req">*</span></label><input class="input" data-m="title" value="${esc(q.title)}" placeholder="VD: Ôn tập Toán 6 – Học kì I"></div>
        <div class="field"><label>Lớp</label><select class="input" data-m="grade">${grades}</select></div>
        <div class="field"><label>Môn học</label><input class="input" list="dlSub" data-m="subject" value="${esc(q.subject)}"></div>
        <div class="field"><label>Loại đề</label><input class="input" list="dlKind" data-m="kind" value="${esc(q.kind)}"></div>
        <div class="field"><label>Thời gian (phút, 0 = tự do)</label><input class="input" type="number" min="0" data-m="time" value="${+q.time || 0}"></div>
        <div class="field span2"><label>Tác giả / Giáo viên</label><input class="input" data-m="author" value="${esc(q.author)}"></div>
        <div class="field span2"><label>Mã đề (dùng trong đường link)</label><input class="input" data-m="id" value="${esc(q.id)}"></div>
        <div class="field span4"><label>Mô tả ngắn</label><textarea class="input" data-m="description" rows="2">${esc(q.description)}</textarea></div>
        <label class="check span2"><input type="checkbox" data-m="shuffle" ${q.shuffle ? "checked" : ""}> Xáo trộn thứ tự câu hỏi</label>
        <label class="check span2"><input type="checkbox" data-m="shuffleOptions" ${q.shuffleOptions !== false ? "checked" : ""}> Xáo trộn phương án A, B, C, D</label>
      </div>
      <datalist id="dlSub">${SUBJECTS.map(s => `<option value="${esc(s)}">`).join("")}</datalist>
      <datalist id="dlKind">${KINDS.map(s => `<option value="${esc(s)}">`).join("")}</datalist>
      <p class="muted" style="font-size:.88rem;margin-bottom:0">
        🔗 Link làm bài: <code>play.html?id=${esc(q.id)}</code><br>
        ✏️ Công thức Toán: viết giữa hai dấu <code>$</code>, ví dụ <code>$x^2 + \\frac{1}{2}$</code>, <code>$\\sqrt{16}$</code>, <code>$90^\\circ$</code>. Bấm “Xem thử” để kiểm tra.
      </p>
    </section>`;

    q.questions.forEach((qq, i) => { html += questionEditor(qq, i, q.questions.length); });

    html += `
    <div class="add-bar">
      <button class="btn" data-act="add" data-type="mc">＋ Câu 4 lựa chọn</button>
      <button class="btn" data-act="add" data-type="tf">＋ Câu Đúng / Sai</button>
      <button class="btn" data-act="add" data-type="short">＋ Câu trả lời ngắn</button>
      <button class="btn btn-primary" data-act="openImport">📋 Nhập nhanh từ văn bản</button>
    </div>`;
    $("editor").innerHTML = html;
  }

  function questionEditor(qq, i, n) {
    const isData = String(qq.image || "").startsWith("data:");
    let body = "";
    if (qq.type === "mc") {
      body = qq.options.map((o, k) => `
        <div class="eq-opt">
          <input type="radio" name="ans${i}" data-q="${i}" data-ans="${k}" ${qq.answer === k ? "checked" : ""} title="Chọn làm đáp án đúng">
          <span class="L">${LETTERS[k]}.</span>
          <input class="input" data-q="${i}" data-opt="${k}" value="${esc(o)}" placeholder="Phương án ${LETTERS[k]}">
        </div>`).join("") + `<small class="muted">● Bấm vào ô tròn ở phương án đúng.</small>`;
    } else if (qq.type === "tf") {
      body = qq.items.map((it, k) => `
        <div class="eq-opt">
          <span class="L">${"abcdefgh"[k]})</span>
          <input class="input" data-q="${i}" data-item="${k}" data-f="itext" value="${esc(it.text)}" placeholder="Ý ${"abcdefgh"[k]}">
          <select class="input" style="width:110px;flex:none" data-q="${i}" data-item="${k}" data-f="ians">
            <option value="true" ${it.answer ? "selected" : ""}>Đúng</option>
            <option value="false" ${!it.answer ? "selected" : ""}>Sai</option>
          </select>
          <button class="btn btn-sm btn-danger" data-act="delItem" data-q="${i}" data-item="${k}" ${qq.items.length <= 2 ? "disabled" : ""}>✕</button>
        </div>`).join("") +
        (qq.items.length < 6 ? `<button class="btn btn-sm" style="margin-top:8px" data-act="addItem" data-q="${i}">＋ Thêm ý</button>` : "") +
        `<br><small class="muted">Câu có đúng 4 ý được chấm theo cách của Bộ GD&ĐT (1 ý: 0,1 · 2 ý: 0,25 · 3 ý: 0,5 · 4 ý: 1 điểm phần).</small>`;
    } else {
      body = `<div class="field" style="margin-top:8px"><label>Đáp án đúng (nhiều cách viết được chấp nhận thì ngăn bằng dấu | )</label>
        <input class="input" data-q="${i}" data-f="answers" value="${esc(qq.answers.join(" | "))}" placeholder="VD: 0,5 | 1/2"></div>
        <small class="muted">Khi chấm: không phân biệt chữ hoa/thường, 3.14 và 3,14 coi như nhau.</small>`;
    }
    const probs = qProblems(qq);
    return `
    <section class="card eq" id="eq${i}">
      <div class="eq-head">
        <span class="qnum">Câu ${i + 1}</span><span class="chip gray">${TYPE_NAME[qq.type]}</span>
        <div class="tools">
          <button class="btn btn-sm" data-act="up" data-q="${i}" ${i === 0 ? "disabled" : ""} title="Lên">↑</button>
          <button class="btn btn-sm" data-act="down" data-q="${i}" ${i === n - 1 ? "disabled" : ""} title="Xuống">↓</button>
          <button class="btn btn-sm" data-act="dupQ" data-q="${i}" title="Nhân bản câu">⧉</button>
          <button class="btn btn-sm btn-danger" data-act="del" data-q="${i}" title="Xóa câu">🗑</button>
        </div>
      </div>
      <textarea class="input" rows="2" data-q="${i}" data-f="text" placeholder="Nội dung câu hỏi...">${esc(qq.text)}</textarea>
      <div class="eq-img">
        ${isData ? `<span class="chip green">Ảnh tải từ máy</span>`
          : `<input class="input" style="flex:1;min-width:200px" data-q="${i}" data-f="image" value="${esc(qq.image)}" placeholder="Link ảnh minh họa (không bắt buộc)">`}
        <button class="btn btn-sm" data-act="upload" data-q="${i}">🖼 Tải ảnh lên</button>
        ${qq.image ? `<img src="${esc(qq.image)}" alt=""><button class="btn btn-sm btn-danger" data-act="clearImg" data-q="${i}">Xóa ảnh</button>` : ""}
      </div>
      ${body}
      <div class="field" style="margin-top:10px"><label>Giải thích / lời giải (hiện sau khi nộp bài)</label>
        <textarea class="input" rows="2" data-q="${i}" data-f="explain">${esc(qq.explain)}</textarea></div>
      <ul class="warn-list" id="warn${i}">${probs.map(p => `<li>${p}</li>`).join("")}</ul>
    </section>`;
  }

  function refreshWarn(i) {
    const el = $("warn" + i); if (!el) return;
    el.innerHTML = qProblems(quiz().questions[i]).map(p => `<li>${p}</li>`).join("");
  }
  function rerender() { renderList(); renderEditor(); save(); }

  // ---------- Sự kiện nhập liệu ----------
  $("editor").addEventListener("input", e => {
    const el = e.target, q = quiz(); if (!q) return;
    if (el.dataset.m) {
      const m = el.dataset.m;
      if (m === "id" || el.type === "checkbox") return; // xử lý ở sự kiện change
      q[m] = (m === "grade" || m === "time") ? Math.max(0, +el.value || 0) : el.value;
      if (m === "title" || m === "grade" || m === "subject") renderList();
      save(); return;
    }
    if (el.dataset.q === undefined) return;
    const i = +el.dataset.q, qq = q.questions[i], f = el.dataset.f;
    if (el.dataset.opt !== undefined) qq.options[+el.dataset.opt] = el.value;
    else if (f === "itext") qq.items[+el.dataset.item].text = el.value;
    else if (f === "answers") qq.answers = el.value.split("|").map(s => s.trim()).filter(Boolean);
    else if (f === "text" || f === "explain" || f === "image") qq[f] = el.value;
    else return;
    refreshWarn(i); save();
  });

  $("editor").addEventListener("change", e => {
    const el = e.target, q = quiz(); if (!q) return;
    if (el.dataset.m === "id") {
      const id = uniqueId(slugify(el.value || q.title), q);
      q.id = id; cur = id; rerender(); return;
    }
    if (el.dataset.m && el.type === "checkbox") { q[el.dataset.m] = el.checked; save(); return; }
    if (el.dataset.m === "grade") { q.grade = +el.value; renderList(); save(); return; }
    if (el.dataset.ans !== undefined) { q.questions[+el.dataset.q].answer = +el.dataset.ans; save(); return; }
    if (el.dataset.f === "ians") { q.questions[+el.dataset.q].items[+el.dataset.item].answer = el.value === "true"; save(); }
  });

  $("editor").addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const q = quiz(), act = b.dataset.act, i = +b.dataset.q, list = q.questions;
    switch (act) {
      case "add":
        list.push(newQuestion(b.dataset.type)); rerender();
        setTimeout(() => { const el = $("eq" + (list.length - 1)); el.scrollIntoView({ behavior: "smooth", block: "center" }); el.querySelector("textarea").focus(); }, 50);
        break;
      case "up": [list[i - 1], list[i]] = [list[i], list[i - 1]]; rerender(); break;
      case "down": [list[i + 1], list[i]] = [list[i], list[i + 1]]; rerender(); break;
      case "dupQ": list.splice(i + 1, 0, clone(list[i])); rerender(); break;
      case "del": if (confirm(`Xóa câu ${i + 1}?`)) { list.splice(i, 1); rerender(); } break;
      case "addItem": list[i].items.push({ text: "", answer: true }); rerender(); break;
      case "delItem": list[i].items.splice(+b.dataset.item, 1); rerender(); break;
      case "upload": pendingImgQ = i; $("fileImg").value = ""; $("fileImg").click(); break;
      case "clearImg": list[i].image = ""; rerender(); break;
      case "preview":
        saveNow();
        if (!list.length) { toast("Đề chưa có câu hỏi nào."); break; }
        window.open("play.html?preview=" + encodeURIComponent(q.id), "_blank");
        break;
      case "dupQuiz": {
        const c = clone(q); c.title = q.title + " (bản sao)"; c.id = uniqueId(q.id + "-ban-sao"); c.created = today();
        drafts.unshift(c); cur = c.id; rerender(); toast("Đã nhân bản đề."); break;
      }
      case "delQuiz":
        if (confirm(`Xóa đề “${q.title}”? (Chỉ xóa trong bản nháp; trang web chỉ thay đổi khi bạn tải file mới lên.)`)) {
          drafts = drafts.filter(x => x !== q); cur = drafts.length ? drafts[0].id : null; rerender();
        }
        break;
      case "openImport": $("modalImport").classList.remove("hidden"); $("importText").focus(); break;
    }
  });

  $("qlist").addEventListener("click", e => {
    const it = e.target.closest(".qlist-item"); if (!it) return;
    cur = it.dataset.id; renderList(); renderEditor(); window.scrollTo(0, 0);
  });

  function today() { return new Date().toISOString().slice(0, 10); }

  $("btnNew").addEventListener("click", () => {
    const q = {
      id: uniqueId("de-moi"), title: "Đề ôn tập mới", grade: 6, subject: "Toán học", kind: "Ôn tập",
      author: CFG.defaultAuthor || "", time: 0, shuffle: false, shuffleOptions: true, created: today(),
      description: "", questions: [newQuestion("mc")]
    };
    drafts.unshift(q); cur = q.id; rerender();
    const t = document.querySelector('[data-m="title"]'); t.focus(); t.select();
  });

  // ---------- Ảnh: thu nhỏ rồi lưu thẳng vào đề ----------
  $("fileImg").addEventListener("change", e => {
    const file = e.target.files[0]; if (!file || pendingImgQ === null) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 900, scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        quiz().questions[pendingImgQ].image = c.toDataURL("image/jpeg", 0.82);
        pendingImgQ = null; rerender(); toast("Đã thêm ảnh.");
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  // ---------- Xuất / nhập file ----------
  $("btnExport").addEventListener("click", () => {
    saveNow();
    const issues = [];
    drafts.forEach(q => {
      if (!q.questions.length) issues.push(`“${q.title}”: chưa có câu hỏi`);
      q.questions.forEach((qq, i) => qProblems(qq).forEach(p => issues.push(`“${q.title}” – Câu ${i + 1}: ${p}`)));
    });
    if (issues.length && !confirm("Còn một số chỗ chưa hoàn chỉnh:\n\n• " + issues.slice(0, 12).join("\n• ") +
      (issues.length > 12 ? `\n... và ${issues.length - 12} lỗi khác` : "") + "\n\nVẫn tải file về?")) return;
    const content = "// DỮ LIỆU ĐỀ ÔN TẬP – tạo bởi trang Soạn đề ngày " + new Date().toLocaleString("vi-VN") +
      "\n// Chép file này đè lên quizzes.js của trang web.\nwindow.QUIZZES = " + JSON.stringify(drafts, null, 2) + ";\n";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type: "text/javascript;charset=utf-8" }));
    a.download = "quizzes.js";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast("Đã tải file quizzes.js");
  });

  $("btnImport").addEventListener("click", () => { $("fileImport").value = ""; $("fileImport").click(); });
  $("fileImport").addEventListener("change", e => {
    const file = e.target.files[0]; if (!file) return;
    file.text().then(txt => {
      try {
        const data = JSON.parse(txt.slice(txt.indexOf("["), txt.lastIndexOf("]") + 1));
        if (!Array.isArray(data)) throw new Error();
        if (!confirm(`File có ${data.length} đề. Thay toàn bộ bản nháp hiện tại bằng nội dung file này?`)) return;
        drafts = data; cur = drafts.length ? drafts[0].id : null; rerender(); toast("Đã mở file.");
      } catch (err) { alert("Không đọc được file. Hãy chọn đúng file quizzes.js do trang Soạn đề tạo ra."); }
    });
  });

  $("btnRestore").addEventListener("click", () => {
    if (!confirm("Bỏ toàn bộ bản nháp trên trình duyệt này và lấy lại dữ liệu trong quizzes.js?")) return;
    drafts = clone(getQuizzes()); cur = drafts.length ? drafts[0].id : null; rerender(); toast("Đã lấy lại dữ liệu đang đăng.");
  });

  // ---------- Nhập nhanh từ văn bản ----------
  function parseText(txt) {
    const lines = txt.replace(/\r/g, "").split("\n");
    const blocks = []; let blk = null;
    const head = /^\s*(câu|cau|question)\s*\d+\s*[:.)\-–]?\s*/i;
    lines.forEach(line => {
      if (head.test(line)) { blk = [line.replace(head, "")]; blocks.push(blk); }
      else if (blk) blk.push(line);
    });
    if (!blocks.length && txt.trim()) blocks.push(lines); // chỉ có 1 câu, không có chữ "Câu"
    const out = [];
    blocks.forEach(b => {
      const text = [], options = [], items = []; let answer = -1, answers = null, explain = [], mode = "text";
      b.forEach(raw => {
        const line = raw.trim();
        let m;
        if (!line) return;
        if ((m = line.match(/^(giải thích|lời giải|hướng dẫn( giải)?|giai thich)\s*:\s*(.*)$/i))) { mode = "explain"; if (m[3]) explain.push(m[3]); return; }
        if (mode === "explain") { explain.push(line); return; }
        if ((m = line.match(/^(\*)?\s*([A-F])\s*[.)]\s*(.*)$/)) && (options.length === "ABCDEF".indexOf(m[2]))) {
          if (m[1]) answer = options.length;
          let t = m[3]; if (/\s\*$/.test(t)) { answer = options.length; t = t.replace(/\s*\*$/, ""); }
          options.push(t); return;
        }
        if ((m = line.match(/^([a-h])\s*\)\s*(.*?)\s*\(\s*(đ|đúng|d|dung|s|sai)\s*\)\s*$/i))) {
          items.push({ text: m[2], answer: /^(đ|d)/i.test(m[3]) }); return;
        }
        if ((m = line.match(/^(đáp án|dap an|đ\/a|answer)\s*:\s*(.*)$/i))) {
          const v = m[2].trim();
          if (/^[A-F]$/i.test(v)) answer = "ABCDEF".indexOf(v.toUpperCase());
          else answers = v.split("|").map(s => s.trim()).filter(Boolean);
          return;
        }
        text.push(line);
      });
      const base = { text: text.join("\n"), image: "", explain: explain.join("\n") };
      if (options.length >= 2) out.push(Object.assign(base, { type: "mc", options, answer: Math.max(0, answer), _noAns: answer < 0 }));
      else if (items.length) out.push(Object.assign(base, { type: "tf", items }));
      else if (answers) out.push(Object.assign(base, { type: "short", answers }));
      else if (base.text) out.push(Object.assign(base, { type: "short", answers: [], _noAns: true }));
    });
    return out;
  }

  $("importText").addEventListener("input", () => {
    const r = parseText($("importText").value);
    const c = { mc: 0, tf: 0, short: 0 }; r.forEach(x => c[x.type]++);
    const noAns = r.filter(x => x._noAns).length;
    $("importInfo").innerHTML = r.length
      ? `Nhận diện được <b>${r.length}</b> câu: ${c.mc} câu 4 lựa chọn, ${c.tf} câu đúng/sai, ${c.short} câu trả lời ngắn.` +
        (noAns ? ` <span style="color:var(--warn)">⚠ ${noAns} câu chưa thấy đáp án.</span>` : "")
      : "";
  });
  $("btnDoImport").addEventListener("click", () => {
    const r = parseText($("importText").value);
    if (!r.length) { alert("Chưa nhận diện được câu hỏi nào. Xem lại mẫu cách viết."); return; }
    const q = quiz(); if (!q) return;
    r.forEach(x => { delete x._noAns; q.questions.push(x); });
    $("importText").value = ""; $("importInfo").textContent = "";
    $("modalImport").classList.add("hidden");
    rerender(); toast(`Đã thêm ${r.length} câu hỏi.`);
  });
  $("btnCloseImport").addEventListener("click", () => $("modalImport").classList.add("hidden"));
  $("modalImport").addEventListener("click", e => { if (e.target.id === "modalImport") $("modalImport").classList.add("hidden"); });

  renderList();
  renderEditor();
})();
