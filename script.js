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

// Hidden hearts game
const heartMessages = ["A smile looks lovely on you. ♡","May your year sparkle. ✨","You deserve gentle, happy days.","Keep chasing your little dreams. 🌷","And here's one extra virtual hug! 🤗"];
document.querySelectorAll(".hidden-heart").forEach((btn, i) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("found")) return;
    btn.classList.add("found"); btn.textContent = "♥"; heartCount++;
    $("heartFeedback").textContent = `${heartMessages[i]}  Found: ${heartCount} / 5`;
    if (heartCount === 5) completeGame("hearts", "You found all five hearts! 💗");
  });
});

// Quiz – edit these questions/answers to match Pari's actual favourites.
const questions = [
  {q:"Which music world brings so much excitement?", a:["BTS","Classical only","No music"], correct:0, note:"A little BTS energy! 💜"},
  {q:"Which country is on Pari's dream travel list?", a:["Iceland","Thailand","Brazil"], correct:1, note:"Thailand, here we come someday! 🇹🇭"},
  {q:"What makes a perfect day even better?", a:["A favourite drama","A boring lecture","A broken phone"], correct:0, note:"A cosy drama day sounds lovely! 🎬"},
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
  const tryPlayMusic = () => {
    bgMusic.play().then(() => {
      musicBtn.textContent = "♫ Music: on";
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
      musicBtn.textContent = "♫ Music: on";
    } else {
      bgMusic.pause();
      musicBtn.textContent = "♫ Music: off";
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
    text: "Bura din hamesha ke liye nahi rehta. Take a deep breath, listen to your favourite BTS song, aur yaad rakhna tumhare liye koi hamesha pray aur cheer kar raha hai. 💜"
  },
  {
    title: "When you miss me ♡",
    text: "Distance sirf map par hota hai, dil mein nahi. Aankhein band karo, ek lambi saans lo, aur ye socho ki main bhi kahin na kahin tumhari smile ke baare mein hi soch raha hoon. ✨"
  },
  {
    title: "When you need a smile 😊",
    text: "Reminder: Tumhari smile is duniya ki sabse khoobsurat cheez hai. Abhi ek chhoti si smile do—haan, bilkul waise hi! You look prettier when you're happy. 🌷"
  },
  {
    title: "When you're stressed 🫂",
    text: "Har cheez ek hi din mein solve karna zaroori nahi hai. Thoda rest lo, paani piyo, ek cosy drama dekho—tum jitna sochti ho usse kahin zyada strong ho! 💗"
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
