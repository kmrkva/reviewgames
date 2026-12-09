(function () {
  "use strict";

  const QB = window.QuestionBank;
  const root = document.getElementById("home-practice-root");
  const categories = [
    { id: "influence", label: "Attitudes, Persuasion & Principles of Influence", description: "The power of the situation, social influence, persuasion, and attitudes.", portion: "MAIN EXAM CONTENT · SECTION 3" },
    { id: "special", label: "Special Topics", description: "Consumer behavior, happiness, deceptive design, and charitable giving.", portion: "MAIN EXAM CONTENT · SECTION 3" },
    { id: "research", label: "Consumer Research & Experiments", description: "Causation, incrementality, experiments, statistics, and research methods.", portion: "CUMULATIVE PORTION · 3 QUESTIONS PER TOPIC" }
  ];
  const topicSections = makeTopicSections();
  const selectedTopicIds = new Set(topicSections.filter((topic) => topic.categoryId !== "research").map((topic) => topic.id));
  const state = { index: 0, answers: [], correct: 0, sections: [], questions: [] };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function makeTopicSections() {
    const researchTopics = QB.CONCEPTS.map((concept) => ({
      id: `research-${concept.id}`,
      categoryId: "research",
      categoryLabel: categories[2].label,
      label: concept.label,
      questions: QB._util.shuffle(concept.generators).slice(0, 3).map((generator) => Object.assign({}, generator(), {
        topicId: `research-${concept.id}`,
        topicLabel: concept.label,
        challengeCategory: categories[2].label
      }))
    }));
    const influenceAreas = [
      { id: "situational_influence", label: "Power of the Situation & Principles of Influence" },
      { id: "persuasion_attitudes", label: "Persuasion & Attitudes" }
    ];
    const influenceTopics = influenceAreas.map((area) => ({
      id: `influence-${area.id}`,
      categoryId: "influence",
      categoryLabel: categories[0].label,
      label: area.label,
      questions: (window.Category2QuestionBank || []).filter((question) => question.category === area.id).map((question) => Object.assign({}, question, {
        type: "single",
        concept: question.category,
        topicId: `influence-${area.id}`,
        topicLabel: area.label,
        challengeCategory: categories[0].label
      }))
    }));
    const specialAreas = [
      { id: "consumer_generated_content", label: "Consumer-Generated Content" },
      { id: "online_reviews", label: "Online Reviews" },
      { id: "influencer_marketing", label: "Influencer Marketing" },
      { id: "digital_advertising", label: "Digital Advertising & AEO" },
      { id: "consumer_happiness", label: "Consumer Happiness & Values" },
      { id: "deceptive_design", label: "Deceptive Design" },
      { id: "charitable_giving", label: "Consumer Charitable Giving" }
    ];
    const specialTopics = specialAreas.map((area) => ({
      id: `special-${area.id}`,
      categoryId: "special",
      categoryLabel: categories[1].label,
      label: area.label,
      questions: (window.Category3QuestionBank || []).filter((question) => question.category === area.id).map((question) => Object.assign({}, question, {
        type: "single",
        concept: question.category,
        topicId: `special-${area.id}`,
        topicLabel: area.label,
        challengeCategory: categories[1].label
      }))
    }));
    return influenceTopics.concat(specialTopics, researchTopics).filter((topic) => topic.questions.length);
  }

  function renderSetup() {
    const totalAvailable = topicSections.reduce((sum, topic) => sum + topic.questions.length, 0);
    const selectedQuestions = topicSections.filter((topic) => selectedTopicIds.has(topic.id)).reduce((sum, topic) => sum + topic.questions.length, 0);
    root.innerHTML = `
      <section class="challenge-screen practice-setup">
        <p class="eyebrow">AT-HOME PRACTICE</p>
        <h1>Choose what to practice.</h1>
        <p class="lede">The first two categories are the larger Section 3 exam portion. Consumer Research &amp; Experiments is cumulative review.</p>
        <div class="topic-picker-actions"><button class="quiet-button" id="select-all-topics">Select all</button><button class="quiet-button" id="clear-topics">Clear selection</button></div>
        <div class="topic-groups">${categories.map((category) => {
          const topics = topicSections.filter((topic) => topic.categoryId === category.id);
          const selectedCount = topics.filter((topic) => selectedTopicIds.has(topic.id)).length;
          return `<section class="topic-group" data-category-group="${category.id}">
            <label class="topic-category-toggle"><input type="checkbox" data-category-toggle="${category.id}" ${selectedCount === topics.length ? "checked" : ""}><span><strong>${escapeHtml(category.label)}</strong><small>${escapeHtml(category.description)}</small><small class="category-portion">${escapeHtml(category.portion)}</small></span><b>${topics.reduce((sum, topic) => sum + topic.questions.length, 0)} questions</b></label>
            <details class="topic-disclosure" ${category.id !== "research" ? "open" : ""}><summary>${category.id === "research" ? "Expand cumulative subtopics" : "Choose individual subtopics"}</summary><div class="topic-choices">${topics.map((topic) => `<label class="topic-choice"><input type="checkbox" data-topic-id="${topic.id}" ${selectedTopicIds.has(topic.id) ? "checked" : ""}><span>${escapeHtml(topic.label)}</span><small>${topic.questions.length}</small></label>`).join("")}</div></details>
          </section>`;
        }).join("")}</div>
        <div class="topic-picker-footer"><p id="selection-summary">${selectedQuestions} questions across ${selectedTopicIds.size} subtopics selected. ${totalAvailable - selectedQuestions} cumulative questions optional.</p><button class="action-button action-primary" id="start-selected" type="button">Start practice · ${selectedQuestions} questions<span aria-hidden="true">→</span></button></div>
      </section>`;

    const topicInputs = Array.from(root.querySelectorAll("[data-topic-id]"));
    const categoryInputs = Array.from(root.querySelectorAll("[data-category-toggle]"));
    const startButton = document.getElementById("start-selected");
    const summary = document.getElementById("selection-summary");

    function syncSelection() {
      selectedTopicIds.clear();
      topicInputs.forEach((input) => {
        if (input.checked) selectedTopicIds.add(input.dataset.topicId);
      });
      categoryInputs.forEach((input) => {
        const groupTopics = topicInputs.filter((topicInput) => topicInput.closest("[data-category-group]").dataset.categoryGroup === input.dataset.categoryToggle);
        const selectedCount = groupTopics.filter((topicInput) => topicInput.checked).length;
        input.checked = selectedCount === groupTopics.length;
        input.indeterminate = selectedCount > 0 && selectedCount < groupTopics.length;
      });
      const selectedQuestions = topicSections.filter((topic) => selectedTopicIds.has(topic.id)).reduce((sum, topic) => sum + topic.questions.length, 0);
      const cumulativeQuestions = topicSections.filter((topic) => topic.categoryId === "research" && !selectedTopicIds.has(topic.id)).reduce((sum, topic) => sum + topic.questions.length, 0);
      summary.textContent = selectedQuestions ? `${selectedQuestions} questions across ${selectedTopicIds.size} subtopics selected.${cumulativeQuestions ? ` ${cumulativeQuestions} cumulative questions optional.` : ""}` : "Choose at least one subtopic to begin.";
      startButton.innerHTML = `Start practice · ${selectedQuestions} questions<span aria-hidden="true">→</span>`;
      startButton.disabled = selectedQuestions === 0;
    }

    topicInputs.forEach((input) => input.addEventListener("change", syncSelection));
    categoryInputs.forEach((input) => input.addEventListener("change", () => {
      const group = input.dataset.categoryToggle;
      topicInputs.forEach((topicInput) => {
        if (topicInput.closest("[data-category-group]").dataset.categoryGroup === group) topicInput.checked = input.checked;
      });
      syncSelection();
    }));
    document.getElementById("select-all-topics").addEventListener("click", () => {
      topicInputs.forEach((input) => { input.checked = true; });
      syncSelection();
    });
    document.getElementById("clear-topics").addEventListener("click", () => {
      topicInputs.forEach((input) => { input.checked = false; });
      syncSelection();
    });
    startButton.addEventListener("click", startPractice);
  }

  function startPractice() {
    state.sections = topicSections.filter((topic) => selectedTopicIds.has(topic.id)).map((topic) => Object.assign({}, topic, {
      questions: QB._util.shuffle(topic.questions)
    }));
    state.questions = state.sections.flatMap((section, sectionIndex) => section.questions.map((question, topicIndex) => Object.assign({}, question, {
      practiceSectionIndex: sectionIndex,
      topicQuestionNumber: topicIndex + 1,
      topicQuestionTotal: section.questions.length,
      selectedTopicNumber: sectionIndex + 1,
      selectedTopicTotal: state.sections.length
    })));
    state.index = 0;
    state.answers = [];
    state.correct = 0;
    renderQuestion();
  }

  function questionCorrectIndices(question) {
    return question.type === "multi" ? question.correctIndices : [question.correctIndex];
  }

  function answerIsCorrect(question, selected) {
    const expected = questionCorrectIndices(question).slice().sort((a, b) => a - b);
    const actual = selected.slice().sort((a, b) => a - b);
    return expected.length === actual.length && expected.every((value, index) => value === actual[index]);
  }

  function answerText(question, selected) {
    return selected.length ? selected.map((index) => question.options[index]).join("; ") : "No answer selected.";
  }

  function feedbackMarkup(question, selected, isCorrect) {
    const correctText = questionCorrectIndices(question).map((index) => question.options[index]).map(escapeHtml).join("; ");
    return `<div class="home-feedback ${isCorrect ? "feedback-right" : "feedback-wrong"}" role="status">
      <strong>${isCorrect ? "Correct." : "Not quite."}</strong>
      ${isCorrect ? "" : `<p><b>Correct answer:</b> ${correctText}</p>`}
      <p>${escapeHtml(question.explanation || "")}</p>
    </div>`;
  }

  function renderQuestion() {
    if (!state.questions.length) {
      renderSetup();
      return;
    }
    const question = state.questions[state.index];
    const section = state.sections[question.practiceSectionIndex];
    const submitted = state.answers[state.index] !== undefined;
    const selected = submitted ? state.answers[state.index].selected : [];
    const correct = submitted ? state.answers[state.index].correct : false;
    root.innerHTML = `
      <section class="challenge-screen home-practice-screen">
        <div class="home-practice-top">
          <div><p class="eyebrow">AT-HOME PRACTICE · ${escapeHtml(question.challengeCategory)}</p><h1>${escapeHtml(section.label)}</h1></div>
          <div class="practice-counter">${question.topicQuestionNumber}<span> / ${question.topicQuestionTotal}</span></div>
        </div>
        <div class="practice-topic-meta"><span>SUBTOPIC ${question.selectedTopicNumber} OF ${question.selectedTopicTotal}</span><span>${question.topicQuestionNumber} OF ${question.topicQuestionTotal} IN THIS TOPIC</span></div>
        <div class="home-practice-progress" aria-label="Question ${question.topicQuestionNumber} of ${question.topicQuestionTotal} in ${escapeHtml(section.label)}"><span style="width:${(question.topicQuestionNumber / question.topicQuestionTotal) * 100}%"></span></div>
        <article class="question-panel home-question-panel">
          <p class="eyebrow">QUESTION ${question.topicQuestionNumber} OF ${question.topicQuestionTotal} IN THIS TOPIC</p>
          <p class="question-stem">${escapeHtml(question.stem)}</p>
          ${question.visual ? `<div class="question-visual">${question.visual}</div>` : ""}
          <div class="challenge-options home-practice-options" id="practice-options"></div>
          <p class="answer-note">${question.type === "multi" ? "Select all that apply, then submit to see feedback." : "Select an answer to see feedback."}</p>
          ${question.type === "multi" && !submitted ? '<button class="action-button action-secondary home-submit" id="submit-answer" disabled>Submit answer</button>' : ""}
          ${submitted ? feedbackMarkup(question, selected, correct) : ""}
          ${submitted ? `<button class="action-button action-primary home-next" id="next-question">${state.index + 1 === state.questions.length ? "See practice results" : question.topicQuestionNumber === question.topicQuestionTotal ? "Next topic" : "Next question"}<span aria-hidden="true">→</span></button>` : ""}
        </article>
      </section>`;

    const options = document.getElementById("practice-options");
    const selectedSet = new Set(selected);
    question.options.forEach((text, optionIndex) => {
      if (question.type === "multi") {
        const label = document.createElement("label");
        label.className = `challenge-option option-checkbox${selectedSet.has(optionIndex) ? " selected" : ""}`;
        label.innerHTML = `<input type="checkbox" value="${optionIndex}" ${selectedSet.has(optionIndex) ? "checked" : ""} ${submitted ? "disabled" : ""}><span class="option-marker">${String.fromCharCode(65 + optionIndex)}</span><span>${escapeHtml(text)}</span>`;
        label.querySelector("input").addEventListener("change", (event) => {
          label.classList.toggle("selected", event.target.checked);
          const submit = document.getElementById("submit-answer");
          if (submit) submit.disabled = options.querySelectorAll("input:checked").length === 0;
        });
        options.appendChild(label);
        return;
      }

      const button = document.createElement("button");
      button.className = `challenge-option${selectedSet.has(optionIndex) ? " selected" : ""}`;
      button.type = "button";
      button.disabled = submitted;
      button.innerHTML = `<span class="option-marker">${String.fromCharCode(65 + optionIndex)}</span><span>${escapeHtml(text)}</span>`;
      button.addEventListener("click", () => submitAnswer([optionIndex]));
      options.appendChild(button);
    });

    if (question.type === "multi" && !submitted) {
      document.getElementById("submit-answer").addEventListener("click", () => {
        const picked = Array.from(options.querySelectorAll("input:checked"), (input) => Number(input.value));
        if (picked.length) submitAnswer(picked);
      });
    }
    if (submitted) {
      const correctIndices = questionCorrectIndices(question);
      options.querySelectorAll(".challenge-option").forEach((option, optionIndex) => {
        const input = option.querySelector("input");
        if (input) input.disabled = true;
        else option.disabled = true;
        if (correctIndices.includes(optionIndex)) option.classList.add("answer-correct");
        else if (selected.includes(optionIndex)) option.classList.add("answer-wrong");
      });
      document.getElementById("next-question").addEventListener("click", nextQuestion);
    }
  }

  function submitAnswer(selected) {
    const question = state.questions[state.index];
    const correct = answerIsCorrect(question, selected);
    state.answers[state.index] = { selected, correct };
    if (correct) state.correct += 1;
    renderQuestion();
  }

  function nextQuestion() {
    if (state.index + 1 < state.questions.length) {
      state.index += 1;
      renderQuestion();
    } else {
      renderResults();
    }
  }

  function renderResults() {
    const missed = state.questions.map((question, index) => ({ question, answer: state.answers[index] })).filter((item) => !item.answer.correct);
    root.innerHTML = `
      <section class="challenge-screen home-practice-results">
        <p class="eyebrow">AT-HOME PRACTICE COMPLETE</p>
        <div class="practice-result-hero"><div class="practice-result-score">${state.correct}<span> / ${state.questions.length}</span></div><div><h1>Keep building your recall.</h1><p>Scores and missed answers are grouped by subtopic. Nothing is timed or submitted.</p></div></div>
        <div class="topic-score-list">${state.sections.map((section) => {
          const sectionQuestions = state.questions.map((question, index) => ({ question, answer: state.answers[index] })).filter((item) => item.question.topicId === section.id);
          const sectionCorrect = sectionQuestions.filter((item) => item.answer.correct).length;
          return `<div class="topic-score-row"><span>${escapeHtml(section.categoryLabel)} · ${escapeHtml(section.label)}</span><strong>${sectionCorrect} / ${sectionQuestions.length}</strong></div>`;
        }).join("")}</div>
        <div class="practice-result-actions"><button class="action-button action-primary" id="restart-practice">Practice these topics again<span aria-hidden="true">↻</span></button><button class="action-button action-secondary" id="choose-topics">Choose different topics</button><a class="action-button action-secondary" href="index.html">Back to game menu</a></div>
        ${missed.length ? `<div class="missed-review"><div class="review-heading"><div><p class="eyebrow">REVIEW</p><h2>Questions to revisit</h2></div><span>${missed.length} missed</span></div>${state.sections.map((section) => {
          const sectionMissed = missed.filter(({ question }) => question.topicId === section.id);
          if (!sectionMissed.length) return "";
          return `<section class="missed-topic"><h3>${escapeHtml(section.label)}</h3>${sectionMissed.map(({ question, answer }, index) => {
            const correctText = questionCorrectIndices(question).map((optionIndex) => question.options[optionIndex]).map(escapeHtml).join("; ");
            return `<article class="missed-question"><p class="eyebrow">${escapeHtml(section.categoryLabel)} · ${index + 1}</p><h4>${escapeHtml(question.stem)}</h4><p><strong>Your answer:</strong> ${escapeHtml(answerText(question, answer.selected))}</p><p><strong>Correct answer:</strong> ${correctText}</p><p class="explanation">${escapeHtml(question.explanation || "")}</p></article>`;
          }).join("")}</section>`;
        }).join("")}</div>` : '<p class="all-correct-note">Perfect recall. You answered every selected question correctly.</p>'}
      </section>`;
    document.getElementById("restart-practice").addEventListener("click", () => {
      startPractice();
    });
    document.getElementById("choose-topics").addEventListener("click", renderSetup);
  }

  renderSetup();
})();
