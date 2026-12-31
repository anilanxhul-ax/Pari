const $ = (id) => document.getElementById(id);
const compliments = [
  "Your smile has a way of making a day feel better. ♡",
  "Out of all the people in this world, you'll always be my favourite part. ♡.",
  "Your smile is honestly the prettiest thing I've ever seen. ✨",
  "No matter how far we are, you're always the closest to my heart. 💗",
  "I just want to be one of the reasons you smile every single day.",
  "The way you care about little things is what makes you so rare.🌷"
];
let complimentIndex = 0;
let completed = { hearts:false, quiz:false, memory:false };
let heartCount = 0;
let quizIndex = 0;
let memoryFirst = null, memoryLock = false, memoryMatches = 0;

function toast(message) {
  const el = $("toast"); el.textContent = message; el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2400);
}
function updateProgress() {
  const count = Object.values(completed).filter(Boolean).length;
  $("progressText").textContent = `${count} / 3 unlocked`;
  $("progressFill").style.width = `${count / 3 * 100}%`;
  if (count === 3) {
    $("giftStatus").textContent = "You did it, Pari! Your gift is ready. 🔓";
    $("openGiftBtn").disabled = false;
    $("giftBox").style.filter = "drop-shadow(0 0 18px #e5a1c8)";
    toast("All surprises unlocked! Your gift is ready, Pari! 🎁");
  }
}
function completeGame(key, message) {
  if (!completed[key]) { completed[key] = true; updateProgress(); toast(message); }
}
$("startBtn").addEventListener("click", () => $("hello").scrollIntoView({behavior:"smooth"}));
$("complimentBtn").addEventListener("click", () => {
  complimentIndex = (complimentIndex + 1) % compliments.length;
  $("complimentText").textContent = compliments[complimentIndex];
});

// Gallery: add files named pari-1.jpg through pari-6.jpg in assets/.
const captions = ["A little sunshine ♡","That lovely smile ✨","Simply being Pari 🌷","A moment to remember","Pretty little moments","One of a kind 💗"];
const gallery = $("galleryGrid");
for (let i=1; i<=6; i++) {
  const card = document.createElement("div"); card.className = "photo-card"; card.style.setProperty("--tilt", `${i%2 ? -2 : 2}deg`);
  const img = document.createElement("img"); img.src = `assets/pari-${i}.jpg`; img.alt = `Pari photo ${i}`;
  img.onerror = () => { img.src = `https://placehold.co/600x700/f4e5f1/936b99?text=Add+Pari+Photo+${i}`; };
  const cap = document.createElement("p"); cap.textContent = captions[i-1];
  card.append(img, cap); gallery.append(card);
}

// Hidden hearts game (Special Upgraded Version + Dreamy Background)
const hhStyle = document.createElement("style");
hhStyle.textContent = `
  /* Hidden Hearts game area ka background */
  .hh-game-bg {
    background: linear-gradient(135deg, #fdf2f8 0%, #f3e8ff 50%, #ede9fe 100%) !important;
    border: 1.5px solid #e9d5ff !important;
    border-radius: 20px !important;
    box-shadow: 0 10px 28px rgba(139, 92, 246, 0.14) !important;
    transition: background 0.6s ease, box-shadow 0.6s ease, border-color 0.6s ease;
  }
  /* 5/5 hearts milne par glowing background */
  .hh-game-bg.hh-complete {
    background: linear-gradient(135deg, #fce7f3 0%, #f3e8ff 50%, #e0e7ff 100%) !important;
    border-color: #ec4899 !important;
    box-shadow: 0 0 28px rgba(236, 72, 153, 0.35), 0 0 16px rgba(168, 85, 247, 0.25) !important;
  }
  .hidden-heart.found {
    transform: scale(1.25);
    filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.85));
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s ease;
    animation: foundPulse 1.8s ease-in-out infinite alternate;
  }
  @keyframes foundPulse {
    from { transform: scale(1.15); }
    to { transform: scale(1.3); }
  }
  .hh-burst {
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    font-size: 16px;
    animation: hhPop 0.9s ease-out forwards;
  }
  @keyframes hhPop {
    0% { opacity: 1; transform: translate(0, 0) scale(0.7); }
    100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(1.3); }
  }
`;
document.head.appendChild(hhStyle);

// Hidden Hearts ke parent box ko automatically classy background lagayein
const firstHeart = document.querySelector(".hidden-heart");
const hhContainer = firstHeart ? (firstHeart.closest(".game-card, section, div") || firstHeart.parentElement) : null;
if (hhContainer) {
  hhContainer.classList.add("hh-game-bg");
}

const heartMessages = [
  "Tumhari smile sabse pyari hai! ♡",
  "Stay happy always, Pglu. ✨",
  "You make every day brighter. 🌷",
  "Meri care hamesha saath hai. 💜",
  "Last heart! Tum hamesha special ho! 💜"
];

function spawnHeartBurst(el, count = 10) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const emojis = ["💜", "💗", "✨", "♡", "🌷"];
  for (let k = 0; k < count; k++) {
    const p = document.createElement("span");
    p.className = "hh-burst";
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const angle = (Math.PI * 2 * k) / count;
    const dist = 45 + Math.random() * 45;
    p.style.left = `${cx}px`;
    p.style.top = `${cy}px`;
    p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }
}
// Heart ke theek upar floating sweet message bubble
const hbStyle = document.createElement("style");
hbStyle.textContent = `
  .hh-bubble {
    position: fixed;
    z-index: 99999;
    background: linear-gradient(135deg, #6d28d9, #db2777);
    color: #ffffff;
    padding: 8px 14px;
    border-radius: 50px;
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
    box-shadow: 0 6px 18px rgba(109, 40, 217, 0.35);
    pointer-events: none;
    transform: translate(-50%, -100%);
    animation: hbFloatUp 2.2s ease-out forwards;
  }
  @keyframes hbFloatUp {
    0% { opacity: 0; transform: translate(-50%, -70%) scale(0.85); }
    15% { opacity: 1; transform: translate(-50%, -115%) scale(1.03); }
    80% { opacity: 1; transform: translate(-50%, -135%) scale(1); }
    100% { opacity: 0; transform: translate(-50%, -155%) scale(0.95); }
  }
`;
document.head.appendChild(hbStyle);

function showHeartBubble(el, text) {
  const rect = el.getBoundingClientRect();
  const bubble = document.createElement("div");
  bubble.className = "hh-bubble";
  bubble.textContent = text;
  bubble.style.left = `${rect.left + rect.width / 2}px`;
  bubble.style.top = `${rect.top - 8}px`;
  document.body.appendChild(bubble);
  setTimeout(() => bubble.remove(), 2200);
}
document.querySelectorAll(".hidden-heart").forEach((btn, i) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("found")) return;
    btn.classList.add("found");
    btn.textContent = "💜";
    spawnHeartBurst(btn, 10);
    showHeartBubble(btn, heartMessages[i]);
    heartCount++;
    $("heartFeedback").textContent = `${heartMessages[i]}  (Found: ${heartCount} / 5)`;
    if (heartCount === 5) {
      if (hhContainer) hhContainer.classList.add("hh-complete");
      spawnHeartBurst(btn, 22);
      completeGame("hearts", "All 5 hearts found! You unlocked a piece of your gift! 💗✨");
    }
  });
});

// Quiz – edit these questions/answers to match Pari's actual favourites.
const questions = [
  {q:"Which music world brings so much excitement?", a:["BTS","Classical only","No music"], correct:0, note:"A little BTS energy! 💜"},
  {q:"What is Pari's most iconic dialogue for almost everything?", a:["Always Yes","Nahi nahi nahi!","Ha jarur"], correct:1, note:"Haha, caught you! Par phir bhi sabse cute ho! 😂"},
  {q:"How hard is it to make Pari say 'Haan' to something?", a:["Olympic-level mission 🏅😂","Hw hard😤🙄","NASA scientist chahiye"], correct:0, note:"Gold medal for making everyone work hard for a 'Haan'! 😂💜"},
  {q:"What should 2027 bring Pari?", a:["More stress","Less laughter","Happiness and adventures"], correct:2, note:"Only good things for you! 🌸"},
  {q:"One thing Pari should never stop doing?", a:["Being herself","Doubting every dream","Hiding her smile"], correct:0, note:"Always be your lovely self. ♡"}
];
function showQuestion() {
  const q = questions[quizIndex]; $("quizQuestion").textContent = `Question ${quizIndex+1} of ${questions.length}: ${q.q}`;
  const options = $("quizOptions"); options.innerHTML = "";
  q.a.forEach((answer, i) => {
    const b = document.createElement("button"); b.className = "secondary-btn"; b.textContent = answer;
    b.addEventListener("click", () => {
      [...options.children].forEach(x => x.disabled = true);
      $("quizFeedback").textContent = q.note;
      if (i === q.correct) b.style.background = "#e6f3e4";
      else b.style.background = "#f8e9f0";
      setTimeout(() => {
        quizIndex++;
        if (quizIndex < questions.length) showQuestion();
        else {
          $("quizQuestion").textContent = "You completed the quiz, Pari! 🎉";
          options.innerHTML = '<span class="game-feedback">You are officially the star of this little quiz. ♡</span>';
          $("quizFeedback").textContent = "";
          completeGame("quiz", "Quiz completed! You're a star, Pari! ✨");
        }
      }, 850);
    });
    options.append(b);
  });
}
$("quizStart").addEventListener("click", showQuestion);

// Memory match: using uploaded photos
const memorySymbols = [
  "assets/pari-1.jpg", "assets/pari-2.jpg", "assets/pari-5.jpg",
  "assets/pari-1.jpg", "assets/pari-2.jpg", "assets/pari-5.jpg"
];

function shuffle(arr) {
  return arr.map(v => ({ v, sort: Math.random() })).sort((a, b) => a.sort - b.sort).map(x => x.v);
}

function buildMemory() {
  const grid = $("memoryGrid");
  grid.innerHTML = "";
  shuffle(memorySymbols).forEach((imgPath, i) => {
    const card = document.createElement("button");
    card.className = "memory-card";
    card.textContent = "♡";
    card.dataset.symbol = imgPath;
    card.dataset.index = i;
    card.addEventListener("click", () => {
      if (memoryLock || card.classList.contains("matched") || card === memoryFirst) return;
      
      card.innerHTML = `<img src="${imgPath}" style="width:100%; height:100%; object-fit:cover; border-radius:8px;">`;
      
      if (!memoryFirst) {
        memoryFirst = card;
        return;
      }
      if (memoryFirst.dataset.symbol === card.dataset.symbol) {
        memoryFirst.classList.add("matched");
        card.classList.add("matched");
        memoryFirst = null;
        memoryMatches++;
        $("memoryFeedback").textContent = `Lovely match! Matches: ${memoryMatches} / 3`;
        if (memoryMatches === 3) completeGame("memory", "All pairs matched! Brilliant, Pari! 🧩");
      } else {
        memoryLock = true;
        const first = memoryFirst;
        memoryFirst = null;
        setTimeout(() => {
          first.textContent = "♡";
          card.textContent = "♡";
          memoryLock = false;
        }, 750);
      }
    });
    grid.append(card);
  });
}
buildMemory();
// Final gift
$("openGiftBtn").addEventListener("click", () => {
  if (Object.values(completed).every(Boolean)) {
    $("giftBox").classList.add("open");
    $("letter").classList.remove("hidden");
    $("giftStatus").textContent = "A little happiness, wrapped just for you. ❤️";
    $("openGiftBtn").classList.add("hidden");
    $("letter").scrollIntoView({behavior:"smooth", block:"center"});
    for(let i=0;i<28;i++) {
      const s=document.createElement("span"); s.textContent=["♡","✦","✨","♥"][i%4]; s.className="sparkle";
      s.style.left=Math.random()*100+"%"; s.style.animationDuration=(5+Math.random()*5)+"s"; s.style.fontSize=(12+Math.random()*18)+"px";
      $("sparkles").append(s); setTimeout(()=>s.remove(),10000);
    }
  }
});
// Floating decorative stars
for(let i=0;i<22;i++) {
  const s=document.createElement("span"); s.className="sparkle"; s.textContent=["✦","✧","♡"][i%3];
  s.style.left=Math.random()*100+"%"; s.style.animationDelay=(Math.random()*10)+"s";
  s.style.animationDuration=(8+Math.random()*10)+"s"; s.style.fontSize=(10+Math.random()*14)+"px";
  $("sparkles").append(s);
}
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (bgMusic && musicBtn) {
  musicBtn.textContent = "💜 Borahae: Off";
  const tryPlayMusic = () => {
    bgMusic.play().then(() => {
      musicBtn.textContent = "💜 Borahae: Playing...";
    }).catch(() => {
      // Browser ne autoplay roka ho to pehle click/tap par chal jayega
    });
  };

  // Page khulte hi music chalane ki koshish karein
  tryPlayMusic();

  // Agar browser ne roka ho, to screen par kahin bhi pehle click/tap par start ho jayega
  document.addEventListener("click", () => {
    if (bgMusic.paused) tryPlayMusic();
  }, { once: true });

  // Button se manual ON/OFF
  musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (bgMusic.paused) {
      bgMusic.play();
      musicBtn.textContent = "💜 Borahae: Playing...";
    } else {
      bgMusic.pause();
      musicBtn.textContent = "💜 Borahae: Off";
    }
  });
}
// Click par floating hearts effect
const heartStyle = document.createElement("style");
heartStyle.textContent = `
  .click-heart {
    position: fixed;
    pointer-events: none;
    user-select: none;
    font-size: 20px;
    z-index: 9999;
    transform: translate(-50%, -50%);
    animation: floatHeartUp 1s ease-out forwards;
  }
  @keyframes floatHeartUp {
    0% {
      opacity: 1;
      transform: translate(-50%, -50%) scale(0.8);
    }
    100% {
      opacity: 0;
      transform: translate(-50%, -120px) scale(1.4);
    }
  }
`;
document.head.appendChild(heartStyle);

document.addEventListener("click", (e) => {
  const hearts = ["💜", "💗", "♡", "✨", "🌷"];
  const heart = document.createElement("span");
  heart.className = "click-heart";
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.left = `${e.clientX}px`;
  heart.style.top = `${e.clientY}px`;
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1000);
});
// Floating Virtual Hug Button + Hearts Rain
const hugStyle = document.createElement("style");
hugStyle.textContent = `
  .hug-btn {
    position: fixed;
    bottom: 22px;
    right: 22px;
    z-index: 9998;
    background: linear-gradient(135deg, #a855f7, #ec4899);
    color: #fff;
    border: none;
    padding: 12px 18px;
    border-radius: 50px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 6px 18px rgba(168, 85, 247, 0.45);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    font-family: inherit;
  }
  .hug-btn:hover {
    transform: translateY(-3px) scale(1.04);
    box-shadow: 0 10px 24px rgba(236, 72, 153, 0.55);
  }
  .hug-btn:active {
    transform: scale(0.96);
  }
  .hug-rain-heart {
    position: fixed;
    top: -30px;
    z-index: 9999;
    pointer-events: none;
    user-select: none;
    animation: hugFall linear forwards;
  }
  @keyframes hugFall {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(105vh) rotate(360deg);
      opacity: 0;
    }
  }
  .hug-popup {
    position: fixed;
    bottom: 78px;
    right: 22px;
    z-index: 9999;
    max-width: 260px;
    background: rgba(255, 255, 255, 0.96);
    color: #4c1d95;
    padding: 14px 16px;
    border-radius: 16px;
    font-size: 14px;
    line-height: 1.4;
    box-shadow: 0 10px 30px rgba(76, 29, 149, 0.22);
    border: 1.5px solid #e9d5ff;
    opacity: 0;
    transform: translateY(12px) scale(0.95);
    transition: all 0.3s ease;
    pointer-events: none;
  }
  .hug-popup.show {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;
document.head.appendChild(hugStyle);

const hugBtn = document.createElement("button");
hugBtn.className = "hug-btn";
hugBtn.type = "button";
hugBtn.textContent = "Need a hug? 🫂";
document.body.appendChild(hugBtn);

const hugPopup = document.createElement("div");
hugPopup.className = "hug-popup";
document.body.appendChild(hugPopup);

const hugMessages = [
  "Sending you the tightest virtual hug right now! 💜🫂",
  "No matter how far we are, you're never alone. Big hug for my special one! ♡",
  "Thoda sa stress kam hua? Ye lo ek aur warm hug! ✨💗",
  "Whenever your day feels heavy, just tap this and remember I'm cheering for you. 🌷"
];

let hugTimeout;
hugBtn.addEventListener("click", (e) => {
  e.stopPropagation();

  // Random cute message show karein
  hugPopup.textContent = hugMessages[Math.floor(Math.random() * hugMessages.length)];
  hugPopup.classList.add("show");
  clearTimeout(hugTimeout);
  hugTimeout = setTimeout(() => {
    hugPopup.classList.remove("show");
  }, 4000);

  // Hearts ki baarish
  const rainEmojis = ["💜", "💗", "♡", "🫂", "✨", "🌷"];
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const drop = document.createElement("span");
      drop.className = "hug-rain-heart";
      drop.textContent = rainEmojis[Math.floor(Math.random() * rainEmojis.length)];
      drop.style.left = `${Math.random() * 100}vw`;
      drop.style.fontSize = `${16 + Math.random() * 18}px`;
      const duration = 2.2 + Math.random() * 2;
      drop.style.animationDuration = `${duration}s`;
      document.body.appendChild(drop);

      setTimeout(() => drop.remove(), duration * 1000);
    }, i * 45);
  }
});
// Floating "Open When..." Mini Letters
const owStyle = document.createElement("style");
owStyle.textContent = `
  .ow-float-btn {
    position: fixed;
    bottom: 22px;
    left: 22px;
    z-index: 9998;
    background: linear-gradient(135deg, #ec4899, #8b5cf6);
    color: #fff;
    border: none;
    padding: 12px 18px;
    border-radius: 50px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 6px 18px rgba(139, 92, 246, 0.4);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    font-family: inherit;
  }
  .ow-float-btn:hover {
    transform: translateY(-3px) scale(1.04);
    box-shadow: 0 10px 24px rgba(236, 72, 153, 0.5);
  }
  .ow-overlay {
    position: fixed;
    inset: 0;
    background: rgba(30, 15, 45, 0.55);
    backdrop-filter: blur(4px);
    z-index: 10000;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }
  .ow-overlay.open {
    display: flex;
  }
  .ow-modal {
    background: #fff9fc;
    border: 2px solid #f3d5e8;
    border-radius: 22px;
    max-width: 420px;
    width: 100%;
    padding: 22px;
    box-shadow: 0 16px 40px rgba(76, 29, 149, 0.25);
    text-align: center;
    position: relative;
    color: #4c1d95;
  }
  .ow-close {
    position: absolute;
    top: 12px;
    right: 14px;
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
    color: #936b99;
  }
  .ow-modal h3 {
    margin: 0 0 14px;
    font-size: 20px;
  }
  .ow-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 14px;
  }
  .ow-card {
    background: #fff;
    border: 1.5px solid #e9d5ff;
    border-radius: 14px;
    padding: 12px 10px;
    font-size: 13px;
    font-weight: 600;
    color: #6b21a8;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .ow-card:hover, .ow-card.active {
    background: #f5e8ff;
    border-color: #a855f7;
    transform: translateY(-2px);
  }
  .ow-letter-box {
    background: #fff;
    border: 1.5px dashed #d8b4fe;
    border-radius: 14px;
    padding: 14px;
    min-height: 85px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    line-height: 1.55;
    color: #4a235a;
  }
`;
document.head.appendChild(owStyle);

const owBtn = document.createElement("button");
owBtn.className = "ow-float-btn";
owBtn.type = "button";
owBtn.textContent = "Open When... 💌";
document.body.appendChild(owBtn);

const owData = [
  {
    title: "When you're sad 🥺",
    text: "Bura din hamesha ke liye nhi rehta. Take a deep breath, listen to your favourite BTS song, or yaad rakhna paglu tumhare liye koi hamesha pray or cheer kar rha h. 💜"
  },
  {
    title: "When you miss me ♡",
    text: "Distance sirf map par hi h, dil m nhi. Aankhe band kro, ek lambi saans lo, or ye socho ki m bhi kahi na kahi tumhari smile ke bare m hi soch rha hu. ✨"
  },
  {
    title: "When you need a smile 😊",
    text: "Reminder: Tumhari smile is duniya ki sabse khoobsurat cheej h. Abhi ek chhoti si smile kro, bilkul waise hi! You look prettier when you're happy. 🌷"
  },
 {
  title: "When you're stressed 🫂",
  text: "Stress ko mute par daalo, headphones lagao, aur ek warm comfort show ya apna favourite BTS song play karo. You deserve peace, always. 💜🎶"
}
];

const owOverlay = document.createElement("div");
owOverlay.className = "ow-overlay";
owOverlay.innerHTML = `
  <div class="ow-modal">
    <button class="ow-close" type="button" aria-label="Close">✕</button>
    <h3>Open When... 💌</h3>
    <div class="ow-grid"></div>
    <div class="ow-letter-box">Upar kisi bhi letter par tap karo... ♡</div>
  </div>
`;
document.body.appendChild(owOverlay);

const owGrid = owOverlay.querySelector(".ow-grid");
const owLetterBox = owOverlay.querySelector(".ow-letter-box");

owData.forEach((item) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "ow-card";
  card.textContent = item.title;
  card.addEventListener("click", (e) => {
    e.stopPropagation();
    owGrid.querySelectorAll(".ow-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    owLetterBox.textContent = item.text;
  });
  owGrid.appendChild(card);
});

owBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  owOverlay.classList.add("open");
});

owOverlay.querySelector(".ow-close").addEventListener("click", (e) => {
  e.stopPropagation();
  owOverlay.classList.remove("open");
});

owOverlay.addEventListener("click", (e) => {
  if (e.target === owOverlay) owOverlay.classList.remove("open");
});
// 12 Wishes for 12 Months Interactive 3D Flip Cards (August 9 Highlighted)
(function () {
  const wishStyle = document.createElement("style");
  wishStyle.textContent = `
    .wishes-section {
      max-width: 960px;
      margin: 48px auto;
      padding: 0 18px;
      text-align: center;
      font-family: inherit;
    }
    .wishes-section h2 {
      font-size: 26px;
      color: #5b21b6;
      margin-bottom: 6px;
    }
    .wishes-sub {
      font-size: 14px;
      color: #7c3aed;
      margin-bottom: 26px;
    }
    .wishes-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 18px;
    }
    .wish-card {
      background: transparent;
      height: 165px;
      perspective: 1000px;
      cursor: pointer;
      user-select: none;
      position: relative;
    }
    .wish-card-inner {
      position: relative;
      width: 100%;
      height: 100%;
      text-align: center;
      transition: transform 0.65s cubic-bezier(0.4, 0.2, 0.2, 1);
      transform-style: preserve-3d;
    }
    .wish-card.revealed .wish-card-inner {
      transform: rotateY(180deg);
    }
    .wish-front, .wish-back {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      border-radius: 18px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 20px rgba(139, 92, 246, 0.12);
    }
    .wish-front {
      background: linear-gradient(145deg, #fff9fc, #f5ebff);
      border: 1.5px solid #e9d5ff;
    }
    .wish-card:hover .wish-front {
      border-color: #c084fc;
      box-shadow: 0 10px 24px rgba(139, 92, 246, 0.22);
    }
    .wish-back {
      background: #ffffff;
      border: 2px solid #a855f7;
      transform: rotateY(180deg);
      color: #4a235a;
      font-size: 13px;
      line-height: 1.48;
      overflow-y: auto;
    }
    .wish-card.august-special .wish-front {
      background: linear-gradient(135deg, #fdf2f8, #f3e8ff);
      border: 2px solid #ec4899;
      box-shadow: 0 0 18px rgba(236, 72, 153, 0.35);
      animation: augGlow 2.4s ease-in-out infinite alternate;
    }
    .wish-card.august-special .wish-back {
      background: linear-gradient(135deg, #fff1f7, #f5e8ff);
      border: 2px solid #ec4899;
    }
    @keyframes augGlow {
      from { box-shadow: 0 0 12px rgba(236, 72, 153, 0.25); }
      to { box-shadow: 0 0 24px rgba(168, 85, 247, 0.5); }
    }
    .aug-badge {
      position: absolute;
      top: -10px;
      right: 12px;
      background: linear-gradient(135deg, #ec4899, #8b5cf6);
      color: #fff;
      font-size: 11px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 50px;
      box-shadow: 0 4px 10px rgba(236, 72, 153, 0.35);
      z-index: 2;
    }
    .wish-month {
      font-size: 18px;
      font-weight: 700;
      color: #6b21a8;
    }
    .wish-hint {
      font-size: 12px;
      color: #a855f7;
      margin-top: 8px;
    }
    .wish-back-title {
      font-size: 12px;
      font-weight: 700;
      color: #a855f7;
      margin-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  `;
  document.head.appendChild(wishStyle);

  const monthsData = [
    { month: "January", wish: "New year, fresh start—dua h ki is saal ki shuruaat sukoon, achhi sehat or dher saari smiles ke sath ho. ✨" },
    { month: "February", wish: "Har chhote-bade din m tumhe wo saara pyaar or care mile jo tum sach m deserve karti ho. 💗" },
    { month: "March", wish: "Spring ke saath tumhari life m bhi naye rang, nayi khushiya or achhi vibes aaye. 🌸" },
    { month: "April", wish: "Kam stress, zyada rest—or har sham ko apne favourite dramas ke saath ek cosy, peaceful mood. 🎬" },
    { month: "May", wish: "Chahe dhoop kitni bhi tez ho, tumhara dil hamesha thanda, shaant or khush rahe. ☀️" },
    { month: "June", wish: "Barish ki pehli boond jaisi thandak or wo saari chhoti khushiya jo bina bole mood achha kar de. 🌧️" },
    { month: "July", wish: "Barish ki thandi hawa, sukoon bhari sham, or har din tumhare chehre par wahi pyari si smile. 🌧️♡" },
    { month: "August", special: true, badge: "9 Aug ♡", wish: "Mere sabse special one ka birthday month! Is 9 August par sirf itni si dua hai ki tumhari smile kabhi kam na ho, or aane wala har saal pichle se bhi zyada khoobsurat ho.! 💜🎂" },
    { month: "September", wish: "Soft evenings, favourite BTS songs on repeat, or ek aisa mahina jisme sab kuch effortlessly sahi lage. 🎶💜" },
    { month: "October", wish: "Festivals ki roshni se bhi zyada chamke tumhara chehra—or har wish ko poora hone ka mauka mile. 🪔✨" },
    { month: "November", wish: "Thandi hawa, warm vibes, or har us insaan ke liye shukriya jo tumhe dil se smile karwata h. 🧣" },
    { month: "December", wish: "Saal khatam hone tak itni khoobsurat yaade h ki peeche mud kar dekhte hi chehre par apne-aap smile aa jaye. ♡" }
  ];

  const section = document.createElement("section");
  section.className = "wishes-section";
  section.innerHTML = `
    <h2>12 Wishes for 12 Months 🌷</h2>
    <p class="wishes-sub">Pglu Har mhine ke card par tap kro or apni wish flip karke dekho... ♡</p>
    <div class="wishes-grid"></div>
  `;

  const grid = section.querySelector(".wishes-grid");
  monthsData.forEach((item) => {
    const card = document.createElement("div");
    card.className = "wish-card" + (item.special ? " august-special" : "");
    card.innerHTML = `
      <div class="wish-card-inner">
        <div class="wish-front">
          ${item.badge ? `<span class="aug-badge">${item.badge}</span>` : ""}
          <div class="wish-month">${item.month}${item.special ? " 💜" : ""}</div>
          <div class="wish-hint">Tap to flip 💌</div>
        </div>
        <div class="wish-back">
          <div class="wish-back-title">${item.month}${item.special ? " • 9 Aug ♡" : ""}</div>
          <div>${item.wish}</div>
        </div>
      </div>
    `;
    card.addEventListener("click", (e) => {
      e.stopPropagation();
      const isAlreadyOpen = card.classList.contains("revealed");
      // Baaki saare cards close (flip back) kar dein
      grid.querySelectorAll(".wish-card.revealed").forEach((c) => {
        c.classList.remove("revealed");
      });
      // Agar pehle se open nahi tha, to sirf is card ko open karein
      if (!isAlreadyOpen) {
        card.classList.add("revealed");
      }
    });
    grid.appendChild(card);
  });

  const footer = document.querySelector("footer");
  if (footer) {
    footer.parentNode.insertBefore(section, footer);
  } else {
    document.body.appendChild(section);
  }
})();
// Borahae Quote Box + Secret Clickable Purple Heart Badge
(function () {
  const bStyle = document.createElement("style");
  bStyle.textContent = `
    .borahae-box {
      max-width: 680px;
      margin: 28px auto 16px;
      padding: 18px 22px;
      text-align: center;
      background: linear-gradient(135deg, #f8f2ff, #fff5fa);
      border: 1.5px solid #e9d5ff;
      border-radius: 18px;
      box-shadow: 0 6px 20px rgba(139, 92, 246, 0.1);
      color: #5b21b6;
      font-family: inherit;
    }
    .borahae-quote {
      font-size: 14.5px;
      line-height: 1.6;
      margin: 0 0 12px;
      font-style: italic;
    }
    .borahae-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: linear-gradient(135deg, #8b5cf6, #ec4899);
      color: #fff;
      border: none;
      padding: 8px 16px;
      border-radius: 50px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      font-family: inherit;
    }
    .borahae-badge:hover {
      transform: translateY(-2px) scale(1.04);
      box-shadow: 0 6px 18px rgba(236, 72, 153, 0.45);
    }
    .borahae-secret {
      display: none;
      margin-top: 12px;
      padding: 10px 14px;
      background: #ffffff;
      border: 1px dashed #c084fc;
      border-radius: 12px;
      font-size: 13.5px;
      color: #4c1d95;
      line-height: 1.5;
    }
    .borahae-secret.show {
      display: block;
    }
  `;
  document.head.appendChild(bStyle);

  const box = document.createElement("div");
  box.className = "borahae-box";
  box.innerHTML = `
    <p class="borahae-quote">"I purple you — hamesha aise hi trust, care or khushiyan bani rahe. 💜"</p>
    <button type="button" class="borahae-badge" id="borahaeBtn">💜 Tap for Borahae</button>
    <div class="borahae-secret" id="borahaeSecret">
      Borahae (I Purple You) — rainbow ke aakhiri rang ki tarah, ye bond bhi hamesha ke liye h. 💜✨
    </div>
  `;

  const footer = document.querySelector("footer");
  if (footer) {
    footer.parentNode.insertBefore(box, footer);
  } else {
    document.body.appendChild(box);
  }

  const btn = box.querySelector("#borahaeBtn");
  const secret = box.querySelector("#borahaeSecret");
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    secret.classList.toggle("show");
  });
})();
// Funny "Nahi" Poori Screen Par Bhaagne Wala Question (Mobile + Desktop)
(function () {
  const fStyle = document.createElement("style");
  fStyle.textContent = `
    .funny-q-box {
      max-width: 680px;
      margin: 32px auto;
      padding: 26px 20px;
      text-align: center;
      background: linear-gradient(135deg, #fff5fa, #f3e8ff);
      border: 2px dashed #d8b4fe;
      border-radius: 22px;
      box-shadow: 0 10px 26px rgba(139, 92, 246, 0.14);
      position: relative;
      font-family: inherit;
    }
    .funny-q-title {
      font-size: 20px;
      font-weight: 700;
      color: #5b21b6;
      margin: 0 0 8px;
    }
    .funny-q-sub {
      font-size: 13.5px;
      color: #7c3aed;
      margin: 0 0 22px;
    }
    .funny-btns {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      min-height: 52px;
    }
    .funny-yes-btn {
      background: linear-gradient(135deg, #8b5cf6, #ec4899);
      color: #fff;
      border: none;
      padding: 12px 26px;
      border-radius: 50px;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 6px 16px rgba(236, 72, 153, 0.35);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      font-family: inherit;
    }
    .funny-yes-btn:hover {
      transform: scale(1.08);
      box-shadow: 0 8px 22px rgba(168, 85, 247, 0.5);
    }
    .funny-no-btn {
      background: #ffffff;
      color: #6b21a8;
      border: 1.5px solid #c084fc;
      padding: 10px 22px;
      border-radius: 50px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: left 0.25s ease, top 0.25s ease;
      font-family: inherit;
      z-index: 99999;
      touch-action: none;
    }
    .funny-result {
      display: none;
      margin-top: 18px;
      padding: 12px 16px;
      background: #ffffff;
      border: 1.5px solid #a855f7;
      border-radius: 14px;
      font-size: 14.5px;
      font-weight: 600;
      color: #4c1d95;
      line-height: 1.5;
    }
    .funny-result.show {
      display: block;
    }
  `;
  document.head.appendChild(fStyle);

  const box = document.createElement("section");
  box.className = "funny-q-box";
  box.innerHTML = `
    <h3 class="funny-q-title">Ek last honest sawal... sach-sach btana Pglu! 🤭</h3>
    <p class="funny-q-sub">Kya tum maanti ho ki tum meri sabse special one ho or har baat par "nahi nahi" krna band krogi? 💜</p>
    <div class="funny-btns">
      <button type="button" class="funny-yes-btn" id="funnyYesBtn">Haan, bilkul! ♡</button>
      <button type="button" class="funny-no-btn" id="funnyNoBtn">Nahi nahi 😒</button>
    </div>
    <div class="funny-result" id="funnyResult"></div>
  `;

  const target = document.querySelector(".wishes-section") || document.querySelector("footer");
  if (target) {
    target.parentNode.insertBefore(box, target);
  } else {
    document.body.appendChild(box);
  }

  const yesBtn = box.querySelector("#funnyYesBtn");
  const noBtn = box.querySelector("#funnyNoBtn");
  const result = box.querySelector("#funnyResult");

  const noTeases = [
    "Nice try! 😂",
    "Pakad ke dikhao! 😜",
    "Nahi nahi, nahi chalta yaha! 🤭",
    "Seedha Ha dabao! 💜"
  ];
  let teaseIndex = 0;

  function moveNoButton() {
    // Button ko body mein le aao taaki poori screen par ghoom sake
    if (noBtn.parentElement !== document.body) {
      document.body.appendChild(noBtn);
    }
    noBtn.style.position = "fixed";
    const pad = 20;
    const maxX = Math.max(pad, window.innerWidth - noBtn.offsetWidth - pad);
    const maxY = Math.max(pad, window.innerHeight - noBtn.offsetHeight - pad);
    const randX = Math.floor(pad + Math.random() * (maxX - pad));
    const randY = Math.floor(pad + Math.random() * (maxY - pad));
    noBtn.style.left = `${randX}px`;
    noBtn.style.top = `${randY}px`;
    noBtn.textContent = noTeases[teaseIndex % noTeases.length];
    teaseIndex++;
  }

  // Laptop hover + Mobile touch dono par poori screen par bhaag jayega
  noBtn.addEventListener("mouseenter", moveNoButton);
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
  }, { passive: false });
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveNoButton();
  });

  // Yes button dabane par funny + cute message
  yesBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    noBtn.style.display = "none";
    result.textContent = "Finallyyy!! Akhirkar haar maan hi li na? Screenshot le liya h maine, ab 'nahi nahi' nahi chalega! 😂💜 You're officially stuck with my care, Pglu! ♡";
    result.classList.add("show");
  });
})();
