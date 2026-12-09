(function () {
  "use strict";

  const root = document.getElementById("matching-root");
  const ATTEMPT_STORAGE_KEY = "cb_matching_attempt_count_v1";
  const principles = [
    { key: "scarcity", label: "Scarcity", match: "Emphasize genuinely limited availability or a limited-time opportunity." },
    { key: "social-proof", label: "Social proof", match: "Show that many other people use, recommend, or approve of the product." },
    { key: "authority", label: "Authority", match: "Use a credible expert or recognized authority to support a recommendation." },
    { key: "liking", label: "Liking", match: "Similarity and ingratiation." },
    { key: "reciprocity", label: "Reciprocity", match: "Door-in-the-face and that's-not-all techniques." },
    { key: "commitment", label: "Commitment and consistency", match: "Foot-in-the-door and lowball: an earlier commitment makes people more likely to follow through." }
  ];

  const caseStudies = [
    { key: "jcpenney", label: "JCPenney pricing change", match: "Removing coupons, sales, and reference prices reduced transaction utility: shoppers missed the feeling of getting a deal." },
    { key: "tropicana", label: "Tropicana rebrand", match: "Replacing familiar packaging cues weakened recognition; after sales fell, the company restored the earlier design." },
    { key: "elementary", label: "Elementary restaurant", match: "Childlike branding set the wrong expectations for upscale food and may have attracted the wrong audience." },
    { key: "ikea", label: "IKEA store layout", match: "A guided maze route exposes shoppers to staged rooms and more products, encouraging discovery and add-on purchases." },
    { key: "palessi", label: "Palessi / Payless", match: "Luxury surroundings and branding raised perceived quality and willingness to pay for ordinary Payless shoes." }
  ];
  const totalPairs = principles.length + caseStudies.length;
  const pairPalettes = {
    principles: [
      { ink: "#286a91", fill: "#e4f1f7" },
      { ink: "#477640", fill: "#e9f2e5" },
      { ink: "#15747a", fill: "#e2f1f0" },
      { ink: "#76569b", fill: "#f0eafa" },
      { ink: "#4f63a2", fill: "#e9edf8" },
      { ink: "#3c7b9d", fill: "#e5f1f6" }
    ],
    cases: [
      { ink: "#15747a", fill: "#e2f1f0" },
      { ink: "#496aa8", fill: "#e9edf8" },
      { ink: "#596da5", fill: "#e9edf8" },
      { ink: "#7557a3", fill: "#f0eafa" },
      { ink: "#2f7b58", fill: "#e9f2e5" }
    ]
  };

  let game = null;
  let tick = null;
  let clearMistake = null;
  let fallbackAttemptCount = 0;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function shuffle(items) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const target = Math.floor(Math.random() * (index + 1));
      [result[index], result[target]] = [result[target], result[index]];
    }
    return result;
  }

  function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }

  function pairTone(group, key) {
    const items = group === "principles" ? principles : caseStudies;
    const index = items.findIndex((item) => item.key === key);
    return pairPalettes[group][index];
  }

  function nextAttemptNumber() {
    try {
      const previous = Number.parseInt(window.localStorage.getItem(ATTEMPT_STORAGE_KEY) || "0", 10);
      const next = (Number.isFinite(previous) ? previous : 0) + 1;
      window.localStorage.setItem(ATTEMPT_STORAGE_KEY, String(next));
      return next;
    } catch (error) {
      fallbackAttemptCount += 1;
      return fallbackAttemptCount;
    }
  }

  function renderHome() {
    stopClock();
    root.innerHTML = `
      <section class="challenge-screen match-home">
        <div class="match-hero">
          <div>
            <p class="eyebrow">ONE ROUND · ${totalPairs} MATCHES</p>
            <h1>Match fast.<br><em>Finish perfect.</em></h1>
            <p class="lede">Match the six influence principles to their uses, then connect five case studies to their takeaways. Complete all pairs, raise your hand, and show Prof Mrkva your score screen.</p>
          </div>
          <div class="match-stats" aria-hidden="true"><strong>${principles.length}</strong><span>principles</span><i>+</i><strong>${caseStudies.length}</strong><span>case studies</span></div>
        </div>
        <div class="match-rules">
          <span class="eyebrow">HOW TO PLAY</span>
          <p>Tap one item in a column, then tap its match in the other column. Every pairing locks in; incorrect pairs count as wrong and cannot be changed. There is no countdown, so finish accurately and quickly.</p>
        </div>
        <button class="action-button action-primary match-start" id="start-game">Start matching<span aria-hidden="true">→</span></button>
      </section>`;
    document.getElementById("start-game").addEventListener("click", startGame);
  }

  function startGame() {
    game = {
      attemptNumber: nextAttemptNumber(),
      startTime: Date.now(),
      elapsedSeconds: 0,
      mistakes: 0,
      matched: { principles: [], cases: [] },
      locked: { principles: { left: [], right: [] }, cases: { left: [], right: [] } },
      incorrect: { principles: { left: [], right: [] }, cases: { left: [], right: [] } },
      completed: { principles: 0, cases: 0 },
      selected: null,
      resolvingMistake: false,
      rightOrder: { principles: shuffle(principles), cases: shuffle(caseStudies) }
    };
    renderGame();
    tick = window.setInterval(() => {
      game.elapsedSeconds = Math.floor((Date.now() - game.startTime) / 1000);
      const timer = document.getElementById("game-time");
      if (timer) timer.textContent = formatTime(game.elapsedSeconds);
    }, 250);
  }

  function pairButtons(group, side, items) {
    return items.map((item, index) => {
      const isLocked = game.locked[group][side].includes(item.key);
      const isMatched = game.matched[group].includes(item.key);
      const isIncorrect = game.incorrect[group][side].includes(item.key);
      const tone = pairTone(group, item.key);
      return `<button class="match-option ${side === "right" ? "match-definition" : "match-prompt"}${isMatched ? " is-matched" : ""}${isIncorrect ? " is-incorrect" : ""}" type="button" data-group="${group}" data-side="${side}" data-key="${escapeHtml(item.key)}" style="--pair-ink:${tone.ink};--pair-fill:${tone.fill}" ${isLocked ? "disabled" : ""}>
        ${side === "left" ? `<span class="match-index">${String(index + 1).padStart(2, "0")}</span>` : ""}
        <span>${escapeHtml(side === "left" ? item.label : item.match)}</span>
        ${isMatched ? '<span class="matched-mark" aria-label="Matched">✓</span>' : isIncorrect ? '<span class="incorrect-mark" aria-label="Incorrect">×</span>' : ""}
      </button>`;
    }).join("");
  }

  function renderGame() {
    const done = game.completed.principles + game.completed.cases;
    root.innerHTML = `
      <section class="challenge-screen match-game">
        <div class="game-topline">
          <div><p class="eyebrow">MATCHING SPEED GAME</p><h1>Find all ${totalPairs} pairs.</h1></div>
          <div class="game-clock"><span class="eyebrow">TIME</span><strong id="game-time">${formatTime(game.elapsedSeconds)}</strong></div>
        </div>
        <div class="game-progress" aria-label="${done} of ${totalPairs} pairings resolved"><span style="width:${(done / totalPairs) * 100}%"></span></div>
        <p class="match-status" id="match-status" role="status" aria-live="polite">Select an item, then select its match. ${done} of ${totalPairs} pairings resolved.</p>
        <section class="match-set" aria-labelledby="principles-heading">
          <div class="set-heading"><span class="set-number">01</span><div><p class="eyebrow">MATCH ${principles.length} PAIRS</p><h2 id="principles-heading">Principles of influence</h2></div><span class="set-count" id="principle-count">${game.completed.principles}/${principles.length}</span></div>
          <div class="match-columns"><div class="match-column"><h3>Principle</h3>${pairButtons("principles", "left", principles)}</div><div class="match-column"><h3>Technique or use</h3>${pairButtons("principles", "right", game.rightOrder.principles)}</div></div>
        </section>
        <section class="match-set" aria-labelledby="cases-heading">
          <div class="set-heading"><span class="set-number">02</span><div><p class="eyebrow">MATCH ${caseStudies.length} PAIRS</p><h2 id="cases-heading">Case studies &amp; takeaways</h2></div><span class="set-count" id="case-count">${game.completed.cases}/${caseStudies.length}</span></div>
          <div class="match-columns"><div class="match-column"><h3>Case study</h3>${pairButtons("cases", "left", caseStudies)}</div><div class="match-column"><h3>Key takeaway</h3>${pairButtons("cases", "right", game.rightOrder.cases)}</div></div>
        </section>
        <button class="quiet-button match-exit" id="restart-game">Restart round</button>
      </section>`;
    root.querySelectorAll(".match-option").forEach((button) => button.addEventListener("click", onSelect));
    document.getElementById("restart-game").addEventListener("click", startGame);
  }

  function onSelect(event) {
    if (game.resolvingMistake) return;
    const button = event.currentTarget;
    const selected = {
      group: button.dataset.group,
      side: button.dataset.side,
      key: button.dataset.key,
      button
    };
    if (!game.selected || game.selected.group !== selected.group || game.selected.side === selected.side) {
      if (game.selected) game.selected.button.classList.remove("is-selected");
      game.selected = selected;
      button.classList.add("is-selected");
      document.getElementById("match-status").textContent = "Now choose its match in the other column.";
      return;
    }

    const first = game.selected;
    game.selected = null;
    if (first.key === selected.key) {
      game.matched[selected.group].push(selected.key);
      game.locked[selected.group][first.side].push(first.key);
      game.locked[selected.group][selected.side].push(selected.key);
      game.completed[selected.group] += 1;
      first.button.classList.remove("is-selected");
      [first.button, button].forEach((item) => {
        item.classList.remove("is-selected");
        item.classList.add("is-matched");
        item.disabled = true;
      });
      updateProgress();
      document.getElementById("match-status").textContent = "Correct match. Keep going.";
      if (game.completed.principles + game.completed.cases === totalPairs) finishGame();
      return;
    }

    game.mistakes += 1;
    game.resolvingMistake = true;
    game.selected = null;
    first.button.classList.remove("is-selected");
    first.button.classList.add("is-error");
    button.classList.add("is-error");
    document.getElementById("match-status").textContent = "Not a match. Try another pairing.";
    clearMistake = window.setTimeout(() => {
      first.button.classList.remove("is-error");
      button.classList.remove("is-error");
      first.button.classList.add("is-incorrect");
      button.classList.add("is-incorrect");
      first.button.disabled = true;
      button.disabled = true;
      game.locked[selected.group][first.side].push(first.key);
      game.locked[selected.group][selected.side].push(selected.key);
      game.incorrect[selected.group][first.side].push(first.key);
      game.incorrect[selected.group][selected.side].push(selected.key);
      game.completed[selected.group] += 1;
      game.resolvingMistake = false;
      clearMistake = null;
      updateProgress();
      const status = document.getElementById("match-status");
      if (status) status.textContent = `Wrong pairing locked. ${game.completed.principles + game.completed.cases} of ${totalPairs} pairings resolved.`;
      if (game.completed.principles + game.completed.cases === totalPairs) finishGame();
    }, 500);
  }

  function updateProgress() {
    const total = game.completed.principles + game.completed.cases;
    const progress = document.querySelector(".game-progress span");
    progress.style.width = `${(total / totalPairs) * 100}%`;
    document.querySelector(".game-progress").setAttribute("aria-label", `${total} of ${totalPairs} pairings resolved`);
    document.getElementById("principle-count").textContent = `${game.completed.principles}/${principles.length}`;
    document.getElementById("case-count").textContent = `${game.completed.cases}/${caseStudies.length}`;
  }

  function stopClock() {
    if (tick) window.clearInterval(tick);
    if (clearMistake) window.clearTimeout(clearMistake);
    tick = null;
    clearMistake = null;
  }

  function finishGame() {
    game.elapsedSeconds = Math.floor((Date.now() - game.startTime) / 1000);
    stopClock();
    const correctPairs = game.matched.principles.length + game.matched.cases.length;
    const perfect = correctPairs === totalPairs;
    root.innerHTML = `
      <section class="challenge-screen match-results">
        <p class="eyebrow">${perfect ? "PERFECT ROUND" : "ROUND COMPLETE"} · ${correctPairs} OF ${totalPairs} CORRECT</p>
        <div class="win-banner ${perfect ? "score-perfect" : "score-imperfect"}"><span class="win-check" aria-hidden="true">${perfect ? "✓" : "×"}</span><div><h1>${perfect ? "All matches correct." : "Not a perfect round."}</h1><p>${perfect ? "Raise your hand and show Prof Mrkva this screen." : "Your pairings are locked. Restart the round to try again."}</p></div></div>
        <div class="score-grid"><div><span class="eyebrow">ATTEMPT</span><strong>#${game.attemptNumber}</strong></div><div><span class="eyebrow">TIME</span><strong>${formatTime(game.elapsedSeconds)}</strong></div><div><span class="eyebrow">CORRECT PAIRS</span><strong>${correctPairs} / ${totalPairs}</strong></div><div><span class="eyebrow">INCORRECT PAIRINGS</span><strong>${game.mistakes}</strong></div></div>
        <p class="winner-note">${perfect ? "The instructor will confirm who finished first." : "A perfect score is required to win."}</p>
        <p class="attempt-note">Attempt number is stored in this browser on this device.</p>
        <div class="home-actions"><button class="action-button action-primary" id="play-again">Play again<span aria-hidden="true">↻</span></button><a class="action-button action-secondary" href="survivor.html">Back to category challenge</a></div>
      </section>`;
    document.getElementById("play-again").addEventListener("click", startGame);
  }

  renderHome();
})();
