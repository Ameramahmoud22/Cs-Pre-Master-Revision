const lectures = window.lectureData || [];
const questions = window.questionData || [];
const coverage = window.coverageData || {};

const STORAGE_KEY = "computability-study-progress-v1";
const state = {
  view: "dashboard",
  quiz: null,
  search: "",
};

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { attempts: {}, recent: [], theme: "light", examResults: [] }; }
  catch { return { attempts: {}, recent: [], theme: "light", examResults: [] }; }
}
function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}
let progress = loadProgress();
if (progress.theme === "dark") document.body.classList.add("dark");

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 1800);
}

function chapterName(id) {
  const lecture = lectures.find(item => item.id === id);
  return lecture ? `Chapter ${id} – ${lecture.title}` : "Unmapped";
}

function acceptedAnswers(question) {
  if (Array.isArray(question.acceptedAnswers) && question.acceptedAnswers.length) {
    return question.acceptedAnswers.map(String);
  }
  return question.correctAnswer == null ? [] : [String(question.correctAnswer)];
}

function isCorrectAnswer(question, answer) {
  return acceptedAnswers(question).some(label => label.toUpperCase() === String(answer).toUpperCase());
}

function correctAnswerDisplay(question) {
  return acceptedAnswers(question).join(" or ");
}

function attemptStats() {
  const attempts = Object.values(progress.attempts || {});
  const attempted = attempts.filter(a => a.status === "correct" || a.status === "incorrect");
  const correct = attempted.filter(a => a.correct).length;
  return {
    attempted: attempted.length,
    correct,
    incorrect: attempted.length - correct,
    accuracy: attempted.length ? Math.round(correct / attempted.length * 100) : 0,
  };
}

function getWeakAndStrong() {
  const values = [];
  for (const lecture of lectures) {
    const ids = questions.filter(q => q.chapterId === lecture.id).map(q => q.id);
    const attempts = ids.map(id => progress.attempts[id]).filter(a => a && (a.status === "correct" || a.status === "incorrect"));
    if (!attempts.length) continue;
    const correct = attempts.filter(a => a.correct).length;
    values.push({ id: lecture.id, title: lecture.title, accuracy: Math.round(correct / attempts.length * 100) });
  }
  return {
    weak: [...values].sort((a, b) => a.accuracy - b.accuracy).slice(0, 3),
    strong: [...values].sort((a, b) => b.accuracy - a.accuracy).slice(0, 3),
  };
}

function recordAttempt(question, selected, correct, mode = "practice", statusOverride = null) {
  progress.attempts[question.id] = {
    selected,
    correct,
    status: statusOverride || (correct ? "correct" : "incorrect"),
    mode,
    timestamp: Date.now(),
  };
  progress.recent = [{ questionId: question.id, correct, timestamp: Date.now(), mode }, ...(progress.recent || [])].slice(0, 10);
  saveProgress(progress);
}

function renderDashboard() {
  const stats = attemptStats();
  const weakStrong = getWeakAndStrong();
  const attemptedIds = Object.entries(progress.attempts || {})
    .filter(([, attempt]) => attempt.status === "correct" || attempt.status === "incorrect")
    .map(([id]) => id);
  const overall = questions.length ? Math.round(attemptedIds.length / questions.length * 100) : 0;
  const recent = (progress.recent || []).slice(0, 5);
  document.getElementById("app").innerHTML = `
    <div class="page-head"><div><h1>Study Dashboard</h1><p>Computability Theory · Pre-Master</p></div></div>
    <div class="cards">
      <div class="card stat-card"><div class="label">Lectures processed</div><div class="value">${lectures.length}</div><div class="meta">${coverage.processedLectureFiles?.length || 0} source files</div></div>
      <div class="card stat-card"><div class="label">Extracted questions</div><div class="value">${questions.length}</div><div class="meta">${coverage.verifiedAnswerCount || 0} answers verified${coverage.verifiedWithNoteCount ? ` · ${coverage.verifiedWithNoteCount} with source notes` : ""}</div></div>
      <div class="card stat-card"><div class="label">Questions attempted</div><div class="value">${stats.attempted}</div><div class="meta">${overall}% of the bank</div></div>
      <div class="card stat-card"><div class="label">Overall accuracy</div><div class="value">${stats.accuracy}%</div><div class="meta">${stats.correct} correct · ${stats.incorrect} incorrect</div></div>
    </div>
    <div style="height:16px"></div>
    <div class="grid-2">
      <div class="card section-card">
        <h2>Continue studying</h2>
        <div class="progress-track"><div class="progress-fill" style="width:${overall}%"></div></div>
        <p class="muted">${overall}% of the question bank attempted</p>
        <div class="quick-grid">
          <button class="quick-action" data-quick="random"><strong>Random quiz</strong><span>Mixed questions</span></button>
          <button class="quick-action" data-quick="exams"><strong>Final exams</strong><span>${coverage.examFiles?.length || 0} source exams</span></button>
          <button class="quick-action" data-quick="incorrect"><strong>Review mistakes</strong><span>${stats.incorrect} incorrect answers</span></button>
          <button class="quick-action" data-quick="chapters"><strong>Browse chapters</strong><span>${lectures.length} chapters available</span></button>
        </div>
      </div>
      <div class="card section-card">
        <h3>Recent quiz results</h3>
        ${recent.length ? recent.map(item => {
          const q = questions.find(question => question.id === item.questionId);
          const attempt = progress.attempts[item.questionId];
          const resultClass = attempt?.status === "correct" ? "success" : attempt?.status === "incorrect" ? "danger" : "warning";
          const resultText = attempt?.status === "correct" ? "Correct"
            : attempt?.status === "incorrect" ? "Incorrect"
            : attempt?.status === "unanswered" ? "Unanswered"
            : q?.verificationStatus === "needs_verification" ? "Answer key unavailable"
            : "Not scored";
          return `<div class="list-row"><span>${escapeHTML(q?.text?.slice(0, 58) || "Question")}…</span><span class="badge ${resultClass}">${resultText}</span></div>`;
        }).join("") : `<p class="muted">No attempts yet. Start a practice session.</p>`}
      </div>
    </div>
    <div style="height:16px"></div>
    <div class="grid-2">
      <div class="card section-card"><h3>Weakest chapters</h3>${weakStrong.weak.length ? weakStrong.weak.map(item => performanceRow(item.title, item.accuracy)).join("") : `<p class="muted">Attempt questions to identify weak areas.</p>`}</div>
      <div class="card section-card"><h3>Strongest chapters</h3>${weakStrong.strong.length ? weakStrong.strong.map(item => performanceRow(item.title, item.accuracy)).join("") : `<p class="muted">Attempt questions to identify strong areas.</p>`}</div>
    </div>
  `;
  bindQuickActions();
  updateHeaderProgress();
}

function performanceRow(title, accuracy) {
  return `<div class="bar-row"><div class="bar-row-header"><span>${escapeHTML(title)}</span><span>${accuracy}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${accuracy}%"></div></div></div>`;
}

function bindQuickActions() {
  document.querySelectorAll("[data-quick]").forEach(button => button.addEventListener("click", () => {
    const action = button.dataset.quick;
    if (action === "random") startRandomQuiz(10);
    if (action === "exams") navigate("exams");
    if (action === "incorrect") startIncorrectQuiz();
    if (action === "chapters") navigate("lectures");
  }));
}

function renderLectures() {
  document.getElementById("app").innerHTML = `
    <div class="page-head"><div><h1>Lecture Summaries</h1><p>${lectures.length} processed chapter lectures</p></div></div>
    <div class="lecture-grid">${lectures.map(lecture => `
      <div class="card lecture-card" data-lecture="${lecture.id}">
        <div class="lecture-number">${lecture.number}</div>
        <h3>${escapeHTML(lecture.title)}</h3>
        <p>${escapeHTML((lecture.quickRevision?.summary || lecture.summary || "").replace(/\n/g," ").slice(0, 150))}</p>
        <span class="badge">${lecture.quickRevision?.notes?.length || 0} revision points · ${lecture.topics.length} slides</span>
      </div>
    `).join("")}</div>
  `;
  document.querySelectorAll("[data-lecture]").forEach(card => card.addEventListener("click", () => renderLectureDetail(Number(card.dataset.lecture))));
}

function renderLectureDetail(id) {
  const lecture = lectures.find(item => item.id === id);
  if (!lecture) return;
  const firstTopic = lecture.topics[0];
  const revision = lecture.quickRevision;
  document.getElementById("app").innerHTML = `
    <div class="page-head">
      <div><h1>Lecture ${lecture.number}: ${escapeHTML(lecture.title)}</h1><p>Quick revision notes and original slide references</p></div>
      <button class="secondary-btn" id="backLectures">← All lectures</button>
    </div>
    <section class="card lecture-revision">
      <span class="badge">Quick revision</span>
      <p class="revision-summary">${escapeHTML(revision.summary)}</p>
      <div class="revision-columns">
        <div><h3>Whole-lecture revision points</h3><ul>${revision.notes.map(note => `<li>${escapeHTML(note)}</li>`).join("")}</ul></div>
        <div><h3>Rules and formulas</h3><ul>${revision.rules.map(rule => `<li>${escapeHTML(rule)}</li>`).join("")}</ul></div>
      </div>
      <p class="muted">Based on ${escapeHTML(revision.sourceSlides)} in the lecture file.</p>
    </section>
    <div class="lecture-detail">
      <aside class="card topic-nav">${lecture.topics.map(topic => `<button data-topic="${topic.number}">Slide ${topic.number}: ${escapeHTML(topic.title)}</button>`).join("")}</aside>
      <article class="card topic-content" id="topicContent"></article>
    </div>
  `;
  document.getElementById("backLectures").onclick = () => renderLectures();
  function showTopic(topic) {
    const related = questions.filter(q => q.chapterId === lecture.id).slice(0, 6);
    document.getElementById("topicContent").innerHTML = `
      <span class="badge">Slide ${topic.number}</span>
      <h2>${escapeHTML(topic.title)}</h2>
      <h3>Original slide text</h3>
      <pre>${escapeHTML(topic.text)}</pre>
      ${related.length ? `<h3>Related exam and bank questions</h3><ul>${related.map(q => `<li><button class="secondary-btn" data-jump-question="${q.id}" style="margin:3px 0">${escapeHTML(q.text.slice(0, 90))}…</button></li>`).join("")}</ul>` : ""}
      ${lecture.sourceFiles.map(file => `<a class="source-link" href="${encodeURI(file)}" target="_blank">View original lecture: ${escapeHTML(file)}</a>`).join("")}
    `;
    document.querySelectorAll("[data-jump-question]").forEach(button => button.onclick = () => {
      navigate("questions");
      setTimeout(() => document.querySelector(`[data-question-id="${button.dataset.jumpQuestion}"]`)?.scrollIntoView({behavior:"smooth"}), 50);
    });
  }
  document.querySelectorAll("[data-topic]").forEach(button => button.onclick = () => showTopic(lecture.topics.find(t => t.number === Number(button.dataset.topic))));
  if (firstTopic) showTopic(firstTopic);
}

function renderQuestions() {
  document.getElementById("app").innerHTML = `
    <div class="page-head"><div><h1>Question Bank</h1><p>${questions.length} source questions with filters and explanations</p></div></div>
    <div class="toolbar">
      <input id="questionSearch" type="search" placeholder="Search question text or source…">
      <select id="chapterFilter"><option value="">All chapters</option>${lectures.map(l => `<option value="${l.id}">Chapter ${l.id}</option>`).join("")}<option value="none">Unmapped</option></select>
      <select id="typeFilter"><option value="">All types</option><option value="mcq">MCQ</option><option value="problem">Problem/Theory</option></select>
      <select id="sourceFilter"><option value="">All sources</option>${[...new Set(questions.map(q => q.sourceFilename))].map(source => `<option>${escapeHTML(source)}</option>`).join("")}</select>
    </div>
    <div class="question-list" id="questionList"></div>
  `;
  const apply = () => {
    const term = document.getElementById("questionSearch").value.toLowerCase();
    const chapter = document.getElementById("chapterFilter").value;
    const type = document.getElementById("typeFilter").value;
    const source = document.getElementById("sourceFilter").value;
    const filtered = questions.filter(q =>
      (!term || `${q.text} ${q.sourceFilename} ${chapterName(q.chapterId)} ${q.topicId || ""}`.toLowerCase().includes(term)) &&
      (!chapter || (chapter === "none" ? q.chapterId == null : q.chapterId === Number(chapter))) &&
      (!type || q.type === type) &&
      (!source || q.sourceFilename === source)
    );
    const list = document.getElementById("questionList");
    list.innerHTML = filtered.length ? filtered.map((q, index) => questionCard(q, index)).join("") : `<div class="card empty">No matching questions.</div>`;
    bindQuestionCards(list);
  };
  ["questionSearch","chapterFilter","typeFilter","sourceFilter"].forEach(id => document.getElementById(id).oninput = apply);
  document.getElementById("questionSearch").onchange = apply;
  apply();
}

function questionCard(q, index = 0) {
  const attempted = progress.attempts[q.id];
  const choiceHtml = q.choices?.length ? `<div class="choice-list">${q.choices.map(choice => `
    <button class="choice" data-choice="${choice.label}" data-question="${q.id}"><strong>${choice.label}</strong>. ${escapeHTML(choice.text)}</button>
  `).join("")}</div>` : `
    <textarea class="open-answer" data-open="${q.id}" placeholder="Write your answer, then reveal the source solution…"></textarea>
  `;
  return `
    <article class="card question-card" data-question-id="${q.id}">
      <div class="question-card-head">
        <div><span class="badge">${escapeHTML(q.type.toUpperCase())}</span> <span class="badge ${q.verificationStatus?.startsWith("verified") ? "success" : "warning"}">${q.verificationStatus === "verified_with_note" ? "Verified with source note" : q.verificationStatus === "verified" ? "Verified" : "Needs verification"}</span></div>
        <span class="muted">#${q.id}</span>
      </div>
      <h3>${escapeHTML(q.text)}</h3>
      ${choiceHtml}
      ${q.choices?.length ? `<div style="margin-top:10px"><button class="primary-btn" data-submit="${q.id}">Submit answer</button></div>` : `<div style="margin-top:10px"><button class="primary-btn" data-reveal="${q.id}">Reveal source answer</button></div>`}
      <div id="feedback-${q.id}">${attempted ? feedbackHtml(q, attempted.selected) : ""}</div>
      <div class="question-meta">
        <span class="badge">${escapeHTML(chapterName(q.chapterId))}</span>
        ${q.examYear ? `<span class="badge">${q.examYear} exam</span>` : ""}
        <span class="badge">${escapeHTML(q.sourceFilename)}</span>
      </div>
    </article>
  `;
}

function bindQuestionCards(root) {
  root.querySelectorAll("[data-choice]").forEach(choice => choice.onclick = () => {
    const qid = choice.dataset.question;
    root.querySelectorAll(`[data-question="${qid}"]`).forEach(item => item.classList.remove("selected"));
    choice.classList.add("selected");
  });
  root.querySelectorAll("[data-submit]").forEach(button => button.onclick = () => {
    const q = questions.find(item => item.id === button.dataset.submit);
    const selected = root.querySelector(`[data-question="${q.id}"].selected`)?.dataset.choice;
    if (!selected) { toast("Select an answer first."); return; }
    submitQuestion(q, selected, root);
  });
  root.querySelectorAll("[data-reveal]").forEach(button => button.onclick = () => {
    const q = questions.find(item => item.id === button.dataset.reveal);
    recordAttempt(q, "revealed", null, "source-review", "needs_verification");
    const box = root.querySelector(`#feedback-${q.id}`);
    if (box) box.innerHTML = feedbackHtml(q, "revealed");
  });
}

function submitQuestion(q, selected, root = document) {
  if (!q.correctAnswer) {
    recordAttempt(q, selected, null, "practice", "needs_verification");
  }
  const correct = Boolean(q.correctAnswer) && isCorrectAnswer(q, selected);
  if (q.correctAnswer) recordAttempt(q, selected, correct);
  root.querySelectorAll(`[data-question="${q.id}"]`).forEach(choice => {
    const label = choice.dataset.choice;
    choice.classList.remove("selected");
    if (q.correctAnswer && isCorrectAnswer(q, label)) choice.classList.add("correct");
    if (q.correctAnswer && label === selected && !correct) choice.classList.add("incorrect");
  });
  const box = root.querySelector(`#feedback-${q.id}`);
  if (box) box.innerHTML = feedbackHtml(q, selected);
  else {
    const card = root.querySelector(`[data-question-id="${q.id}"]`);
    const meta = card?.querySelector(".question-meta");
    if (meta) meta.insertAdjacentHTML("beforebegin", feedbackHtml(q, selected));
  }
  updateHeaderProgress();
}

function feedbackHtml(q, selected) {
  if (!q.choices?.length) {
    return `<div class="feedback">
      <p><strong>Source answer / solution</strong></p>
      <pre>${escapeHTML(q.correctAnswer || q.explanation)}</pre>
      ${q.answerEvidence ? `<p class="muted"><strong>Verified against:</strong> ${escapeHTML(q.answerEvidence)}</p>` : ""}
      <p><strong>Related chapter:</strong> ${escapeHTML(chapterName(q.chapterId))}</p>
      ${q.sourceFilename ? `<p class="muted">Source: ${escapeHTML(q.sourceFilename)}</p>` : ""}
    </div>`;
  }
  if (!q.correctAnswer) {
    return `<div class="feedback" style="background:var(--warning-soft);border:1px solid var(--warning)">
      <p><strong>Answer needs verification</strong></p>
      ${selected ? `<p><strong>Your answer:</strong> ${escapeHTML(selected)}</p>` : ""}
      <p>${escapeHTML(q.explanation)}</p>
      <p><strong>Related chapter:</strong> ${escapeHTML(chapterName(q.chapterId))}</p>
      ${q.topicId ? `<p><strong>Topic:</strong> ${escapeHTML(q.topicId)}</p>` : ""}
      <button class="secondary-btn" data-review="${q.chapterId || ""}">Review this topic</button>
    </div>`;
  }
  if (!selected || selected === "unanswered") {
    return `<div class="feedback" style="background:var(--warning-soft);border:1px solid var(--warning)">
      <p><strong>Unanswered — not scored</strong></p>
      <p><strong>Correct answer:</strong> ${escapeHTML(correctAnswerDisplay(q))}</p>
      <p>${escapeHTML(q.explanation)}</p>
      ${q.answerEvidence ? `<p class="muted"><strong>Verified against:</strong> ${escapeHTML(q.answerEvidence)}</p>` : ""}
    </div>`;
  }
  const correct = selected && isCorrectAnswer(q, selected);
  const selectedChoice = q.choices.find(c => c.label === selected);
  const incorrectText = q.incorrectExplanations?.[selected] || (selectedChoice ? `Option ${selected} does not match the verified or source answer.` : "");
  return `<div class="feedback ${correct ? "correct-feedback" : "incorrect-feedback"}">
    <p><strong>${correct ? "Correct" : "Incorrect"}</strong></p>
    ${!correct && selected ? `<p><strong>Your answer:</strong> ${escapeHTML(selected)}${selectedChoice ? ` – ${escapeHTML(selectedChoice.text)}` : ""}</p>` : ""}
    <p><strong>Correct answer:</strong> ${escapeHTML(correctAnswerDisplay(q))}</p>
    <p>${escapeHTML(q.explanation)}</p>
    ${q.answerEvidence ? `<p class="muted"><strong>Verified against:</strong> ${escapeHTML(q.answerEvidence)}</p>` : ""}
    ${!correct && selected ? `<p><strong>Why your answer is wrong:</strong> ${escapeHTML(incorrectText)}</p>` : ""}
    <p><strong>Related chapter:</strong> ${escapeHTML(chapterName(q.chapterId))}</p>
    ${q.topicId ? `<p><strong>Topic:</strong> ${escapeHTML(q.topicId)}</p>` : ""}
    ${q.slideNumber ? `<p><strong>Slide:</strong> ${q.slideNumber}</p>` : ""}
    <button class="secondary-btn" data-review="${q.chapterId || ""}">Review this topic</button>
  </div>`;
}

function renderExams() {
  const examYears = [...new Set(questions.filter(q => q.examYear).map(q => q.examYear))].sort();
  document.getElementById("app").innerHTML = `
    <div class="page-head"><div><h1>Previous Final Exams</h1><p>Interactive simulations from the available source exams</p></div></div>
    <div class="exam-grid">${examYears.map(year => {
      const items = questions.filter(q => q.examYear === year);
      return `<div class="card exam-card">
        <span class="badge">${year}</span>
        <h3>Computability Final Exam ${year}</h3>
        <p>${items.length} extracted questions · ${items.filter(q => q.type === "mcq").length} MCQ/problem items</p>
        <button class="primary-btn" data-start-exam="${year}">Start exam</button>
      </div>`;
    }).join("")}</div>
  `;
  document.querySelectorAll("[data-start-exam]").forEach(button => button.onclick = () => startExam(button.dataset.startExam));
}

function startExam(year) {
  const items = questions.filter(q => q.examYear === year).sort((a, b) =>
    (a.examSectionNumber || 99) - (b.examSectionNumber || 99) ||
    (a.examPartOrder || a.examQuestionNumber || 0) - (b.examPartOrder || b.examQuestionNumber || 0)
  );
  startQuiz(items, { title: `Computability Final Exam ${year}`, exam: true, timerMinutes: 180 });
}

function renderPractice() {
  document.getElementById("app").innerHTML = `
    <div class="page-head"><div><h1>Practice Modes</h1><p>Create a quiz from the source question bank</p></div></div>
    <div class="card section-card practice-panel">
      <div class="practice-options">
        <label>Chapter<select id="practiceChapter"><option value="">All chapters</option>${lectures.map(l => `<option value="${l.id}">Chapter ${l.id}: ${escapeHTML(l.title)}</option>`).join("")}</select></label>
        <label>Question count<input id="practiceCount" type="number" min="1" max="${questions.length}" value="10"></label>
        <label>Question pool<select id="practicePool"><option value="all">All questions</option><option value="unanswered">Unanswered</option><option value="incorrect">Incorrect</option><option value="repeated">Repeated in finals</option></select></label>
      </div>
      <div class="practice-actions">
        <button class="primary-btn" id="chapterPractice">Chapter practice</button>
        <button class="secondary-btn" id="randomPractice">Random practice</button>
        <button class="secondary-btn" id="incorrectPractice">Review mistakes</button>
      </div>
    </div>
  `;
  document.getElementById("chapterPractice").onclick = () => startChapterQuiz();
  document.getElementById("randomPractice").onclick = () => startRandomQuiz(Number(document.getElementById("practiceCount").value), document.getElementById("practicePool").value);
  document.getElementById("incorrectPractice").onclick = startIncorrectQuiz;
}

function poolQuestions(pool) {
  if (pool === "unanswered") return questions.filter(q => !progress.attempts[q.id]);
  if (pool === "incorrect") return questions.filter(q => progress.attempts[q.id]?.status === "incorrect");
  if (pool === "repeated") return questions.filter(q => q.appearances > 1);
  return questions;
}

function startRandomQuiz(count = 10, pool = "all") {
  let poolItems = poolQuestions(pool);
  if (!poolItems.length) { toast("No questions match this practice pool."); return; }
  const numericCount = Number.isFinite(Number(count)) ? Math.floor(Number(count)) : 10;
  const safeCount = Math.max(1, Math.min(numericCount || 10, poolItems.length));
  poolItems = [...poolItems].sort(() => Math.random() - 0.5).slice(0, safeCount);
  startQuiz(poolItems, { title: "Random Practice", exam: false });
}

function startChapterQuiz() {
  const chapter = Number(document.getElementById("practiceChapter")?.value);
  const countInput = Number(document.getElementById("practiceCount")?.value);
  const count = Number.isFinite(countInput) && countInput > 0 ? Math.floor(countInput) : 10;
  let items = chapter ? questions.filter(q => q.chapterId === chapter) : questions;
  if (!items.length) { toast("No questions are mapped to this chapter."); return; }
  items = [...items].sort(() => Math.random() - 0.5).slice(0, Math.max(1, Math.min(count, items.length)));
  startQuiz(items, { title: chapter ? `Chapter ${chapter} Practice` : "Comprehensive Practice", exam: false });
}

function startIncorrectQuiz() {
  const items = questions.filter(q => progress.attempts[q.id]?.status === "incorrect");
  if (!items.length) { toast("No incorrect answers are currently tracked."); return; }
  startQuiz(items, { title: "Incorrect Questions Review", exam: false });
}

function startQuiz(items, options) {
  state.quiz = { items, index: 0, answers: {}, submitted: false, options, remaining: options.timerMinutes ? options.timerMinutes * 60 : null };
  renderQuiz();
  if (state.quiz.remaining) {
    clearInterval(state.quiz.timer);
    state.quiz.timer = setInterval(() => {
      state.quiz.remaining--;
      const timer = document.getElementById("quizTimer");
      if (timer) timer.textContent = formatTime(state.quiz.remaining);
      if (state.quiz.remaining <= 0) finishQuiz();
    }, 1000);
  }
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

function renderQuiz() {
  const quiz = state.quiz;
  const q = quiz.items[quiz.index];
  const selected = quiz.answers[q.id];
  document.getElementById("app").innerHTML = `
    <div class="quiz-shell">
      <div class="page-head"><div><h1>${escapeHTML(quiz.options.title)}</h1><p>${quiz.options.exam ? "Exam mode — answers are revealed after submission" : "Immediate practice mode"}</p></div>${quiz.remaining ? `<strong id="quizTimer">${formatTime(quiz.remaining)}</strong>` : ""}</div>
      <div class="quiz-progress"><span>${quiz.index + 1} / ${quiz.items.length}</span><div class="progress-track"><div class="progress-fill" style="width:${((quiz.index + 1) / quiz.items.length) * 100}%"></div></div></div>
      <article class="card question-card">
        <div class="question-card-head"><span class="badge">${escapeHTML(q.type.toUpperCase())}</span><span class="badge">${escapeHTML(q.sourceFilename)}</span></div>
        <h3>${escapeHTML(q.text)}</h3>
        ${q.choices?.length ? `<div class="choice-list">${q.choices.map(choice => `<button class="choice ${selected === choice.label ? "selected" : ""}" data-quiz-choice="${choice.label}"><strong>${choice.label}</strong>. ${escapeHTML(choice.text)}</button>`).join("")}</div>` : `<textarea class="open-answer" id="quizOpenAnswer" placeholder="Write an answer…">${escapeHTML(selected || "")}</textarea>`}
        <div style="margin-top:14px;display:flex;justify-content:space-between;gap:8px">
          <button class="secondary-btn" id="quizPrev" ${quiz.index === 0 ? "disabled" : ""}>Previous</button>
          ${quiz.index < quiz.items.length - 1 ? `<button class="primary-btn" id="quizNext">Next</button>` : `<button class="primary-btn" id="quizSubmit">${quiz.options.exam ? "Submit exam" : "Finish practice"}</button>`}
        </div>
      </article>
    </div>
  `;
  document.querySelectorAll("[data-quiz-choice]").forEach(button => button.onclick = () => {
    quiz.answers[q.id] = button.dataset.quizChoice;
    renderQuiz();
  });
  const open = document.getElementById("quizOpenAnswer");
  if (open) open.oninput = () => quiz.answers[q.id] = open.value;
  document.getElementById("quizPrev").onclick = () => { if (quiz.index > 0) { quiz.index--; renderQuiz(); } };
  const next = document.getElementById("quizNext");
  if (next) next.onclick = () => { quiz.index++; renderQuiz(); };
  const submit = document.getElementById("quizSubmit");
  if (submit) submit.onclick = finishQuiz;
}

function finishQuiz() {
  const quiz = state.quiz;
  if (!quiz) return;
  clearInterval(quiz.timer);
  let correctCount = 0;
  const details = [];
  quiz.items.forEach(q => {
    const answer = quiz.answers[q.id];
    let correct = false;
    if (q.choices?.length && q.correctAnswer) {
      correct = Boolean(answer && isCorrectAnswer(q, answer));
      if (correct) correctCount++;
      recordAttempt(q, answer || "unanswered", correct, quiz.options.exam ? "exam" : "quiz", answer ? null : "unanswered");
    } else if (q.choices?.length && !q.correctAnswer) {
      recordAttempt(q, answer || "unanswered", null, quiz.options.exam ? "exam" : "quiz", "needs_verification");
    }
    details.push({ q, answer, correct });
  });
  const scoredCount = details.filter(d => d.q.choices?.length && d.q.correctAnswer).length;
  const accuracy = scoredCount ? Math.round(correctCount / scoredCount * 100) : 0;
  const unanswered = details.filter(d => d.q.choices?.length && d.q.correctAnswer && !d.answer).length;
  const unverified = details.filter(d =>
    (d.q.choices?.length && !d.q.correctAnswer) ||
    (!d.q.choices?.length && d.answer)
  ).length;
  const incorrect = details.filter(d => d.q.choices?.length && d.q.correctAnswer && d.answer && !d.correct).length;
  if (quiz.options.exam) {
    progress.examResults = [{ year: quiz.options.title, score: accuracy, correct: correctCount, total: quiz.items.length, timestamp: Date.now() }, ...(progress.examResults || [])].slice(0, 20);
    saveProgress(progress);
  }
  document.getElementById("app").innerHTML = `
    <div class="quiz-shell">
      <div class="page-head"><div><h1>${escapeHTML(quiz.options.title)} — Results</h1><p>${accuracy}% accuracy</p></div><button class="secondary-btn" id="resultsBack">Back to practice</button></div>
      <div class="cards" style="grid-template-columns:repeat(4,1fr)">
        <div class="card stat-card"><div class="label">Score</div><div class="value">${correctCount}/${scoredCount}</div></div>
        <div class="card stat-card"><div class="label">Accuracy</div><div class="value">${accuracy}%</div></div>
        <div class="card stat-card"><div class="label">Incorrect</div><div class="value">${incorrect}</div></div>
        <div class="card stat-card"><div class="label">Unanswered / unverified</div><div class="value">${unanswered + unverified}</div></div>
      </div>
      <div style="height:14px"></div>
      <div class="question-list">${details.map(({q, answer, correct}) => `
        <article class="card question-card">
          <h3>${escapeHTML(q.text)}</h3>
          ${q.choices?.length ? `<div class="choice-list">${q.choices.map(choice => `<button class="choice ${q.correctAnswer && isCorrectAnswer(q, choice.label) ? "correct" : ""} ${q.correctAnswer && choice.label === answer && !correct ? "incorrect" : ""}" disabled><strong>${choice.label}</strong>. ${escapeHTML(choice.text)}</button>`).join("")}</div>` : ""}
          ${feedbackHtml(q, answer)}
        </article>
      `).join("")}</div>
    </div>
  `;
  document.getElementById("resultsBack").onclick = () => navigate("practice");
  updateHeaderProgress();
}

function renderPerformance() {
  const stats = attemptStats();
  const chapterStats = lectures.map(lecture => {
    const ids = questions.filter(q => q.chapterId === lecture.id).map(q => q.id);
    const attempted = ids.map(id => progress.attempts[id]).filter(a => a && (a.status === "correct" || a.status === "incorrect"));
    const correct = attempted.filter(a => a.correct).length;
    return { lecture, total: ids.length, attempted: attempted.length, correct, incorrect: attempted.length - correct, accuracy: attempted.length ? Math.round(correct / attempted.length * 100) : 0 };
  });
  document.getElementById("app").innerHTML = `
    <div class="page-head"><div><h1>Performance</h1><p>Chapter-level progress and weakness analysis</p></div></div>
    <div class="cards">
      <div class="card stat-card"><div class="label">Attempted</div><div class="value">${stats.attempted}</div></div>
      <div class="card stat-card"><div class="label">Correct</div><div class="value">${stats.correct}</div></div>
      <div class="card stat-card"><div class="label">Accuracy</div><div class="value">${stats.accuracy}%</div></div>
      <div class="card stat-card"><div class="label">Exam results</div><div class="value">${(progress.examResults || []).length}</div></div>
    </div>
    <div style="height:16px"></div>
    <div class="card section-card">
      <h3>Chapter accuracy</h3>
      <div class="chart-bars">${chapterStats.map((item, i) => `<div class="chart-bar" style="height:${Math.max(item.accuracy, 3)}%" title="${escapeHTML(item.lecture.title)}: ${item.accuracy}%"><span>${item.lecture.number}</span></div>`).join("")}</div>
    </div>
    <div style="height:16px"></div>
    <div class="performance-grid">${chapterStats.map(item => `
      <div class="card chapter-performance">
        <strong>Ch. ${item.lecture.number}</strong>
        <h3>${escapeHTML(item.lecture.title)}</h3>
        ${performanceRow("Accuracy", item.accuracy)}
        <p class="muted">${item.attempted}/${item.total} attempted · ${item.correct} correct · ${item.incorrect} incorrect</p>
        <button class="secondary-btn" data-practice-chapter="${item.lecture.id}">Practice chapter</button>
      </div>
    `).join("")}</div>
  `;
  document.querySelectorAll("[data-practice-chapter]").forEach(button => button.onclick = () => {
    navigate("practice");
    setTimeout(() => {
      const select = document.getElementById("practiceChapter");
      if (select) select.value = button.dataset.practiceChapter;
    }, 0);
  });
}

function renderCoverage() {
  document.getElementById("app").innerHTML = `
    <div class="page-head"><div><h1>Content Coverage Report</h1><p>Traceability and processing status</p></div></div>
    <div class="cards">
      <div class="card stat-card"><div class="label">Extracted questions</div><div class="value">${coverage.questionCount}</div></div>
      <div class="card stat-card"><div class="label">Unique questions</div><div class="value">${coverage.uniqueQuestionCount}</div></div>
      <div class="card stat-card"><div class="label">Verified answers</div><div class="value">${coverage.verifiedAnswerCount}</div><div class="meta">${coverage.verifiedWithNoteCount || 0} with source notes</div></div>
      <div class="card stat-card"><div class="label">Need verification</div><div class="value">${coverage.needsVerificationCount}</div></div>
    </div>
    <div style="height:16px"></div>
    <div class="card section-card">
      <h3>Lecture and chapter files</h3>
      <table class="coverage-table"><thead><tr><th>File</th><th>Status</th></tr></thead><tbody>${coverage.processedLectureFiles.map(item => `<tr><td>${escapeHTML(item.path)}</td><td><span class="badge ${item.status === "missing" ? "danger" : "success"}">${escapeHTML(item.status)}</span></td></tr>`).join("")}</tbody></table>
    </div>
    <div style="height:16px"></div>
    <div class="card section-card">
      <h3>Exam and question-bank files</h3>
      <table class="coverage-table"><thead><tr><th>File</th><th>Status</th></tr></thead><tbody>${[...(coverage.examFiles || []), ...(coverage.bankFiles || [])].map(item => `<tr><td>${escapeHTML(item.path)}</td><td><span class="badge ${item.status === "processed" || item.status.includes("extracted") ? "success" : "warning"}">${escapeHTML(item.status)}</span></td></tr>`).join("")}</tbody></table>
    </div>
    <div style="height:16px"></div>
    <div class="grid-3">
      <div class="card section-card"><strong>Repeated questions</strong><div class="value">${coverage.repeatedQuestionCount}</div></div>
      <div class="card section-card"><strong>Mapped questions</strong><div class="value">${coverage.mappedCount}</div></div>
      <div class="card section-card"><strong>Unmapped questions</strong><div class="value">${coverage.unmappedCount}</div></div>
    </div>
  `;
}

function updateHeaderProgress() {
  const stats = attemptStats();
  const el = document.getElementById("headerProgress");
  if (el) el.textContent = `${stats.attempted}/${questions.length} answered · ${stats.accuracy}% accuracy`;
}

function navigate(view) {
  state.view = view;
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  document.getElementById("sidebar").classList.remove("open");
  if (view === "dashboard") renderDashboard();
  if (view === "lectures") renderLectures();
  if (view === "questions") renderQuestions();
  if (view === "exams") renderExams();
  if (view === "practice") renderPractice();
  if (view === "performance") renderPerformance();
  if (view === "coverage") renderCoverage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item").forEach(button => button.onclick = () => navigate(button.dataset.view));
document.getElementById("menuButton").onclick = () => document.getElementById("sidebar").classList.toggle("open");
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("dark");
  progress.theme = document.body.classList.contains("dark") ? "dark" : "light";
  saveProgress(progress);
  document.querySelector("#themeToggle span").textContent = progress.theme === "dark" ? "Light mode" : "Dark mode";
};
document.querySelector("#themeToggle span").textContent = progress.theme === "dark" ? "Light mode" : "Dark mode";

document.getElementById("globalSearch").oninput = event => {
  state.search = event.target.value;
  if (state.search.trim()) navigate("questions");
  setTimeout(() => {
    const input = document.getElementById("questionSearch");
    if (input) { input.value = state.search; input.dispatchEvent(new Event("input")); }
  }, 0);
};

document.addEventListener("click", event => {
  const reviewButton = event.target.closest("[data-review]");
  if (reviewButton) {
    const chapter = Number(reviewButton.dataset.review);
    navigate("lectures");
    setTimeout(() => { if (chapter) renderLectureDetail(chapter); }, 0);
  }
});

navigate("dashboard");
