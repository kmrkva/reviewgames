(function () {
  "use strict";

  const QB = window.QuestionBank;
  const root = document.getElementById("challenge-root");
  const SECONDS_PER_QUESTION = 30;
  const MAX_STEM_LENGTH = 260;
  let state = null;
  let clock = null;
  let secondsLeft = 0;
  let showFinalAnswers = false;
  let selectedCategoryId = "research";

  const challengeCategories = [
    {
      id: "research",
      label: "Consumer Research & Experiments",
      description: "Causation, experiments, incrementality, statistics, and research methods.",
      source: "generated",
      areas: QB.CONCEPTS.map((concept) => ({ id: concept.id, label: concept.label })),
      questions: [],
      finals: [
        {
          prompt: "Customers who choose to use a coupon are compared with customers who do not. Because customers chose their own group, the result may be distorted by ______ bias.",
          answer: "Self-selection bias (also called selection bias)."
        },
        {
          prompt: "To create comparable treatment and control groups, an experiment assigns participants to groups by chance. This is called ______.",
          answer: "Random assignment."
        }
      ]
    },
    {
      id: "influence",
      label: "Attitudes, Persuasion & Principles of Influence",
      description: "The power of the situation, social influence, persuasion, and attitude change.",
      source: "fixed",
      areas: [
        { id: "situational_influence", label: "Power of the Situation & Principles of Influence" },
        { id: "persuasion_attitudes", label: "Persuasion & Attitudes" }
      ],
      questions: window.Category2QuestionBank || [],
      finals: [
        {
          prompt: "In the Theory of Planned Behavior, perceived approval or disapproval from important people is called the ______.",
          answer: "Subjective norm."
        },
        {
          prompt: "In Asch's line-judgment study, going along with the group's clearly wrong answer is an example of ______.",
          answer: "Conformity (specifically, conformity to group pressure)."
        }
      ]
    },
    {
      id: "digital-consumer",
      label: "Special Topics",
      description: "Happiness & consumer behavior, charitable giving, deceptive design, new forms of consumer behavior, and more.",
      source: "fixed",
      areas: [
        { id: "consumer_generated_content", label: "Consumer-Generated Content" },
        { id: "online_reviews", label: "Online Reviews" },
        { id: "influencer_marketing", label: "Influencer Marketing" },
        { id: "digital_advertising", label: "Digital Advertising & AEO" },
        { id: "consumer_happiness", label: "Consumer Happiness & Values" },
        { id: "deceptive_design", label: "Deceptive Design" },
        { id: "charitable_giving", label: "Consumer Charitable Giving" }
      ],
      questions: window.Category3QuestionBank || [],
      finals: [
        {
          prompt: "Overestimating how much one factor, such as a car or the weather, will affect overall happiness is called the ______.",
          answer: "Focusing illusion."
        },
        {
          prompt: "A countdown timer that falsely claims an offer is about to expire uses fake ______.",
          answer: "Fake urgency."
        }
      ]
    }
  ];

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function getCategory(id) {
    return challengeCategories.find((category) => category.id === id) || challengeCategories[0];
  }

  function conceptFor(id) {
    return QB.conceptById(id);
  }

  function areaLabel(question, category) {
    const area = category.areas.find((item) => item.id === question.concept);
    return area ? area.label : category.label;
  }

  function conceptsForRound(round, count) {
    const allConcepts = QB._util.shuffle(QB.CONCEPTS.map((concept) => concept.id));
    if (round === 1) return allConcepts.slice(0, count);
    const openingSet = new Set(state.openingConcepts);
    const notSeenYet = allConcepts.filter((conceptId) => !openingSet.has(conceptId));
    const revisits = QB._util.shuffle(state.openingConcepts).slice(0, count - notSeenYet.length);
    return QB._util.shuffle(notSeenYet.concat(revisits));
  }

  function makeResearchQuestion(conceptId, excludedIndices) {
    const concept = conceptFor(conceptId);
    const availableIndices = QB._util.shuffle(concept.generators.map((_, index) => index).filter((index) => !excludedIndices.includes(index)));
    const candidates = [];
    availableIndices.forEach((index) => {
      const question = concept.generators[index]();
      question._genIndex = index;
      if (question.type === "single") candidates.push(question);
    });
    if (!candidates.length) {
      concept.generators.forEach((generator, index) => {
        const question = generator();
        question._genIndex = index;
        if (question.type === "single") candidates.push(question);
      });
    }
    if (!candidates.length) throw new Error(`No single-answer questions available for ${conceptId}`);
    const shortCandidates = candidates.filter((question) => question.stem.length <= MAX_STEM_LENGTH);
    const pool = shortCandidates.length ? shortCandidates : candidates;
    return QB._util.pick(pool);
  }

  function makeQuestionSet(round, count) {
    const category = getCategory(state.categoryId);
    if (category.source === "generated") {
      const conceptIds = conceptsForRound(round, count);
      const localUsed = Object.fromEntries(Object.entries(state.usedByConcept).map(([id, indices]) => [id, indices.slice()]));
      const questions = conceptIds.map((conceptId) => {
        const question = makeResearchQuestion(conceptId, localUsed[conceptId]);
        localUsed[conceptId].push(question._genIndex);
        return question;
      });
      if (round === 1) state.openingConcepts = conceptIds.slice();
      questions.forEach((question) => state.usedByConcept[question.concept].push(question._genIndex));
      return questions;
    }

    const usedIds = state.usedQuestionIds;
    const available = category.questions.filter((question) => !usedIds.includes(question.id));
    const shortAvailable = available.filter((question) => question.stem.length <= MAX_STEM_LENGTH);
    const questionPool = shortAvailable.length >= count ? shortAvailable : available;
    const groups = category.areas.map((area) => QB._util.shuffle(questionPool.filter((question) => question.category === area.id)));
    const questions = [];
    while (questions.length < count && groups.some((group) => group.length)) {
      QB._util.shuffle(groups).forEach((group) => {
        if (questions.length < count && group.length) questions.push(group.pop());
      });
    }
    questions.forEach((question) => usedIds.push(question.id));
    return questions.map((question) => Object.assign({}, question, { type: "single", concept: question.category }));
  }

  function clearClock() {
    if (clock) window.clearInterval(clock);
    clock = null;
  }

  function beginRound(round) {
    clearClock();
    const count = round === 1 ? 3 : 5;
    const questions = makeQuestionSet(round, count);
    state.round = round;
    state.questions = questions;
    state.answers = Array(count).fill(null);
    state.index = 0;
    renderQuestion();
  }

  function formatTime(seconds) {
    const mins = Math.floor(Math.max(0, seconds) / 60);
    const secs = Math.max(0, seconds) % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  function answerIsCorrect(question, selected) {
    return Array.isArray(selected) && selected.length === 1 && selected[0] === question.correctIndex;
  }

  function correctOptions(question) {
    return [question.options[question.correctIndex]];
  }

  function renderQuestion() {
    clearClock();
    secondsLeft = SECONDS_PER_QUESTION;
    const question = state.questions[state.index];
    const total = state.questions.length;
    const category = getCategory(state.categoryId);
    root.innerHTML = `
      <section class="challenge-screen question-screen">
        <div class="round-strip"><span>ROUND ${state.round} · ${escapeHtml(category.label)}</span><span>${escapeHtml(areaLabel(question, category))}</span></div>
        <div class="round-heading">
          <div><p class="eyebrow">QUESTION ${state.index + 1} OF ${total}</p><h1>Lock in your answer.</h1></div>
          <div class="clock" id="round-clock" aria-label="Time remaining">${formatTime(secondsLeft)}</div>
        </div>
        <div class="question-progress" aria-label="Question ${state.index + 1} of ${total}"><span style="width:${((state.index + 1) / total) * 100}%"></span></div>
        <article class="question-panel">
          <p class="question-stem">${escapeHtml(question.stem)}</p>
          ${question.visual ? `<div class="question-visual">${question.visual}</div>` : ""}
          <div class="challenge-options" id="answer-options"></div>
          <p class="answer-note">Choose one answer. Answers and explanations appear after the round.</p>
          <button class="action-button action-primary" id="next-question" disabled>${state.index + 1 === total ? "Finish round" : "Next question"}<span aria-hidden="true">→</span></button>
        </article>
        <button class="quiet-button" id="leave-round">Leave challenge</button>
      </section>`;

    const options = document.getElementById("answer-options");
    const savedAnswer = state.answers[state.index];
    const selected = new Set(savedAnswer || []);
    question.options.forEach((text, optionIndex) => {
      const button = document.createElement("button");
      button.className = `challenge-option${selected.has(optionIndex) ? " selected" : ""}`;
      button.type = "button";
      button.innerHTML = `<span class="option-marker">${String.fromCharCode(65 + optionIndex)}</span><span>${escapeHtml(text)}</span>`;
      button.disabled = Boolean(savedAnswer);
      button.addEventListener("click", () => {
        state.answers[state.index] = [optionIndex];
        options.querySelectorAll(".challenge-option").forEach((item) => {
          item.disabled = true;
          item.classList.toggle("selected", item === button);
        });
        document.getElementById("next-question").disabled = false;
      });
      options.appendChild(button);
    });

    if (savedAnswer) document.getElementById("next-question").disabled = false;

    document.getElementById("next-question").addEventListener("click", () => {
      if (!state.answers[state.index]) return;
      if (state.index + 1 === total) finishRound();
      else {
        state.index += 1;
        renderQuestion();
      }
    });
    document.getElementById("leave-round").addEventListener("click", () => {
      if (window.confirm("Leave this round? Your current answers will be lost.")) {
        clearClock();
        state = null;
        renderHome();
      }
    });

    clock = window.setInterval(() => {
      secondsLeft -= 1;
      const timer = document.getElementById("round-clock");
      if (timer) {
        timer.textContent = formatTime(secondsLeft);
        timer.classList.toggle("is-urgent", secondsLeft <= 8);
      }
      if (secondsLeft <= 0) {
        clearClock();
        if (state.index + 1 < state.questions.length) {
          state.index += 1;
          renderQuestion();
        } else {
          finishRound();
        }
      }
    }, 1000);
  }

  function finishRound() {
    if (!state || !state.questions) return;
    clearClock();
    state.score = state.questions.reduce((score, question, index) => score + (answerIsCorrect(question, state.answers[index]) ? 1 : 0), 0);
    state.passed = state.score === state.questions.length;
    renderRoundResults();
  }

  function feedbackMarkup(question, answer, index) {
    const correct = answerIsCorrect(question, answer);
    const correctAnswer = correctOptions(question).map(escapeHtml).join("; ");
    const chosen = answer && answer.length ? answer.map((optionIndex) => question.options[optionIndex]).map(escapeHtml).join("; ") : "No answer submitted before time ran out.";
    return `<article class="review-item ${correct ? "review-correct" : "review-missed"}">
      <div class="review-label">${correct ? "CORRECT" : "REVIEW"} · QUESTION ${index + 1}</div>
      <h3>${escapeHtml(question.stem)}</h3>
      <p><strong>Your answer:</strong> ${chosen}</p>
      ${correct ? "" : `<p><strong>Correct answer:</strong> ${correctAnswer}</p>`}
      <p class="explanation">${escapeHtml(question.explanation)}</p>
    </article>`;
  }

  function renderRoundResults() {
    const passed = state.passed;
    const round = state.round;
    const category = getCategory(state.categoryId);
    const resultHeading = passed ? (round === 1 ? "You advance to the 2nd round." : "You advance to the finals.") : "You are eliminated for this category.";
    root.innerHTML = `
      <section class="challenge-screen result-screen">
        <p class="eyebrow">${passed ? "CHALLENGE CLEARED" : "ROUND COMPLETE"} · ${escapeHtml(category.label)}</p>
        <div class="result-hero ${passed ? "result-pass" : "result-out"}">
          <div class="result-score">${state.score}<span>/${state.questions.length}</span></div>
          <div><h1>${resultHeading}</h1><p>${passed ? (round === 1 ? "All three answers are correct. Your next round is waiting." : "Perfect round. Choose in-class finals or practice them at home.") : "Take a breath, check the answers, and keep building the concept."}</p></div>
        </div>
        ${passed && round === 1 ? `<div class="hold-notice"><span class="hold-icon">!</span><p><strong>WAIT FOR PROF MRKVA.</strong><br>Do not click “Start 2nd rd” until Prof Mrkva announces that the 2nd round is starting.</p></div>` : ""}
        <div class="review-heading"><div><p class="eyebrow">ROUND ${round} ANSWER KEY</p><h2>Review the questions</h2></div><span>${state.score}/${state.questions.length} correct</span></div>
        <div class="review-list">${state.questions.map((question, index) => feedbackMarkup(question, state.answers[index], index)).join("")}</div>
        ${!passed ? `<section class="after-elimination">
          <div class="guess-block"><p class="eyebrow">OPTIONAL CLASS PREDICTION</p><h2>Who will win ${escapeHtml(category.label)}?</h2><form id="guess-form"><label for="winner-guess">Your pick</label><div class="guess-row"><input id="winner-guess" name="guess" maxlength="80" placeholder="Classmate's name" value="${escapeHtml(state.guess || "")}"><button class="action-button action-secondary" type="submit">Save guess</button></div><p id="guess-status" class="guess-status">Your prediction stays in this browser; it is not sent to the instructor.</p></form></div>
          <button class="action-button action-primary" id="practice-button">Practice this category<span aria-hidden="true">→</span></button>
        </section>` : ""}
        <div class="result-actions">
          ${passed && round === 1 ? `<button class="action-button action-primary" id="start-second">Start 2nd rd<span aria-hidden="true">→</span></button>` : ""}
          ${passed && round === 2 ? `<button class="action-button action-primary" id="home-finals">I'm practicing at home<span aria-hidden="true">→</span></button><button class="action-button action-secondary" id="practice-button">Practice this category</button>` : ""}
          <button class="quiet-button" id="home-button">Back to challenge home</button>
        </div>
      </section>`;

    const startSecond = document.getElementById("start-second");
    if (startSecond) startSecond.addEventListener("click", () => beginRound(2));
    const homeFinals = document.getElementById("home-finals");
    if (homeFinals) homeFinals.addEventListener("click", () => {
      showFinalAnswers = false;
      renderFinals(true);
    });
    const practice = document.getElementById("practice-button");
    if (practice) practice.addEventListener("click", () => beginPractice());
    document.getElementById("home-button").addEventListener("click", () => {
      state = null;
      renderHome();
    });
    const guessForm = document.getElementById("guess-form");
    if (guessForm) guessForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const guess = document.getElementById("winner-guess").value.trim();
      state.guess = guess;
      document.getElementById("guess-status").textContent = guess ? `Saved on this device: ${guess}.` : "Enter a name to save a prediction.";
    });
  }

  function makePracticeQuestion() {
    const category = getCategory(state.categoryId);
    if (category.source === "generated") {
      const concept = QB._util.pick(QB.CONCEPTS);
      const question = makeResearchQuestion(concept.id, state.practiceUsedByConcept[concept.id]);
      state.practiceUsedByConcept[concept.id].push(question._genIndex);
      return question;
    }
    const unused = category.questions.filter((question) => !state.practiceUsedIds.includes(question.id));
    const question = QB._util.pick(unused.length ? unused : category.questions);
    state.practiceUsedIds.push(question.id);
    return Object.assign({}, question, { type: "single", concept: question.category });
  }

  function beginPractice() {
    state.practiceUsedByConcept = Object.fromEntries(QB.CONCEPTS.map((concept) => [concept.id, (state.usedByConcept[concept.id] || []).slice()]));
    state.practiceUsedIds = (state.usedQuestionIds || []).slice();
    state.practiceQuestion = makePracticeQuestion();
    state.practiceAnswer = null;
    renderPractice();
  }

  function renderPractice() {
    const question = state.practiceQuestion;
    const category = getCategory(state.categoryId);
    root.innerHTML = `<section class="challenge-screen practice-screen">
      <p class="eyebrow">ELIMINATED FOR THIS CATEGORY · PRACTICE MODE</p><h1>Keep working the concepts.</h1>
      <p class="lede">New single-answer questions from ${escapeHtml(category.label)}. Practice is untimed and does not change your round result.</p>
      <article class="question-panel"><p class="question-stem">${escapeHtml(question.stem)}</p>${question.visual ? `<div class="question-visual">${question.visual}</div>` : ""}<div class="challenge-options" id="practice-options"></div><div id="practice-feedback"></div><div class="practice-actions"><button class="action-button action-secondary" id="another-question">Another question</button><button class="quiet-button" id="back-results">Back to round review</button></div></article>
    </section>`;
    const options = document.getElementById("practice-options");
    const select = (indices) => {
      state.practiceAnswer = indices;
      const correct = answerIsCorrect(question, indices);
      options.querySelectorAll("button").forEach((button) => {
        const index = Number(button.dataset.index);
        button.disabled = true;
        if (question.correctIndex === index) button.classList.add("answer-correct");
        else if (indices.includes(index)) button.classList.add("answer-wrong");
      });
      const feedback = document.getElementById("practice-feedback");
      feedback.className = `practice-feedback ${correct ? "is-correct" : "is-wrong"}`;
      feedback.innerHTML = `<strong>${correct ? "Correct." : "Not quite."}</strong> ${escapeHtml(question.explanation)}${correct ? "" : `<p><strong>Correct answer:</strong> ${correctOptions(question).map(escapeHtml).join("; ")}</p>`}`;
    };
    question.options.forEach((text, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "challenge-option";
      button.dataset.index = index;
      button.innerHTML = `<span class="option-marker">${String.fromCharCode(65 + index)}</span><span>${escapeHtml(text)}</span>`;
      button.addEventListener("click", () => select([index]));
      options.appendChild(button);
    });
    document.getElementById("another-question").addEventListener("click", () => {
      state.practiceQuestion = makePracticeQuestion();
      state.practiceAnswer = null;
      renderPractice();
    });
    document.getElementById("back-results").addEventListener("click", renderRoundResults);
  }

  function renderFinals(practiceAtHome) {
    const isHomePractice = Boolean(practiceAtHome);
    const category = getCategory(state ? state.categoryId : selectedCategoryId);
    const questions = category.finals;
    root.innerHTML = `<section class="challenge-screen finals-screen">
      <div class="finals-banner"><div><p class="eyebrow">${isHomePractice ? "AT-HOME PRACTICE" : "INSTRUCTOR SCREEN"} · ${escapeHtml(category.label)}</p><h1>Category finals</h1></div><span class="finals-stamp">${isHomePractice ? "HOME<br>PRACTICE" : "PAPER<br>ROUND"}</span></div>
      <p class="lede">${isHomePractice ? "Try both questions on your own, then reveal the answer key to check your work." : "Two advanced fill-in-the-blank questions. Finalists write both terms on paper; the fastest student with both correct wins this category."}</p>
      <div class="finals-questions">${questions.map((question, index) => `<article class="final-question"><div class="final-number">0${index + 1}</div><div><p class="eyebrow">QUESTION ${index + 1}</p><h2>${escapeHtml(question.prompt)}</h2></div></article>`).join("")}</div>
      ${showFinalAnswers ? `<section class="answer-key"><p class="eyebrow">${isHomePractice ? "ANSWER CHECK" : "INSTRUCTOR ANSWER KEY"}</p>${questions.map((question, index) => `<p><strong>${index + 1}.</strong> ${escapeHtml(question.answer)}</p>`).join("")}</section>` : ""}
      <div class="finals-actions"><button class="action-button action-primary" id="toggle-answers">${showFinalAnswers ? "Hide answer key" : "Reveal answer key"}</button><button class="action-button action-secondary" id="print-finals">Print questions</button><button class="quiet-button" id="back-home">Back to challenge setup</button></div>
    </section>`;
    document.getElementById("toggle-answers").addEventListener("click", () => {
      showFinalAnswers = !showFinalAnswers;
      renderFinals(isHomePractice);
    });
    document.getElementById("print-finals").addEventListener("click", () => window.print());
    document.getElementById("back-home").addEventListener("click", renderHome);
  }

  function renderHome() {
    clearClock();
    root.innerHTML = `<section class="challenge-screen home-screen">
      <div class="intro-grid"><div><p class="eyebrow">CLASSROOM REVIEW · TWO CATEGORIES</p><h1>Survive the<br><em>category.</em></h1><p class="lede">Pick a review category, go perfect to advance, and save the final showdown for class.</p></div><div class="intro-mark" aria-hidden="true"><span>3</span><i>→</i><span>5</span><i>→</i><span>2</span></div></div>
      <div class="setup-bar"><div><p class="eyebrow">CHOOSE A CATEGORY</p><p>Single-answer questions. Round feedback is held until the end.</p></div><span class="setup-time">30 SEC / QUESTION</span></div>
      <div class="category-grid">${challengeCategories.map((category, index) => `<label class="category-tile ${selectedCategoryId === category.id ? "is-selected" : ""}"><input type="radio" name="challenge-category" value="${category.id}" ${selectedCategoryId === category.id ? "checked" : ""}><span class="category-number">0${index + 1}</span><span class="category-title">${escapeHtml(category.label)}<small>${escapeHtml(category.description)}</small></span><span class="category-check" aria-hidden="true">✓</span></label>`).join("")}</div>
      <div class="home-actions"><button class="action-button action-primary" id="start-challenge">Start challenge<span aria-hidden="true">→</span></button><button class="action-button action-secondary" id="instructor-finals">Instructor finals screen</button></div>
      <p class="rules-note">Round 1: 3 questions. Round 2: 5 questions. A perfect score advances you. Finals happen on paper, in class.</p>
    </section>`;
    root.querySelectorAll('input[name="challenge-category"]').forEach((radio) => radio.addEventListener("change", () => {
      selectedCategoryId = radio.value;
      root.querySelectorAll(".category-tile").forEach((tile) => tile.classList.toggle("is-selected", tile.contains(radio) && radio.checked));
    }));
    document.getElementById("start-challenge").addEventListener("click", () => {
      state = {
        categoryId: selectedCategoryId,
        usedByConcept: Object.fromEntries(QB.CONCEPTS.map((concept) => [concept.id, []])),
        usedQuestionIds: [],
        guess: ""
      };
      beginRound(1);
    });
    document.getElementById("instructor-finals").addEventListener("click", () => {
      showFinalAnswers = false;
      renderFinals();
    });
  }

  renderHome();
})();