const LANGS = {
  en: { label: "English", code: "en-US" },
  es: { label: "Español", code: "es-ES" },
  fr: { label: "Français", code: "fr-FR" },
  ko: { label: "한국어", code: "ko-KR" }
};

const WORDS = {
  easy: [
    { word: "bee", hint: "Insect that makes honey", category: "Animals", pronunciation: "bee" },
    { word: "cat", hint: "Small pet that purrs", category: "Animals", pronunciation: "kat" },
    { word: "dog", hint: "Friendly pet that barks", category: "Animals", pronunciation: "dawg" },
    { word: "sun", hint: "Star that lights the day", category: "Nature", pronunciation: "sun" },
    { word: "moon", hint: "Earth’s night light", category: "Space", pronunciation: "moon" },
    { word: "star", hint: "Twinkles in the night sky", category: "Space", pronunciation: "star" },
    { word: "tree", hint: "Tall plant with leaves", category: "Nature", pronunciation: "tree" },
    { word: "fish", hint: "Swims in water", category: "Animals", pronunciation: "fish" },
    { word: "bird", hint: "Animal that can fly", category: "Animals", pronunciation: "burd" },
    { word: "book", hint: "Pages you read", category: "Objects", pronunciation: "book" },
    { word: "milk", hint: "White drink from cows", category: "Food", pronunciation: "milk" },
    { word: "egg", hint: "Oval food from hens", category: "Food", pronunciation: "eg" },
    { word: "ball", hint: "Round toy you can throw", category: "Objects", pronunciation: "bawl" },
    { word: "rain", hint: "Water that falls from clouds", category: "Weather", pronunciation: "rayn" },
    { word: "wind", hint: "Air that moves", category: "Weather", pronunciation: "wind" }
  ],
  medium: [
    { word: "planet", hint: "Orbits a star", category: "Space", pronunciation: "plan-it" },
    { word: "river", hint: "Flows through land", category: "Nature", pronunciation: "riv-er" },
    { word: "mount", hint: "Place something on top", category: "Verbs", pronunciation: "mount" },
    { word: "forest", hint: "Area full of trees", category: "Nature", pronunciation: "for-est" },
    { word: "animal", hint: "Living creature", category: "Biology", pronunciation: "an-i-mal" },
    { word: "school", hint: "Place for learning", category: "Places", pronunciation: "skool" },
    { word: "friend", hint: "Person you like", category: "People", pronunciation: "frend" },
    { word: "banana", hint: "Long yellow fruit", category: "Food", pronunciation: "ba-na-na" },
    { word: "orange", hint: "Round citrus fruit", category: "Food", pronunciation: "or-inj" },
    { word: "purple", hint: "Color mix of red and blue", category: "Colors", pronunciation: "pur-pul" },
    { word: "yellow", hint: "Bright sunny color", category: "Colors", pronunciation: "yel-oh" },
    { word: "butter", hint: "Spread for toast", category: "Food", pronunciation: "but-ter" },
    { word: "bridge", hint: "Lets you cross over", category: "Structures", pronunciation: "brij" },
    { word: "rocket", hint: "Flies to space", category: "Space", pronunciation: "rok-it" },
    { word: "pencil", hint: "Writes with graphite", category: "Objects", pronunciation: "pen-sil" },
    { word: "flower", hint: "Colorful plant part", category: "Nature", pronunciation: "flow-er" },
    { word: "winter", hint: "Cold season", category: "Seasons", pronunciation: "win-ter" },
    { word: "spring", hint: "Season after winter", category: "Seasons", pronunciation: "spring" },
    { word: "castle", hint: "Fortress with towers", category: "Places", pronunciation: "cas-ul" },
    { word: "mirror", hint: "Shows your reflection", category: "Objects", pronunciation: "mir-or" }
  ],
  hard: [
    { word: "elephant", hint: "Largest land animal", category: "Animals", pronunciation: "el-uh-funt" },
    { word: "dolphin", hint: "Smart ocean mammal", category: "Animals", pronunciation: "dol-fin" },
    { word: "mountain", hint: "Very tall landform", category: "Nature", pronunciation: "moun-tin" },
    { word: "computer", hint: "Device that computes", category: "Technology", pronunciation: "com-pyu-ter" },
    { word: "hospital", hint: "Place for treatment", category: "Places", pronunciation: "hos-pi-tal" },
    { word: "umbrella", hint: "Stops you getting wet", category: "Objects", pronunciation: "um-brel-a" },
    { word: "calendar", hint: "Shows dates", category: "Objects", pronunciation: "cal-en-dar" },
    { word: "triangle", hint: "Three-sided shape", category: "Shapes", pronunciation: "tri-ang-ul" },
    { word: "language", hint: "System of words", category: "Culture", pronunciation: "lang-gwij" },
    { word: "science", hint: "Study of how things work", category: "Education", pronunciation: "sy-ens" },
    { word: "football", hint: "Sport with a ball and goals", category: "Sports", pronunciation: "foot-bawl" },
    { word: "chocolate", hint: "Sweet brown treat", category: "Food", pronunciation: "chok-lit" },
    { word: "avocado", hint: "Green fruit with a pit", category: "Food", pronunciation: "av-oh-ka-do" },
    { word: "dictionary", hint: "Book of word meanings", category: "Objects", pronunciation: "dik-shuh-nair-ee" },
    { word: "bicycle", hint: "Two-wheeled ride", category: "Transport", pronunciation: "bi-sy-kl" },
    { word: "notebook", hint: "Pages for notes", category: "Objects", pronunciation: "note-book" },
    { word: "sandwich", hint: "Food with fillings", category: "Food", pronunciation: "sand-wich" },
    { word: "alligator", hint: "Reptile with big jaws", category: "Animals", pronunciation: "al-i-gay-tor" },
    { word: "festival", hint: "Big celebration", category: "Events", pronunciation: "fes-ti-val" },
    { word: "strawberry", hint: "Red fruit with seeds outside", category: "Food", pronunciation: "straw-berry" },
    { word: "pineapple", hint: "Tropical fruit with spiky skin", category: "Food", pronunciation: "pine-ap-ul" },
    { word: "backpack", hint: "Bag you wear", category: "Objects", pronunciation: "bak-pak" },
    { word: "treasure", hint: "Valuable hidden things", category: "Objects", pronunciation: "treh-zher" },
    { word: "aquarium", hint: "Glass tank for fish", category: "Places", pronunciation: "a-kwer-ee-um" },
    { word: "marathon", hint: "Very long race", category: "Sports", pronunciation: "mar-uh-thon" }
  ]
};

const WORDS_BY_LANG = {
  en: WORDS,
  es: {
    easy: [
      { word: "sol", hint: "Estrella que ilumina el día", category: "Naturaleza", pronunciation: "sol", hints: { definition: "Nuestra estrella", usage: "El __ brilla fuerte." } },
      { word: "gato", hint: "Mascota que maúlla", category: "Animales", pronunciation: "ga-to", hints: { definition: "Un animal doméstico", usage: "Mi __ duerme mucho." } },
      { word: "pan", hint: "Comida horneada", category: "Comida", pronunciation: "pan", hints: { definition: "Alimento básico", usage: "Quiero __ caliente." } },
      { word: "mar", hint: "Agua muy grande", category: "Naturaleza", pronunciation: "mar", hints: { definition: "Océano o mar", usage: "El __ es azul." } },
      { word: "luna", hint: "Luz de la noche", category: "Espacio", pronunciation: "lu-na", hints: { definition: "Satélite de la Tierra", usage: "La __ brilla." } }
    ],
    medium: [
      { word: "escuela", hint: "Lugar para aprender", category: "Lugares", pronunciation: "es-kue-la", hints: { definition: "Centro educativo", usage: "Voy a la __." } },
      { word: "puente", hint: "Permite cruzar", category: "Estructuras", pronunciation: "puen-te", hints: { definition: "Estructura sobre agua o valle", usage: "Cruzamos el __." } },
      { word: "amigo", hint: "Persona que te gusta", category: "Personas", pronunciation: "a-mi-go", hints: { definition: "Compañero cercano", usage: "Mi __ es amable." } },
      { word: "naranja", hint: "Fruta cítrica", category: "Comida", pronunciation: "na-ran-ja", hints: { definition: "Fruta dulce y ácida", usage: "Como una __." } }
    ],
    hard: [
      { word: "elefante", hint: "Animal terrestre muy grande", category: "Animales", pronunciation: "e-le-fan-te", hints: { definition: "Mamífero con trompa", usage: "El __ bebe agua." } },
      { word: "computadora", hint: "Dispositivo que calcula", category: "Tecnología", pronunciation: "com-pu-ta-do-ra", hints: { definition: "Máquina electrónica", usage: "Uso la __." } },
      { word: "hospital", hint: "Lugar para tratamiento", category: "Lugares", pronunciation: "hos-pi-tal", hints: { definition: "Centro de salud", usage: "Vamos al __." } }
    ]
  },
  fr: {
    easy: [
      { word: "chat", hint: "Petit animal qui miaule", category: "Animaux", pronunciation: "sha", hints: { definition: "Animal domestique", usage: "Le __ dort." } },
      { word: "lait", hint: "Boisson blanche", category: "Nourriture", pronunciation: "lé", hints: { definition: "Produit laitier", usage: "Je bois du __." } },
      { word: "pain", hint: "Nourriture cuite au four", category: "Nourriture", pronunciation: "pan", hints: { definition: "Aliment de base", usage: "Du __ frais." } }
    ],
    medium: [
      { word: "école", hint: "Lieu d’apprentissage", category: "Lieux", pronunciation: "é-kol", hints: { definition: "Établissement scolaire", usage: "Je vais à l’__." } },
      { word: "pont", hint: "Permet de traverser", category: "Structures", pronunciation: "pon", hints: { definition: "Ouvrage d’art", usage: "Le __ est long." } }
    ],
    hard: [
      { word: "ordinateur", hint: "Appareil qui calcule", category: "Technologie", pronunciation: "or-di-na-teur", hints: { definition: "Machine électronique", usage: "Mon __ est rapide." } }
    ]
  },
  ko: {
    easy: [
      { word: "고양이", hint: "야옹하는 반려동물", category: "동물", pronunciation: "go-yang-i", hints: { definition: "대표적인 반려동물", usage: "__가 잠을 자요." } },
      { word: "달", hint: "밤하늘의 빛", category: "우주", pronunciation: "dal", hints: { definition: "지구의 위성", usage: "__이 밝아요." } },
      { word: "빵", hint: "오븐에서 구운 음식", category: "음식", pronunciation: "ppang", hints: { definition: "기본적인 식품", usage: "따뜻한 __을 먹어요." } }
    ],
    medium: [
      { word: "학교", hint: "배우는 곳", category: "장소", pronunciation: "hak-gyo", hints: { definition: "교육 기관", usage: "나는 __에 가요." } },
      { word: "다리", hint: "건너게 해주는 구조물", category: "구조물", pronunciation: "da-ri", hints: { definition: "강이나 계곡을 잇는 구조물", usage: "__를 건너요." } }
    ],
    hard: [
      { word: "컴퓨터", hint: "계산하는 전자 장치", category: "기술", pronunciation: "keom-pyu-teo", hints: { definition: "정보 처리 장치", usage: "__를 사용해요." } }
    ]
  }
};

const UI = {
  letters: document.getElementById("letters"),
  wordDisplay: document.getElementById("word-display"),
  guessForm: document.getElementById("guess-form"),
  guessInput: document.getElementById("guess-input"),
  submitGuess: document.getElementById("submit-guess"),
  shuffle: document.getElementById("shuffle"),
  score: document.getElementById("score"),
  progress: document.getElementById("progress"),
  foundList: document.getElementById("found-list"),
  settingsForm: document.getElementById("settings-form"),
  newGame: document.getElementById("new-game"),
  hear: document.getElementById("hear"),
  lives: document.getElementById("lives"),
  streak: document.getElementById("streak"),
  streakStars: document.getElementById("streak-stars"),
  multiplier: document.getElementById("multiplier"),
  timer: document.getElementById("timer"),
  leaderboard: document.getElementById("leaderboard"),
  hintBtn: document.getElementById("hint"),
  hintsList: document.getElementById("hints-list")
};

const SCORE = { easy: 5, medium: 10, hard: 15 };

let state = {
  difficulty: "easy",
  language: "en",
  status: "idle",
  index: 0,
  words: [],
  score: 0,
  found: []
};

function pickDifficulty() {
  const selected = UI.settingsForm.querySelector('input[name="difficulty"]:checked');
  return selected ? selected.value : "easy";
}

function pickLanguage() {
  const sel = UI.settingsForm.querySelector('#language');
  return sel ? sel.value : "en";
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const MAX_LIVES = 3;
const SESSION_LENGTH = 15;
const TIMER_BY_DIFFICULTY = { easy: 20, medium: 25, hard: 30 };
const MULTIPLIER_CAP = 3;

function startGame() {
  stopTimer();
  const difficulty = pickDifficulty();
  const language = pickLanguage();
  state = {
    difficulty,
    language,
    status: "playing",
    index: 0,
    words: [],
    score: 0,
    found: [],
    lives: MAX_LIVES,
    streak: 0,
    multiplier: 1,
    attempts: 0,
    wrong: 0,
    recentWrong: 0,
    used: new Set(),
    timer: { id: null, duration: 0, remaining: 0 },
    hintLevel: 0,
    hints: []
  };
  UI.foundList.innerHTML = "";
  UI.score.textContent = "0";
  UI.progress.max = SESSION_LENGTH;
  UI.progress.value = 0;
  UI.guessInput.value = "";
  UI.guessInput.disabled = false;
  UI.submitGuess.disabled = false;
  updateLivesUI();
  updateStreakUI();
  updateMultiplierUI();
  pushNextWord();
}

function currentWord() {
  return state.words[state.index];
}

function renderLetters() {
  const target = String(currentWord().word).toUpperCase().split("");
  const tiles = shuffleArray(target.slice());
  UI.letters.innerHTML = tiles.map(l => `<div>${l}</div>`).join("");
}

function renderHint() {
  const cw = currentWord();
  UI.wordDisplay.textContent = `Category: ${cw.category} • Hint: ${cw.hint}`;
  UI.wordDisplay.setAttribute("aria-label", `Pronunciation: ${cw.pronunciation}`);
}

function renderCurrent() {
  renderLetters();
  renderHint();
  startTimer(TIMER_BY_DIFFICULTY[state.difficulty]);
  UI.hintsList.innerHTML = "";
  state.hintLevel = 0;
}

function handleShuffle() {
  renderLetters();
}

function syllables(w) {
  const base = (currentWord().pronunciation || w || "").toLowerCase().replace(/e\b/, "");
  const m = base.match(/[aeiouy]+/g);
  return Math.max(1, m ? m.length : 1);
}

function masked(word) {
  if (!word || word.length < 2) return word;
  return word[0] + "_".repeat(Math.max(1, word.length - 1));
}

function buildHintsFor(wordObj) {
  const w = wordObj.word;
  const cat = wordObj.category;
  const h = wordObj.hints || {};
  const base = [
    h.category ? `Category: ${h.category} • Context: ${wordObj.hint}` : `Category: ${cat} • Context: ${wordObj.hint}`,
    `${state.language === "zh" ? "首字/音节" : "First letter / syllables"}: ${String(w)[0].toUpperCase()} • ${syllables(w)}`,
    h.definition ? `${state.language === "zh" ? "定义" : "Definition"}: ${h.definition}` : `${state.language === "zh" ? "定义" : "Definition"}: ${cat}`,
    h.usage ? `${state.language === "zh" ? "例句" : "Usage"}: ${h.usage}` : `${state.language === "zh" ? "例句" : "Usage"}: We saw a ${masked(w)} today.`
  ];
  return base;
}

function ensureHints() {
  state.hints = buildHintsFor(currentWord());
}

function renderHints() {
  UI.hintsList.innerHTML = state.hints.slice(0, state.hintLevel).map((t, i) => `<li><span class="level">Hint ${i + 1}</span><span class="text">${t}</span></li>`).join("");
}

function hintPenalty() {
  const p = Math.max(1, Math.floor(SCORE[state.difficulty] / 3));
  state.score = Math.max(0, state.score - p);
  UI.score.textContent = String(state.score);
}

function revealHint() {
  if (state.status !== "playing") return;
  ensureHints();
  if (state.hintLevel < state.hints.length) {
    state.hintLevel += 1;
    renderHints();
    hintPenalty();
  }
}

function updateLivesUI() {
  const hearts = "❤".repeat(state.lives);
  UI.lives.textContent = hearts || "—";
}

function updateStreakUI() {
  UI.streak.textContent = String(state.streak);
  const stars = "⭐".repeat(Math.min(state.streak, 10));
  UI.streakStars.textContent = stars || "";
}

function updateMultiplierUI() {
  UI.multiplier.textContent = `x${state.multiplier}`;
}

function startTimer(duration) {
  stopTimer();
  state.timer.duration = duration;
  state.timer.remaining = duration;
  UI.timer.textContent = `${state.timer.remaining}s`;
  state.timer.id = setInterval(() => {
    state.timer.remaining -= 1;
    UI.timer.textContent = `${Math.max(state.timer.remaining, 0)}s`;
    if (state.timer.remaining <= 0) {
      timeUp();
    }
  }, 1000);
}

function stopTimer() {
  if (state.timer && state.timer.id) {
    clearInterval(state.timer.id);
    state.timer.id = null;
  }
}

function timeBonus() {
  return Math.max(0, Math.ceil(state.timer.remaining / 2));
}

function penaltyPoints() {
  return Math.ceil(SCORE[state.difficulty] / 2);
}

function adaptDifficulty() {
  const order = ["easy", "medium", "hard"];
  let idx = order.indexOf(state.difficulty);
  if (state.streak >= 3 && idx < order.length - 1) {
    idx += 1;
  } else if (state.recentWrong >= 2 && idx > 0) {
    idx -= 1;
  }
  return order[idx];
}

function pickWordFromDifficulty(diff) {
  const pool = WORDS_BY_LANG[state.language][diff];
  let attempts = 0;
  while (attempts < 50) {
    const candidate = pool[Math.floor(Math.random() * pool.length)];
    const key = `${state.language}:${diff}:${candidate.word}`;
    if (!state.used.has(key)) {
      state.used.add(key);
      return candidate;
    }
    attempts += 1;
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

function pushNextWord() {
  state.difficulty = adaptDifficulty();
  const next = pickWordFromDifficulty(state.difficulty);
  if (state.words.length <= state.index) {
    state.words.push(next);
  } else {
    state.words[state.index] = next;
  }
  renderCurrent();
}

function speechSupported() {
  return "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
}

function speak(text) {
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const code = LANGS[state.language]?.code || "en-US";
    u.lang = code;
    u.rate = 0.9;
    u.pitch = 1;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function speakWord() {
  if (!speechSupported()) {
    alert("Speech is not supported on this device or browser.");
    return;
  }
  const cw = currentWord && currentWord();
  if (!cw) {
    alert("Start a new game to hear the word.");
    return;
  }
  speak(cw.word);
}

function sanitizeGuess(v) {
  return v.trim().toLowerCase();
}

function validLettersOnly(v) {
  return /^[a-zA-Z]+$/.test(v);
}

function correctGuess(guess) {
  return sanitizeGuess(guess) === currentWord().word.toLowerCase();
}

function addFoundWord(w) {
  const li = document.createElement("li");
  li.textContent = w;
  li.classList.add("anim-pop");
  UI.foundList.appendChild(li);
}

function updateScore() {
  state.score += SCORE[state.difficulty];
  UI.score.textContent = String(state.score);
  UI.score.classList.remove("anim-pop");
  void UI.score.offsetWidth;
  UI.score.classList.add("anim-pop");
}

function updateProgress() {
  UI.progress.value = state.found.length;
}

function advance() {
  if (state.found.length >= SESSION_LENGTH) {
    finish();
    return;
  }
  state.index += 1;
  UI.guessInput.value = "";
  pushNextWord();
}

function finish() {
  stopTimer();
  state.status = "finished";
  UI.wordDisplay.textContent = "Finished";
  UI.guessInput.disabled = true;
  UI.submitGuess.disabled = true;
  saveHighScore();
  renderLeaderboard();
}

function gameOver() {
  stopTimer();
  state.status = "finished";
  UI.wordDisplay.textContent = "Game Over";
  UI.guessInput.disabled = true;
  UI.submitGuess.disabled = true;
  saveHighScore();
  renderLeaderboard();
}

function wrongAttempt() {
  state.attempts += 1;
  state.wrong += 1;
  state.recentWrong += 1;
  state.streak = 0;
  state.multiplier = 1;
  state.score = Math.max(0, state.score - penaltyPoints());
  UI.score.textContent = String(state.score);
  updateStreakUI();
  updateMultiplierUI();
  state.lives -= 1;
  updateLivesUI();
  if (state.lives <= 0) {
    gameOver();
    return;
  }
}

function timeUp() {
  stopTimer();
  wrongAttempt();
  if (state.status === "playing") {
    advance();
  }
}

function submitHandler(e) {
  e.preventDefault();
  if (state.status !== "playing") return;
  const raw = UI.guessInput.value;
  if (!raw || !validLettersOnly(raw)) {
    UI.guessInput.classList.remove("anim-shake");
    void UI.guessInput.offsetWidth;
    UI.guessInput.classList.add("anim-shake");
    return;
  }
  if (correctGuess(raw)) {
    stopTimer();
    state.attempts += 1;
    state.recentWrong = 0;
    state.streak += 1;
    state.multiplier = Math.min(MULTIPLIER_CAP, 1 + Math.floor(state.streak / 3));
    const base = SCORE[state.difficulty];
    const total = base * state.multiplier + timeBonus();
    state.score += total;
    UI.score.textContent = String(state.score);
    updateStreakUI();
    updateMultiplierUI();
    addFoundWord(currentWord().word);
    state.found.push(currentWord().word);
    updateProgress();
    advance();
  } else {
    UI.guessInput.classList.remove("anim-shake");
    void UI.guessInput.offsetWidth;
    UI.guessInput.classList.add("anim-shake");
    wrongAttempt();
  }
}

UI.newGame.addEventListener("click", startGame);
UI.guessForm.addEventListener("submit", submitHandler);
UI.shuffle.addEventListener("click", handleShuffle);
UI.hear.addEventListener("click", speakWord);
UI.hintBtn.addEventListener("click", revealHint);

function initSpeechUI() {
  if (!speechSupported()) {
    UI.hear.disabled = true;
    UI.hear.title = "Speech not supported";
  }
}
initSpeechUI();

function saveHighScore() {
  try {
    const name = prompt("Enter your name for the leaderboard:", "") || "Player";
    const entry = { name, score: state.score, date: new Date().toISOString() };
    const key = "sb_leaderboard";
    const arr = JSON.parse(localStorage.getItem(key) || "[]");
    arr.push(entry);
    arr.sort((a, b) => b.score - a.score);
    localStorage.setItem(key, JSON.stringify(arr.slice(0, 10)));
  } catch (_) {}
}

function renderLeaderboard() {
  try {
    const key = "sb_leaderboard";
    const arr = JSON.parse(localStorage.getItem(key) || "[]");
    UI.leaderboard.innerHTML = arr
      .map((e, i) => `<li><span class="rank">#${i + 1}</span><span class="name">${e.name}</span><span class="score">${e.score}</span></li>`)
      .join("");
  } catch (_) {
    UI.leaderboard.innerHTML = "";
  }
}

// Navigation screens are not used in current HTML; start via New Game button.
