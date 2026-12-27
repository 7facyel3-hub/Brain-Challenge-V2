const QUESTIONS = [
  { emoji: "🧮", q: "ما العدد الذي إذا أضفت إليه نصفه ثم ربعه صار 21؟", opts: ["10", "12", "14", "16"], ans: 1, hint: "12 + 6 + 3 = 21" },
  { emoji: "☁️", q: "يمشي بلا أرجل ويبكي بلا عيون، فما هو؟", opts: ["الظل", "السحاب", "الريح", "الوقت"], ans: 1, hint: "السحاب ينزل المطر" },
  { emoji: "✖️", q: "كم ناتج 9 × 7 − 13؟", opts: ["48", "50", "52", "54"], ans: 1, hint: "63 − 13 = 50" },
  { emoji: "⏳", q: "شيء كلما زاد نقص، ما هو؟", opts: ["العمر", "الرصيد", "الظلام", "الوقود"], ans: 0, hint: "العمر" },
  { emoji: "✍️", q: "تشابه النطق واختلاف المعنى يُسمّى؟", opts: ["مرادف", "جناس", "مصدر", "كناية"], ans: 1, hint: "الجناس" },
  { emoji: "🔢", q: "أكمل السلسلة: 2 ، 6 ، 12 ، 20 ، 30 ، ؟", opts: ["36", "40", "42", "48"], ans: 2, hint: "الفرق يزيد 2 في كل خطوة" },
  { emoji: "🍎", q: "معك 3 تفاحات وأخذت منها 2، كم تفاحة معك؟", opts: ["1", "2", "3", "0"], ans: 1, hint: "أنت أخذت 2" },
  { emoji: "🪐", q: "أي كوكب يُعرف بالكوكب الأحمر؟", opts: ["زحل", "المريخ", "عطارد", "نبتون"], ans: 1, hint: "المريخ" },
  { emoji: "🗝️", q: "له أسنان ولا يعض، ما هو؟", opts: ["المنشار", "المفتاح", "المشط", "القفل"], ans: 1, hint: "المفتاح" },
  { emoji: "🌍", q: "ما أكبر محيط على وجه الأرض؟", opts: ["الأطلسي", "الهندي", "الهادئ", "المتجمد"], ans: 2, hint: "المحيط الهادئ" }
];

const BEST_KEY = "brain_challenge_v2_best";
const $ = (id) => document.getElementById(id);

let idx = 0, score = 0, left = 20, timer = null, answered = false, soundOn = true, audioCtx = null;

const getBest = () => Number(localStorage.getItem(BEST_KEY) || 0);
const setBest = (v) => localStorage.setItem(BEST_KEY, String(v));

function beep(freq, dur = 0.14) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (_) {}
}

function showPanel(name) {
  ["home", "game", "result"].forEach((id) => $(id).classList.toggle("hidden", id !== name));
}

function refreshHome() {
  $("bestHome").textContent = String(getBest());
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function startTimer() {
  stopTimer();
  left = 20;
  $("timer").textContent = String(left);
  timer = setInterval(() => {
    left -= 1;
    $("timer").textContent = String(Math.max(0, left));
    if (left <= 0) {
      stopTimer();
      handleChoice(null);
    }
  }, 1000);
}

function renderQuestion() {
  answered = false;
  const q = QUESTIONS[idx];
  $("levelLabel").textContent = `المستوى ${idx + 1} / ${QUESTIONS.length}`;
  $("score").textContent = String(score);
  $("progressFill").style.width = `${(idx / QUESTIONS.length) * 100}%`;
  $("qEmoji").textContent = q.emoji;
  $("question").textContent = q.q;
  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("nextBtn").classList.add("hidden");
  $("answers").innerHTML = "";

  q.opts.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "answer";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleChoice(i, btn));
    $("answers").appendChild(btn);
  });

  startTimer();
}

function handleChoice(choice, btn) {
  if (answered) return;
  answered = true;
  stopTimer();

  const q = QUESTIONS[idx];
  const buttons = [...$("answers").querySelectorAll("button")];
  buttons.forEach((b) => (b.disabled = true));
  buttons[q.ans]?.classList.add("correct");

  if (choice === q.ans) {
    const gain = 10 + Math.max(5, Math.round(left / 2));
    score += gain;
    $("score").textContent = String(score);
    $("feedback").textContent = `إجابة صحيحة! +${gain} نقطة`;
    $("feedback").classList.add("good");
    beep(660, 0.14);
  } else {
    if (btn) btn.classList.add("wrong");
    $("feedback").textContent = choice === null ? `انتهى الوقت — ${q.hint}` : `تلميح: ${q.hint}`;
    $("feedback").classList.add("bad");
    beep(240, 0.2);
  }

  $("nextBtn").textContent = idx + 1 < QUESTIONS.length ? "السؤال التالي ←" : "عرض النتيجة ←";
  $("nextBtn").classList.remove("hidden");
}

function finishGame() {
  stopTimer();
  $("progressFill").style.width = "100%";
  const prevBest = getBest();
  const isRecord = score > prevBest;
  if (isRecord) setBest(score);

  $("finalScore").textContent = String(score);
  $("bestText").textContent = isRecord ? "رقم قياسي جديد على هذا الجهاز!" : `أفضل نتيجة: ${Math.max(score, prevBest)}`;
  $("resultTitle").textContent = score >= 140 ? "عبقري V2!" : score >= 90 ? "أحسنت!" : "محاولة جيدة!";
  $("resultText").textContent = "شارك النتيجة وتحدّى أصدقاءك.";
  refreshHome();
  showPanel("result");
}

async function shareScore(text) {
  if (navigator.share) {
    try { await navigator.share({ title: "Brain Challenge V2", text }); return; } catch (_) {}
  }
  try {
    await navigator.clipboard.writeText(text);
    alert("تم نسخ نص التحدّي.");
  } catch (_) {
    alert(text);
  }
}

$("soundBtn").addEventListener("click", () => {
  soundOn = !soundOn;
  $("soundBtn").textContent = soundOn ? "🔊" : "🔇";
});

$("startBtn").addEventListener("click", () => {
  idx = 0;
  score = 0;
  showPanel("game");
  renderQuestion();
});

$("nextBtn").addEventListener("click", () => {
  if (idx + 1 < QUESTIONS.length) {
    idx += 1;
    renderQuestion();
  } else {
    finishGame();
  }
});

$("againBtn").addEventListener("click", () => {
  idx = 0;
  score = 0;
  showPanel("game");
  renderQuestion();
});

$("homeBtn").addEventListener("click", () => showPanel("home"));
$("shareHome").addEventListener("click", () =>
  shareScore(`جرّب تحدّي العباقرة Brain Challenge V2! أفضل نتيجة عندي: ${getBest()} نقطة.`)
);
$("shareResult").addEventListener("click", () =>
  shareScore(`حققت ${score} نقطة في Brain Challenge V2 — هل تتفوّق عليّ؟`)
);

refreshHome();
