const topicDiagrams = {
  cells: {
    label: "Cell diagram showing the membrane, cytoplasm, and nucleus",
    markup: `<ellipse cx="145" cy="48" rx="112" ry="33" fill="#eaf7f0" stroke="#64ac83" stroke-width="2"/>
      <ellipse cx="145" cy="48" rx="101" ry="26" fill="#f8fcf8"/>
      <circle cx="158" cy="48" r="15" fill="#d7ccff" stroke="#8871df" stroke-width="2"/>
      <circle cx="158" cy="48" r="4" fill="#8871df"/>
      <circle cx="91" cy="41" r="4" fill="#f2bc77"/><circle cx="112" cy="58" r="3" fill="#9ac8e2"/>
      <circle cx="204" cy="39" r="4" fill="#f2bc77"/><circle cx="195" cy="58" r="3" fill="#9ac8e2"/>
      <path d="M239 25h57" stroke="#64ac83" stroke-width="1.5"/><text x="242" y="19">membrane</text>
      <path d="M173 52l52 24h71" fill="none" stroke="#8871df" stroke-width="1.5"/><text x="231" y="84">nucleus</text>
      <text x="18" y="84">cytoplasm</text>`
  },
  fractions: {
    label: "Fraction diagram showing three out of four equal parts shaded",
    markup: `<text x="18" y="24" class="diagram-kicker">PARTS OF A WHOLE</text>
      <rect x="18" y="34" width="70" height="32" rx="6" fill="#fff1df" stroke="#e1a15e"/>
      <rect x="91" y="34" width="70" height="32" rx="6" fill="#fff1df" stroke="#e1a15e"/>
      <rect x="164" y="34" width="70" height="32" rx="6" fill="#fff1df" stroke="#e1a15e"/>
      <rect x="237" y="34" width="65" height="32" rx="6" fill="#fff" stroke="#e1a15e"/>
      <text x="44" y="55" class="diagram-number">1</text><text x="117" y="55" class="diagram-number">2</text>
      <text x="190" y="55" class="diagram-number">3</text><text x="263" y="55" class="diagram-number">4</text>
      <path d="M20 75h214" stroke="#d58d42" stroke-width="2"/><text x="244" y="81">3 of 4 = ¾</text>`
  },
  ecosystems: {
    label: "Ecosystem energy flow from sunlight to plant, animal, and decomposer",
    markup: `<circle cx="42" cy="43" r="18" fill="#ffe5ae" stroke="#e6ab55" stroke-width="2"/>
      <g stroke="#e6ab55" stroke-width="2"><path d="M42 13v-6M42 79v-6M12 43H6M78 43h-6M21 22l-5-5M68 69l-5-5M63 22l5-5M16 69l5-5"/></g>
      <text x="24" y="82">sunlight</text>
      <path d="M68 43h26m-7-6 7 6-7 6" fill="none" stroke="#81a774" stroke-width="2"/>
      <path d="M111 64V38m0 9-12-9m12 14 12-10" fill="none" stroke="#58a27a" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="100" cy="38" rx="9" ry="5" fill="#a8d7a7"/><ellipse cx="122" cy="43" rx="9" ry="5" fill="#a8d7a7"/>
      <text x="92" y="82">producer</text>
      <path d="M139 43h26m-7-6 7 6-7 6" fill="none" stroke="#81a774" stroke-width="2"/>
      <ellipse cx="195" cy="47" rx="23" ry="14" fill="#f4cba9"/><circle cx="215" cy="37" r="10" fill="#f4cba9"/>
      <circle cx="219" cy="35" r="1.5" fill="#463d38"/><path d="M178 57v7m24-7v7" stroke="#b37b5e" stroke-width="2"/>
      <text x="170" y="82">consumer</text>
      <path d="M227 43h25m-7-6 7 6-7 6" fill="none" stroke="#81a774" stroke-width="2"/>
      <path d="M266 61q2-23 14-21 12-2 14 21z" fill="#c6a9dc"/><path d="M263 62h34" stroke="#8f6aa7" stroke-width="3"/>
      <circle cx="272" cy="47" r="2" fill="#fff"/><circle cx="286" cy="45" r="2" fill="#fff"/>
      <text x="253" y="82">decomposer</text>`
  },
  grammar: {
    label: "Sentence diagram separating subject from predicate",
    markup: `<text x="17" y="22" class="diagram-kicker">A COMPLETE SENTENCE</text>
      <rect x="17" y="34" width="145" height="38" rx="9" fill="#eeebff" stroke="#9a87e9"/>
      <rect x="171" y="34" width="132" height="38" rx="9" fill="#eaf7f0" stroke="#75b58e"/>
      <text x="89" y="50" text-anchor="middle" class="diagram-kicker">SUBJECT</text>
      <text x="89" y="64" text-anchor="middle" class="diagram-label">Bright stars</text>
      <text x="237" y="50" text-anchor="middle" class="diagram-kicker">PREDICATE</text>
      <text x="237" y="64" text-anchor="middle" class="diagram-label">shimmer</text>
      <text x="162" y="58" text-anchor="middle" class="diagram-arrow">+</text>
      <text x="160" y="87" text-anchor="middle">who or what + what happens</text>`
  },
  energy: {
    label: "Energy transformation from electricity into light and heat",
    markup: `<rect x="15" y="32" width="82" height="36" rx="9" fill="#eff0ff" stroke="#8e81dd"/>
      <text x="56" y="47" text-anchor="middle" class="diagram-kicker">INPUT</text><text x="56" y="61" text-anchor="middle" class="diagram-label">electricity</text>
      <path d="M101 50h29m-7-6 7 6-7 6" fill="none" stroke="#9a84df" stroke-width="2"/>
      <path d="M164 21v8m-13-3 5 7m-14 3 8 3m39-13-5 7m14 3-8 3" stroke="#dfae58" stroke-width="2"/>
      <path d="M151 38a13 13 0 1 1 26 0c0 7-6 9-7 16h-12c-1-7-7-9-7-16zm8 20h10m-9 5h8" fill="#fff0b3" stroke="#d99e45" stroke-width="2" stroke-linecap="round"/>
      <text x="164" y="82" text-anchor="middle" class="diagram-kicker">LAMP</text>
      <path d="M195 50h24m-7-6 7 6-7 6" fill="none" stroke="#9a84df" stroke-width="2"/>
      <rect x="225" y="19" width="80" height="25" rx="7" fill="#fff3d9"/><text x="265" y="35" text-anchor="middle" class="diagram-label">light</text>
      <rect x="225" y="54" width="80" height="25" rx="7" fill="#fff0eb"/><text x="265" y="70" text-anchor="middle" class="diagram-label">thermal energy</text>`
  },
  multiplication: {
    label: "Array diagram showing four rows of three objects as 4 times 3 equals 12",
    markup: `<text x="19" y="21" class="diagram-kicker">4 EQUAL GROUPS OF 3</text>
      <g fill="#eaa766"><circle cx="40" cy="39" r="6"/><circle cx="62" cy="39" r="6"/><circle cx="84" cy="39" r="6"/>
      <circle cx="40" cy="54" r="6"/><circle cx="62" cy="54" r="6"/><circle cx="84" cy="54" r="6"/>
      <circle cx="40" cy="69" r="6"/><circle cx="62" cy="69" r="6"/><circle cx="84" cy="69" r="6"/>
      <circle cx="40" cy="84" r="6"/><circle cx="62" cy="84" r="6"/><circle cx="84" cy="84" r="6"/></g>
      <path d="M116 57h33m-7-6 7 6-7 6" fill="none" stroke="#d79a52" stroke-width="2"/>
      <text x="169" y="62" class="diagram-equation">4 × 3</text>
      <text x="231" y="62" class="diagram-equals">=</text>
      <rect x="258" y="35" width="48" height="42" rx="10" fill="#fff0dc"/>
      <text x="282" y="62" text-anchor="middle" class="diagram-equation">12</text>`
  }
};

function diagramFor(lessonId, variant = "") {
  const diagram = topicDiagrams[lessonId];
  if (!diagram) return "";
  return `<figure class="topic-diagram-preview ${variant}" role="img" aria-label="${diagram.label}">
    <svg viewBox="0 0 320 96" aria-hidden="true">${diagram.markup}</svg>
  </figure>`;
}

const lessons = [
  { id: "cells", subject: "Science", title: "The building blocks of life", description: "Discover what makes every living thing tick.", icon: "✿", duration: "8 min", progress: 68, tone: "science-chip", detail: "Cells are the smallest units of life. Every living thing is made of one or more cells, and each cell carries out the processes needed to stay alive.", sections: [["A tiny world", "Think of a cell as a tiny, busy city. Its parts each have a special job that helps the whole cell work."], ["Key parts", "The cell membrane controls what enters and leaves. The cytoplasm is where many reactions happen, and the nucleus stores instructions called DNA."], ["Remember this", "Plant cells also have a sturdy cell wall, chloroplasts that capture light, and a large central vacuole."]], quiz: "Science", cards: "Science" },
  { id: "fractions", subject: "Mathematics", title: "Fractions made simple", description: "Get comfortable with parts of a whole.", icon: "◒", duration: "12 min", progress: 32, tone: "math-chip", detail: "A fraction represents equal parts of a whole. Its numerator tells you how many parts you have, while its denominator tells you how many equal parts make up the whole.", sections: [["Reading a fraction", "In 3/4, the 3 is the numerator and the 4 is the denominator. It means three out of four equal parts."], ["Equivalent fractions", "Fractions can look different but represent the same amount. For example, 1/2 and 2/4 are equivalent."], ["A helpful tip", "To add fractions with different denominators, first rewrite them with a common denominator."]], quiz: "Mathematics", cards: "Mathematics" },
  { id: "ecosystems", subject: "Science", title: "How ecosystems work", description: "See how living things depend on each other.", icon: "♧", duration: "10 min", progress: 0, tone: "science-chip", detail: "An ecosystem is a community of living organisms interacting with one another and with their non-living surroundings.", sections: [["Connected lives", "Plants, animals, fungi, and tiny organisms all play roles. Changes to one population can affect many others."], ["Energy flows", "Most ecosystems get their energy from the Sun. Producers capture sunlight, consumers eat other organisms, and decomposers recycle nutrients."], ["Balance and change", "Ecosystems change over time, but biodiversity can help them adapt to disturbances."]], quiz: "Science", cards: "Science" },
  { id: "grammar", subject: "English", title: "Parts of a sentence", description: "Build clearer sentences, one piece at a time.", icon: "¶", duration: "7 min", progress: 100, tone: "english-chip", detail: "A complete sentence expresses a full thought. Most sentences contain a subject, which tells who or what, and a predicate, which tells what the subject does or is.", sections: [["Find the subject", "In “Bright stars shimmer,” the subject is “bright stars.” It tells us what the sentence is about."], ["Find the predicate", "“Shimmer” is the predicate. It tells what the stars do."], ["Make it complete", "A sentence needs a complete thought. “When the stars appear” leaves us waiting, so it is a sentence fragment."]], quiz: "English", cards: "English" },
  { id: "energy", subject: "Science", title: "Energy all around us", description: "Explore how energy moves and changes form.", icon: "ϟ", duration: "9 min", progress: 0, tone: "science-chip", detail: "Energy is the ability to cause change or do work. It appears in many forms, and it can move between objects or change from one form to another.", sections: [["Forms of energy", "Common forms include light, sound, thermal, chemical, and kinetic energy."], ["Energy transfers", "A lamp transfers electrical energy into light and thermal energy."], ["A key principle", "Energy is conserved: it can be transferred or transformed, but it is not created or destroyed."]], quiz: "Science", cards: "Science" },
  { id: "multiplication", subject: "Mathematics", title: "Multiplication patterns", description: "Spot patterns that make mental math easier.", icon: "×", duration: "6 min", progress: 0, tone: "math-chip", detail: "Multiplication is a quick way to add equal groups. Number patterns can make multiplication facts easier to recognize and remember.", sections: [["Equal groups", "Four groups of three can be written as 3 + 3 + 3 + 3 or 4 × 3. Both equal 12."], ["Patterns help", "Multiplying by 10 adds a zero to whole numbers. Multiplying by 5 gives a product ending in 0 or 5."], ["Practice strategy", "Break a tricky fact into facts you know. For 6 × 7, think of 5 × 7 plus one more 7."]], quiz: "Mathematics", cards: "Mathematics" }
];

const quizSets = {
  Science: [
    { question: "Which part of a cell contains most of its DNA?", options: ["Cell membrane", "Nucleus", "Cytoplasm", "Cell wall"], answer: 1, explain: "The nucleus stores the cell's genetic instructions, including most of its DNA." },
    { question: "What is the main source of energy for most ecosystems?", options: ["The Moon", "Wind", "The Sun", "Soil"], answer: 2, explain: "Sunlight is captured by producers, such as plants, and energy flows through the food web." },
    { question: "What is one job of the cell membrane?", options: ["Control what enters and leaves", "Make sunlight", "Store all the water", "Break down rocks"], answer: 0, explain: "The cell membrane acts as a boundary and helps regulate what moves into and out of a cell." },
    { question: "Which organisms recycle nutrients by breaking down dead material?", options: ["Producers", "Decomposers", "Predators", "Pollinators"], answer: 1, explain: "Decomposers, including fungi and many bacteria, break down dead matter and recycle nutrients." }
  ],
  Mathematics: [
    { question: "In the fraction 3/5, what does the denominator 5 tell you?", options: ["You have five parts", "The whole is split into five equal parts", "The answer is five", "There are three wholes"], answer: 1, explain: "The denominator tells how many equal parts make up the whole." },
    { question: "Which fraction is equivalent to 1/2?", options: ["2/3", "2/4", "3/5", "1/3"], answer: 1, explain: "Multiplying the numerator and denominator of 1/2 by 2 gives 2/4." },
    { question: "What is 4 × 3?", options: ["7", "10", "12", "14"], answer: 2, explain: "Four groups of three make twelve." },
    { question: "What is a useful first step when adding fractions with different denominators?", options: ["Multiply the numerators", "Find a common denominator", "Subtract the denominators", "Round both fractions"], answer: 1, explain: "Rewrite the fractions with a common denominator before combining them." }
  ],
  English: [
    { question: "What does the subject of a sentence usually tell you?", options: ["Who or what the sentence is about", "Where punctuation goes", "The sentence's tense only", "How long the sentence is"], answer: 0, explain: "The subject tells who or what the sentence is about." },
    { question: "Which is a complete sentence?", options: ["After the rain stopped", "The curious fox watched.", "Because she was ready", "While the class waited"], answer: 1, explain: "“The curious fox watched” expresses a complete thought with a subject and predicate." },
    { question: "In “Bright stars shimmer,” what is the predicate?", options: ["Bright", "Stars", "Bright stars", "Shimmer"], answer: 3, explain: "The predicate tells what the subject does. The stars shimmer." },
    { question: "What is a sentence fragment?", options: ["A question with a question mark", "A group of words that does not express a complete thought", "A sentence with two clauses", "A sentence in the past tense"], answer: 1, explain: "A fragment is missing a complete thought, often because it lacks a subject or predicate." }
  ]
};

const flashcards = [
  { question: "What is the smallest unit of life?", answer: "The cell. All living things are made of one or more cells." },
  { question: "What is the role of the nucleus in a cell?", answer: "It stores genetic instructions, including most of the cell's DNA." },
  { question: "What is an ecosystem?", answer: "A community of living organisms interacting with each other and their non-living environment." },
  { question: "What do producers do in a food web?", answer: "They make their own food, usually using sunlight, and provide energy for other organisms." },
  { question: "What is biodiversity?", answer: "The variety of living organisms in an area or ecosystem." }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const panels = ["dashboard", "lessons", "quizzes", "flashcards", "progress"];
let activeFilter = "All";
let currentCard = 0;
let knownCards = new Set();
let activeQuiz = null;
let toastTimer;
let accuracy = Number(localStorage.getItem("studyspaceAccuracy")) || 86;
let streak = Number(localStorage.getItem("studyspaceStreak")) || 7;
let studyMinutes = Number(localStorage.getItem("studyspaceMinutes")) || 150;

function cardTemplate(lesson) {
  const progressClass = lesson.tone === "science-chip" ? "green" : lesson.tone === "math-chip" ? "orange" : "";
  const progressText = lesson.progress === 100 ? "Completed" : lesson.progress > 0 ? `${lesson.progress}% complete` : "Not started";
  return `<article class="lesson-card" data-lesson="${lesson.id}" tabindex="0" role="button" aria-label="Open lesson: ${lesson.title}">
    <div class="lesson-card-top"><span class="subject-chip ${lesson.tone}"><i class="subject-dot"></i>${lesson.subject}</span><span class="card-menu" aria-hidden="true">···</span></div>
    ${diagramFor(lesson.id)}
    <h3>${lesson.title}</h3><p>${lesson.description}</p>
    <div class="lesson-meta"><span>${lesson.duration} read</span><span>${progressText}</span></div>
    <div class="lesson-progress ${progressClass}"><span style="width:${lesson.progress}%"></span></div>
  </article>`;
}

function renderLessons() {
  $("#dashboardLessons").innerHTML = lessons.slice(0, 3).map(cardTemplate).join("");
  renderAllLessons();
  $("#quizLessons").innerHTML = lessons.slice(0, 3).map(cardTemplate).join("");
  $("#quizSubjects").innerHTML = Object.keys(quizSets).map(subject => `<button class="quiz-subject-btn" data-quiz-subject="${subject}">Start ${subject} quiz <span>→</span></button>`).join("");
  renderConfidence();
}

function renderAllLessons() {
  const query = $("#searchInput").value.trim().toLowerCase();
  const filtered = lessons.filter(lesson => (activeFilter === "All" || lesson.subject === activeFilter) &&
    (!query || `${lesson.title} ${lesson.subject} ${lesson.description}`.toLowerCase().includes(query)));
  $("#allLessons").innerHTML = filtered.length ? filtered.map(cardTemplate).join("") : `<div class="empty-state">No lessons match that search. Try another subject or keyword.</div>`;
  const count = $("#lessonFilters button[data-filter='All'] span");
  if (count) count.textContent = lessons.length;
  $(".sort-label").innerHTML = `${filtered.length} lesson${filtered.length === 1 ? "" : "s"} <span>⌄</span>`;
}

function renderConfidence() {
  const subjects = [
    { label: "Science", value: 78, tone: "green" },
    { label: "Mathematics", value: 64, tone: "orange" },
    { label: "English", value: 91, tone: "" }
  ];
  $("#confidenceList").innerHTML = subjects.map(item => `<div class="confidence-item"><span>${item.label}</span><b>${item.value}%</b><div class="lesson-progress ${item.tone}"><span style="width:${item.value}%"></span></div></div>`).join("");
}

function setView(name) {
  if (!panels.includes(name)) return;
  $$(".view-panel").forEach(panel => panel.classList.toggle("active", panel.id === `${name}View`));
  $$(".nav-link[data-view]").forEach(link => link.classList.toggle("active", link.dataset.view === name));
  const labels = { dashboard: "Overview", lessons: "My lessons", quizzes: "Quizzes", flashcards: "Flashcards", progress: "Progress" };
  $("#breadcrumbCurrent").textContent = labels[name];
  $("#sidebar").classList.remove("open");
  if (name === "lessons") renderAllLessons();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openModal() {
  $("#studyModal").classList.add("open");
  $("#studyModal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  $("#studyModal").classList.remove("open");
  $("#studyModal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeQuiz = null;
}

function showLesson(lesson) {
  const sections = lesson.sections.map(([title, text]) => `<h3>${title}</h3><p>${text}</p>`).join("");
  $("#modalContent").innerHTML = `<div class="modal-kicker">${lesson.subject.toUpperCase()} · ${lesson.duration.toUpperCase()} READ</div>
    <h2 id="modalTitle">${lesson.title}</h2><p class="modal-copy">${lesson.description}</p>
    ${diagramFor(lesson.id, "lesson-diagram")}
    <div class="lesson-body"><p>${lesson.detail}</p>${sections}<div class="lesson-callout"><strong>Quick check:</strong> In one sentence, explain the most important idea you just learned.</div></div>
    <button class="button button-primary" id="lessonQuiz">Practice this topic <span>→</span></button>`;
  $("#lessonQuiz").addEventListener("click", () => startQuiz(lesson.quiz));
  openModal();
}

function startQuiz(subject) {
  activeQuiz = { subject, questions: quizSets[subject], index: 0, correct: 0, answered: false };
  renderQuestion();
  openModal();
}

function renderQuestion() {
  const quiz = activeQuiz;
  if (!quiz) return;
  const question = quiz.questions[quiz.index];
  const progress = (quiz.index / quiz.questions.length) * 100;
  $("#modalContent").innerHTML = `<div class="modal-kicker">${quiz.subject.toUpperCase()} · QUICK QUIZ</div>
    <h2 id="modalTitle">A little practice goes a long way.</h2>
    <div class="quiz-progress-row"><span>Question ${quiz.index + 1} of ${quiz.questions.length}</span><span>${quiz.subject}</span></div>
    <div class="quiz-progress-bar"><span style="width:${progress}%"></span></div>
    <h3 class="quiz-question">${question.question}</h3>
    <div class="quiz-options">${question.options.map((option, i) => `<button class="quiz-option" data-answer="${i}">${String.fromCharCode(65 + i)}. &nbsp;${option}</button>`).join("")}</div>
    <div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div>
    <div class="quiz-footer"><small>Take your time — this is just practice.</small><button class="button button-primary" id="quizNext" disabled>${quiz.index === quiz.questions.length - 1 ? "See results" : "Next question"} <span>→</span></button></div>`;
  $$(".quiz-option").forEach(button => button.addEventListener("click", () => answerQuestion(Number(button.dataset.answer))));
  $("#quizNext").addEventListener("click", advanceQuiz);
}

function answerQuestion(answerIndex) {
  const quiz = activeQuiz;
  if (!quiz || quiz.answered) return;
  const question = quiz.questions[quiz.index];
  quiz.answered = true;
  const correct = answerIndex === question.answer;
  if (correct) quiz.correct++;
  $$(".quiz-option").forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add("correct");
    else if (index === answerIndex) button.classList.add("incorrect");
  });
  $("#quizFeedback").textContent = `${correct ? "That's right!" : "Not quite."} ${question.explain}`;
  $("#quizNext").disabled = false;
}

function advanceQuiz() {
  if (!activeQuiz || !activeQuiz.answered) return;
  activeQuiz.index++;
  if (activeQuiz.index < activeQuiz.questions.length) {
    activeQuiz.answered = false;
    renderQuestion();
  } else showQuizResults();
}

function showQuizResults() {
  const quiz = activeQuiz;
  const percent = Math.round((quiz.correct / quiz.questions.length) * 100);
  accuracy = Math.round((accuracy * 4 + percent) / 5);
  studyMinutes += 5;
  localStorage.setItem("studyspaceAccuracy", String(accuracy));
  localStorage.setItem("studyspaceMinutes", String(studyMinutes));
  updateStats();
  const title = percent === 100 ? "Perfect score!" : percent >= 75 ? "You're getting there!" : "Practice is progress.";
  $("#modalContent").innerHTML = `<div class="modal-kicker" style="text-align:center">QUIZ COMPLETE · ${quiz.subject.toUpperCase()}</div>
    <div class="result-circle">${quiz.correct}/${quiz.questions.length}</div>
    <div class="result-text"><h2 id="modalTitle">${title}</h2><p>You answered <strong>${quiz.correct} out of ${quiz.questions.length}</strong> correctly. ${percent >= 75 ? "Your practice is paying off. Keep up the good work!" : "Review the lesson and give it another try when you're ready."}</p></div>
    <div class="result-actions"><button class="button button-outline" id="resultClose">Done</button><button class="button button-primary" id="retryQuiz">Try again <span>↻</span></button></div>`;
  $("#resultClose").addEventListener("click", closeModal);
  $("#retryQuiz").addEventListener("click", () => startQuiz(quiz.subject));
}

function updateStats() {
  const hours = (studyMinutes / 60).toFixed(1);
  $("#minutesStat").innerHTML = `${hours}<span>h</span>`;
  $("#accuracyStat").textContent = accuracy;
  $("#accuracyProgress").style.width = `${accuracy}%`;
  $("#streakStat").textContent = streak;
  $("#progressHours").textContent = `${hours}h`;
  $("#progressAccuracy").textContent = accuracy;
  $("#progressStreak").textContent = streak;
  const columns = $$(".week-column i");
  if (columns.length) columns[5].style.height = `${Math.max(14, Math.min(115, Math.round((studyMinutes / 300) * 110)))}px`;
}

function renderFlashcard() {
  const card = flashcards[currentCard];
  $("#flashQuestion").textContent = card.question;
  $("#flashAnswer").textContent = card.answer;
  $("#flashIndex").textContent = currentCard + 1;
  $("#flashTotal").textContent = flashcards.length;
  $("#flashcard").classList.remove("flipped");
  $("#knownCount").textContent = knownCards.size;
  $("#deckProgress").style.width = `${(knownCards.size / flashcards.length) * 100}%`;
  $("#prevFlash").disabled = currentCard === 0;
  $("#prevFlash").style.opacity = currentCard === 0 ? ".5" : "1";
  $("#nextFlash").innerHTML = currentCard === flashcards.length - 1 ? `Finish deck <span>✓</span>` : `Next card <span>→</span>`;
}

function moveFlashcard(direction) {
  const next = currentCard + direction;
  if (next < 0) return;
  if (next >= flashcards.length) {
    currentCard = 0;
    renderFlashcard();
    showToast("Deck complete — nice work!");
    return;
  }
  currentCard = next;
  renderFlashcard();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

function handleSearch() {
  const query = $("#searchInput").value.trim();
  if (query && !$("#lessonsView").classList.contains("active")) setView("lessons");
  renderAllLessons();
}

function renderWeekChart() {
  const values = [32, 54, 43, 82, 61, 43, 23];
  $("#weekChart").innerHTML = values.map((value, i) => `<div class="week-column ${i === 5 ? "today" : ""}"><i style="height:${value}px"></i><span>${["M","T","W","T","F","S","S"][i]}</span></div>`).join("");
  updateStats();
}

document.addEventListener("click", event => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) setView(viewButton.dataset.view);
  const quizButton = event.target.closest("[data-quiz-subject]");
  if (quizButton) startQuiz(quizButton.dataset.quizSubject);
  const lessonCard = event.target.closest("[data-lesson]");
  if (lessonCard) {
    const lesson = lessons.find(item => item.id === lessonCard.dataset.lesson);
    if (lesson) showLesson(lesson);
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#searchInput").focus();
  }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-lesson]")) {
    event.preventDefault();
    const lesson = lessons.find(item => item.id === event.target.dataset.lesson);
    if (lesson) showLesson(lesson);
  }
});

$("#lessonFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  $$(".filter-tab").forEach(tab => tab.classList.toggle("active", tab === button));
  renderAllLessons();
});

$("#searchInput").addEventListener("input", handleSearch);
$("#mobileMenu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
$("#startSession").addEventListener("click", () => startQuiz("Science"));
$("#closeModal").addEventListener("click", closeModal);
$("#studyModal").addEventListener("click", event => { if (event.target === $("#studyModal")) closeModal(); });
$("#flashcard").addEventListener("click", () => $("#flashcard").classList.toggle("flipped"));
$("#prevFlash").addEventListener("click", () => moveFlashcard(-1));
$("#nextFlash").addEventListener("click", () => moveFlashcard(1));
$("#changeDeck").addEventListener("click", () => {
  for (let i = flashcards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
  }
  currentCard = 0;
  knownCards.clear();
  renderFlashcard();
  showToast("Your deck has been shuffled.");
});
$$(".recall-buttons button").forEach(button => button.addEventListener("click", () => {
  if (button.dataset.recall === "easy") knownCards.add(currentCard);
  else knownCards.delete(currentCard);
  renderFlashcard();
  if (button.dataset.recall === "easy") moveFlashcard(1);
  else showToast(button.dataset.recall === "hard" ? "No rush — review it once more." : "This card will come around again.");
}));

renderLessons();
renderFlashcard();
renderWeekChart();