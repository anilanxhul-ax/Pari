const $ = (id) => document.getElementById(id);
const compliments = [
  "Your smile has a way of making a day feel better. ♡",
  "You make being your wonderfully unique self look effortless.",
  "The world needs more kindness like yours.",
  "You deserve the same happiness you bring to others.",
  "Never underestimate how special your little quirks are.",
  "Your dreams deserve big chances and beautiful beginnings."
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
  const grid = $("memoryGrid"); grid.innerHTML = "";
  shuffle(memorySymbols).forEach((symbol, i) => {
    const card = document.createElement("button"); card.className = "memory-card"; card.textContent = "♡"; card.dataset.symbol = symbol; card.dataset.index = i;
    card.addEventListener("click", () => {
      if (memoryLock || card.classList.contains("matched") || card === memoryFirst) return;
      card.textContent = symbol;
      if (!memoryFirst) { memoryFirst = card; return; }
      if (memoryFirst.dataset.symbol === card.dataset.symbol) {
        memoryFirst.classList.add("matched"); card.classList.add("matched"); memoryFirst = null; memoryMatches++;
        $("memoryFeedback").textContent = `Lovely match! Matches: ${memoryMatches} / 3`;
        if (memoryMatches === 3) completeGame("memory", "All pairs matched! Brilliant, Pari! 🧩");
      } else {
        memoryLock = true; const first = memoryFirst; memoryFirst = null;
        setTimeout(() => { first.textContent = "♡"; card.textContent = "♡"; memoryLock = false; }, 750);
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

// Optional music: add assets/music.mp3. Browsers require a click before sound can play.
let music = new Audio("assets/music.mp3"); music.loop = true; music.volume = 0.35;
let musicOn = false;
$("musicBtn").addEventListener("click", async () => {
  try {
    if (!musicOn) { await music.play(); musicOn = true; $("musicBtn").textContent = "♫ Music: on"; }
    else { music.pause(); musicOn = false; $("musicBtn").textContent = "♫ Music: off"; }
  } catch(e) { toast("Add your music file as assets/music.mp3 first. 🎵"); }
});

// Floating decorative stars
for(let i=0;i<22;i++) {
  const s=document.createElement("span"); s.className="sparkle"; s.textContent=["✦","✧","♡"][i%3];
  s.style.left=Math.random()*100+"%"; s.style.animationDelay=(Math.random()*10)+"s";
  s.style.animationDuration=(8+Math.random()*10)+"s"; s.style.fontSize=(10+Math.random()*14)+"px";
  $("sparkles").append(s);
}
