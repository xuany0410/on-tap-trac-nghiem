// Trang chủ: danh sách đề + bộ lọc
(function () {
  const all = getQuizzes();
  const st = { level: "", grade: "", subject: "", kind: "", q: "", sort: "newest" };
  const $ = id => document.getElementById(id);

  // Thống kê
  $("slogan").textContent = CFG.slogan;
  $("stQuiz").textContent = all.length;
  $("stQ").textContent = all.reduce((s, x) => s + (x.questions || []).length, 0);
  $("stSub").textContent = new Set(all.map(x => x.subject)).size;

  // Danh sách môn / loại chỉ lấy những gì đang có đề
  const subjects = [...new Set(all.map(x => x.subject).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "vi"));
  const kinds = [...new Set(all.map(x => x.kind).filter(Boolean))];
  $("fSubject").innerHTML = `<option value="">Tất cả môn học</option>` +
    subjects.map(s => `<option>${esc(s)}</option>`).join("");
  $("fKind").innerHTML = `<option value="">Tất cả loại đề</option>` +
    kinds.map(s => `<option>${esc(s)}</option>`).join("");

  function gradesForLevel() {
    return st.level ? LEVEL_GRADES[st.level] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  }
  function renderGradeControls() {
    const gs = gradesForLevel();
    if (st.grade && !gs.includes(+st.grade)) st.grade = "";
    $("fGrade").innerHTML = `<option value="">Tất cả lớp</option>` +
      gs.map(g => `<option value="${g}" ${+st.grade === g ? "selected" : ""}>Lớp ${g}</option>`).join("");
    $("gradeChips").innerHTML = `<span>CHỌN NHANH:</span>` +
      `<button data-g="" class="${st.grade ? "" : "active"}">Tất cả</button>` +
      gs.map(g => `<button data-g="${g}" class="${+st.grade === g ? "active" : ""}">Lớp ${g}</button>`).join("");
    document.querySelectorAll("#levelTabs button").forEach(b =>
      b.classList.toggle("active", b.dataset.level === st.level));
  }

  function matches(x) {
    if (st.level && levelKey(x.grade) !== st.level) return false;
    if (st.grade && +x.grade !== +st.grade) return false;
    if (st.subject && x.subject !== st.subject) return false;
    if (st.kind && x.kind !== st.kind) return false;
    if (st.q) {
      const hay = normAnswer([x.title, x.subject, x.author, x.description, "lớp " + x.grade].join(" "));
      const words = normAnswer(st.q).split(" ").filter(Boolean);
      if (!words.every(w => hay.includes(w))) return false;
    }
    return true;
  }

  function render() {
    let list = all.filter(matches);
    if (st.sort === "newest") list = list.slice().sort((a, b) => String(b.created || "").localeCompare(String(a.created || "")));
    if (st.sort === "grade") list = list.slice().sort((a, b) => a.grade - b.grade || a.title.localeCompare(b.title, "vi"));
    if (st.sort === "title") list = list.slice().sort((a, b) => a.title.localeCompare(b.title, "vi"));

    $("resultCount").innerHTML = `Tìm thấy <b>${list.length}</b> đề ôn tập`;
    if (!list.length) {
      $("grid").innerHTML = `<div class="empty card" style="grid-column:1/-1"><div class="big">🔎</div>
        <p>Chưa có đề phù hợp với bộ lọc này.</p></div>`;
      return;
    }
    $("grid").innerHTML = list.map(x => {
      const n = (x.questions || []).length;
      const colorIdx = Math.abs([...(x.subject || "")].reduce((s, c) => s + c.charCodeAt(0), 0)) % 6;
      return `<a class="card qcard" href="play.html?id=${encodeURIComponent(x.id)}" style="text-decoration:none;color:inherit">
        <div class="qcard-top bg-${colorIdx}">
          <span class="grade-badge">${esc(levelName(x.grade))} • Lớp ${esc(x.grade)}</span>
          ${subjectIcon(x.subject)}
        </div>
        <div class="qcard-body">
          <div class="qcard-meta">
            <span class="chip">${esc(x.subject)}</span>
            ${x.kind ? `<span class="chip pink">${esc(x.kind)}</span>` : ""}
          </div>
          <h3>${esc(x.title)}</h3>
          ${x.description ? `<p>${esc(x.description)}</p>` : ""}
          <div class="qcard-foot">
            <span>📝 ${n} câu${x.time ? ` · ⏱ ${x.time} phút` : ""}</span>
            <span class="btn btn-primary btn-sm">Làm bài →</span>
          </div>
          ${x.author ? `<small class="muted">✍️ ${esc(x.author)}</small>` : ""}
        </div>
      </a>`;
    }).join("");
  }

  // Sự kiện
  $("levelTabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    st.level = b.dataset.level; renderGradeControls(); render();
  });
  $("gradeChips").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    st.grade = b.dataset.g; renderGradeControls(); render();
  });
  $("fGrade").addEventListener("change", e => { st.grade = e.target.value; renderGradeControls(); render(); });
  $("fSubject").addEventListener("change", e => { st.subject = e.target.value; render(); });
  $("fKind").addEventListener("change", e => { st.kind = e.target.value; render(); });
  $("fSort").addEventListener("change", e => { st.sort = e.target.value; render(); });
  $("fSearch").addEventListener("input", e => { st.q = e.target.value; render(); });
  $("btnReset").addEventListener("click", () => {
    Object.assign(st, { level: "", grade: "", subject: "", kind: "", q: "", sort: "newest" });
    $("fSearch").value = ""; $("fSubject").value = ""; $("fKind").value = ""; $("fSort").value = "newest";
    renderGradeControls(); render();
  });

  renderGradeControls();
  render();
})();
