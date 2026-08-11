(function () {
  const questions = QUIZ_QUESTIONS;
  const totalQuestions = questions.length;
  const TIME_LIMIT = 10;
  const TIMEOUT_DELAY = 1500;

  let currentIndex = 0;
  let score = 0;
  let answered = false;
  let timerInterval = null;
  let timeLeft = TIME_LIMIT;
  let timeoutId = null;

  const screens = {
    welcome: document.getElementById("screen-welcome"),
    quiz: document.getElementById("screen-quiz"),
    results: document.getElementById("screen-results")
  };

  const els = {
    totalQuestions: document.getElementById("total-questions"),
    btnStart: document.getElementById("btn-start"),
    questionNumber: document.getElementById("question-number"),
    score: document.getElementById("score"),
    progressFill: document.getElementById("progress-fill"),
    timer: document.getElementById("timer"),
    timerValue: document.getElementById("timer-value"),
    timerFill: document.getElementById("timer-fill"),
    questionCategory: document.getElementById("question-category"),
    questionText: document.getElementById("question-text"),
    questionCard: document.getElementById("question-card"),
    answers: document.getElementById("answers"),
    feedback: document.getElementById("feedback"),
    feedbackCard: document.getElementById("feedback-card"),
    feedbackIcon: document.getElementById("feedback-icon"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackText: document.getElementById("feedback-text"),
    btnNext: document.getElementById("btn-next"),
    resultsPercent: document.getElementById("results-percent"),
    resultsRingFill: document.getElementById("results-ring-fill"),
    resultsTitle: document.getElementById("results-title"),
    resultsSubtitle: document.getElementById("results-subtitle"),
    resultsCorrect: document.getElementById("results-correct"),
    resultsWrong: document.getElementById("results-wrong"),
    btnRestart: document.getElementById("btn-restart")
  };

  const RING_CIRCUMFERENCE = 2 * Math.PI * 52;
  const TIMER_CIRCUMFERENCE = 2 * Math.PI * 15.5;

  els.totalQuestions.textContent = totalQuestions;
  els.resultsRingFill.style.strokeDasharray = RING_CIRCUMFERENCE;
  els.timerFill.style.strokeDasharray = TIMER_CIRCUMFERENCE;

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("screen--active"));
    screens[name].classList.add("screen--active");
  }

  function clearPendingTimeout() {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    els.timerValue.textContent = timeLeft;
    const offset = TIMER_CIRCUMFERENCE - (timeLeft / TIME_LIMIT) * TIMER_CIRCUMFERENCE;
    els.timerFill.style.strokeDashoffset = offset;

    els.timer.classList.remove("timer--warning", "timer--critical");
    if (timeLeft <= 3) {
      els.timer.classList.add("timer--critical");
    } else if (timeLeft <= 5) {
      els.timer.classList.add("timer--warning");
    }
  }

  function startTimer() {
    stopTimer();
    clearPendingTimeout();
    timeLeft = TIME_LIMIT;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
      timeLeft--;
      updateTimerDisplay();

      if (timeLeft <= 0) {
        stopTimer();
        handleTimeout();
      }
    }, 1000);
  }

  function disableAnswers() {
    els.answers.querySelectorAll(".answer-btn").forEach((b) => {
      b.classList.add("answer-btn--disabled");
      b.disabled = true;
    });
  }

  function resetGame() {
    stopTimer();
    clearPendingTimeout();
    hideFeedback();
    currentIndex = 0;
    score = 0;
    answered = false;
    els.score.textContent = "0";
    els.progressFill.style.width = "0%";
    els.answers.innerHTML = "";
  }

  function startGame() {
    resetGame();
    showScreen("quiz");
    renderQuestion();
  }

  function updateHeader() {
    els.questionNumber.textContent = `${currentIndex + 1} / ${totalQuestions}`;
    els.score.textContent = score;
    const progress = (currentIndex / totalQuestions) * 100;
    els.progressFill.style.width = `${progress}%`;
  }

  function renderQuestion() {
    answered = false;
    const q = questions[currentIndex];

    updateHeader();
    els.questionCategory.textContent = q.category;
    els.questionText.textContent = q.question;
    els.questionCard.classList.remove("question-card--enter");
    void els.questionCard.offsetWidth;
    els.questionCard.classList.add("question-card--enter");

    els.answers.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    q.answers.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.className = "answer-btn";
      btn.innerHTML = `
        <span class="answer-btn__letter">${letters[i]}</span>
        <span class="answer-btn__text">${text}</span>
      `;
      btn.addEventListener("click", () => selectAnswer(i, btn));
      btn.style.animationDelay = `${i * 0.06}s`;
      els.answers.appendChild(btn);
    });

    startTimer();
  }

  function selectAnswer(index, btn) {
    if (answered) return;
    answered = true;
    stopTimer();

    const q = questions[currentIndex];
    const isCorrect = index === q.correct;

    if (isCorrect) {
      score++;
      els.score.textContent = score;
      btn.classList.add("answer-btn--correct");
    } else {
      btn.classList.add("answer-btn--wrong");
      const correctBtn = els.answers.children[q.correct];
      if (correctBtn) correctBtn.classList.add("answer-btn--correct");
    }

    disableAnswers();
    setTimeout(() => showFeedback(isCorrect, q.answers[q.correct], false), 400);
  }

  function handleTimeout() {
    if (answered) return;
    answered = true;

    const q = questions[currentIndex];
    const correctBtn = els.answers.children[q.correct];
    if (correctBtn) correctBtn.classList.add("answer-btn--correct");

    disableAnswers();
    showFeedback(false, q.answers[q.correct], true);

    timeoutId = setTimeout(nextQuestion, TIMEOUT_DELAY);
  }

  function showFeedback(isCorrect, correctAnswer, isTimeout) {
    els.feedbackCard.className = "feedback__card " + (
      isTimeout ? "feedback__card--timeout" :
      isCorrect ? "feedback__card--correct" : "feedback__card--wrong"
    );

    if (isTimeout) {
      els.feedbackIcon.textContent = "⏱️";
      els.feedbackTitle.textContent = "Время вышло!";
      els.feedbackText.textContent = `Правильный ответ: ${correctAnswer}. Баллы не начислены.`;
    } else {
      els.feedbackIcon.textContent = isCorrect ? "🎉" : "😅";
      els.feedbackTitle.textContent = isCorrect ? "Верно!" : "Не совсем...";
      els.feedbackText.textContent = isCorrect
        ? "Отличный ответ, так держать!"
        : `Правильный ответ: ${correctAnswer}`;
    }

    els.feedback.classList.add("feedback--visible");
    els.feedback.setAttribute("aria-hidden", "false");
    els.btnNext.style.display = isTimeout ? "none" : "";
  }

  function hideFeedback() {
    els.feedback.classList.remove("feedback--visible");
    els.feedback.setAttribute("aria-hidden", "true");
    els.btnNext.style.display = "";
  }

  function nextQuestion() {
    clearPendingTimeout();
    stopTimer();
    hideFeedback();
    currentIndex++;

    if (currentIndex >= totalQuestions) {
      showResults();
    } else {
      renderQuestion();
    }
  }

  function showResults() {
    showScreen("results");

    const wrong = totalQuestions - score;
    const percent = Math.round((score / totalQuestions) * 100);

    els.resultsCorrect.textContent = score;
    els.resultsWrong.textContent = wrong;
    els.resultsPercent.textContent = `${percent}%`;
    els.resultsSubtitle.textContent = `Ты набрал ${score} из ${totalQuestions}`;

    const offset = RING_CIRCUMFERENCE - (percent / 100) * RING_CIRCUMFERENCE;
    els.resultsRingFill.style.strokeDashoffset = offset;

    let title, ringColor;
    if (percent >= 90) {
      title = "Легенда! 🔥";
      ringColor = "#2dd4bf";
    } else if (percent >= 70) {
      title = "Отлично! 💪";
      ringColor = "#38bdf8";
    } else if (percent >= 50) {
      title = "Неплохо! 👍";
      ringColor = "#2563eb";
    } else {
      title = "Ещё чуть-чуть! 💡";
      ringColor = "#1e40af";
    }

    els.resultsTitle.textContent = title;
    els.resultsRingFill.style.stroke = ringColor;
  }

  els.btnStart.addEventListener("click", startGame);
  els.btnNext.addEventListener("click", nextQuestion);
  els.btnRestart.addEventListener("click", startGame);
})();
