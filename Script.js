<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#10152f">
  <title>Brain Challenge V2 | تحدّي العباقرة</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    :root{--bg:#0b1024;--panel:#151d3b;--panel2:#202b50;--text:#f6f7ff;--muted:#aab5d5;--gold:#ffd166;--cyan:#54d6e8;--green:#42d69a;--red:#ff7185}
    *{box-sizing:border-box}
    body{margin:0;min-height:100vh;background:radial-gradient(circle at 50% 0,#25336b 0,var(--bg) 48%);color:var(--text);font-family:'Cairo',system-ui,sans-serif;display:flex;justify-content:center;padding:22px 14px}
    .app{width:min(100%,520px)}
    .top{display:flex;align-items:center;gap:12px;margin:5px 0 20px}
    .logo{width:54px;height:54px;border-radius:18px;background:linear-gradient(135deg,#6a5cff,#26bfd2);display:grid;place-items:center;font-size:30px;box-shadow:0 8px 25px #0005}
    h1{font-size:20px;margin:0;font-weight:900;direction:ltr;text-align:right}
    h1 span{color:var(--gold)}
    .eyebrow{color:var(--cyan);font-size:12px;margin:0;font-weight:800}
    .icon-btn{margin-right:auto;border:1px solid #ffffff22;background:#ffffff10;color:white;border-radius:14px;padding:10px;font-size:19px}
    .panel{background:linear-gradient(155deg,#1b2548ee,#111832f5);border:1px solid #ffffff18;border-radius:26px;padding:23px;box-shadow:0 20px 55px #0005}
    .hidden{display:none!important}
    .hero{text-align:center;padding:12px 0 20px}
    .hero-icon{font-size:54px;margin-bottom:4px}
    h2{font-size:25px;margin:4px 0 8px;font-weight:900}
    .hero p:not(.eyebrow){color:var(--muted);margin:0}
    .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0 22px}
    .stats div{background:#ffffff0b;border:1px solid #ffffff12;border-radius:16px;padding:12px 5px;text-align:center}
    .stats strong{display:block;color:var(--gold);font-size:21px}
    .stats span{display:block;color:var(--muted);font-size:11px}
    button{font:inherit;cursor:pointer}
    .primary,.secondary{width:100%;border:0;border-radius:15px;padding:13px 16px;font-weight:900;margin-top:10px}
    .primary{background:linear-gradient(90deg,#ffd166,#ffb84d);color:#1c2140;box-shadow:0 7px 20px #ffbd4d30}
    .secondary{background:#ffffff12;border:1px solid #ffffff24;color:var(--text)}
    .tiny,footer{font-size:11px;color:#8592b8;text-align:center;margin:17px 0 0}
    .game-meta{display:flex;justify-content:space-between;color:var(--muted);font-weight:800}
    .game-meta b{color:var(--gold)}
    .progress{height:8px;background:#ffffff18;border-radius:20px;overflow:hidden;margin:12px 0 18px}
    .progress div{height:100%;width:0;background:linear-gradient(90deg,var(--cyan),#8c7bff);transition:width .3s}
    .timer-row{display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:13px}
    .timer-row strong{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#ffffff12;color:var(--gold);font-size:19px}
    .question-card{background:linear-gradient(145deg,#293763,#202b50);border:1px solid #ffffff18;border-radius:20px;padding:22px 15px;text-align:center;margin:15px 0}
    .q-emoji{font-size:34px}
    .question-card h2{font-size:21px;line-height:1.7;margin:10px 0 0}
    .answers{display:grid;gap:10px}
    .answer{background:#ffffff0c;border:1px solid #ffffff20;color:var(--text);padding:13px;border-radius:14px;text-align:right;font-weight:700}
    .answer:disabled{cursor:default;opacity:1}
    .answer.correct{background:#1d684e;border-color:var(--green)}
    .answer.wrong{background:#713246;border-color:var(--red)}
    .feedback{min-height:28px;text-align:center;font-weight:800;margin:12px 0 0}
    .feedback.good{color:var(--green)}.feedback.bad{color:var(--red)}
    .result-score{display:flex;justify-content:center;align-items:baseline;gap:8px;margin:0 0 12px;color:var(--gold)}
    .result-score strong{font-size:58px;line-height:1}
    .best-text{text-align:center;color:var(--cyan);font-weight:800}
    .text-btn{display:block;margin:13px auto 0;background:none;border:0;color:var(--muted);text-decoration:underline}
    footer{padding:12px}
    @media(max-width:380px){.panel{padding:17px}.stats span{font-size:10px}h2{font-size:22px}}
  </style>
</head>
<body>
  <main class="app">
    <header class="top">
      <div class="logo">🧠</div>
      <div><p class="eyebrow">الإصدار الثاني</p><h1>Brain Challenge <span>V2</span></h1></div>
      <button id="soundBtn" class="icon-btn" aria-label="تشغيل أو إيقاف الصوت">🔊</button>
    </header>

    <section id="home" class="panel">
      <div class="hero">
        <div class="hero-icon">🏆</div>
        <p class="eyebrow">هل أنت مستعد؟</p>
        <h2>تحدّى ذكاءك!</h2>
        <p>حلّ الألغاز، اجمع النقاط، وارتقِ عبر المستويات.</p>
      </div>
      <div class="stats">
        <div><strong id="bestHome">0</strong><span>أفضل نتيجة</span></div>
        <div><strong>10</strong><span>ألغاز في هذه النسخة</span></div>
        <div><strong>⏱️ 20</strong><span>ثانية لكل لغز</span></div>
      </div>
      <button id="startBtn" class="primary">🚀 ابدأ التحدّي</button>
      <button id="shareHome" class="secondary">👥 تحدّى صديقاً</button>
      <p class="tiny">النسخة الأولى محفوظة — هذه نسخة مستقلة للتطوير.</p>
    </section>

    <section id="game" class="panel hidden">
      <div class="game-meta">
        <span id="levelLabel">المستوى 1 / 10</span>
        <span>⭐ <b id="score">0</b></span>
      </div>
      <div class="progress"><div id="progressFill"></div></div>
      <div class="timer-row"><span>الوقت المتبقي</span><strong id="timer">20</strong></div>
      <div class="question-card">
        <div id="qEmoji" class="q-emoji">🧩</div>
        <h2 id="question">...</h2>
      </div>
      <div id="answers" class="answers"></div>
      <p id="feedback" class="feedback" aria-live="polite"></p>
      <button id="nextBtn" class="primary hidden">السؤال التالي ←</button>
    </section>

    <section id="result" class="panel hidden">
      <div class="hero">
        <div class="hero-icon">🎉</div>
        <p class="eyebrow">انتهى التحدّي</p>
        <h2 id="resultTitle">أحسنت!</h2>
        <p id="resultText">نتيجتك رائعة.</p>
      </div>
      <div class="result-score"><strong id="finalScore">0</strong><span>نقطة</span></div>
      <p id="bestText" class="best-text"></p>
      <button id="againBtn" class="primary">🔁 العب من جديد</button>
      <button id="shareResult" class="secondary">👥 شارك نتيجتك مع الأصدقاء</button>
      <button id="homeBtn" class="text-btn">العودة للرئيسية</button>
    </section>

    <footer>Brain Challenge V2 · تحدّي العباقرة 🧠</footer>
  </main>
  <script src="script.js"></script>
</body>
</html>
