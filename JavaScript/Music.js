// ================= STACK (Array-based) =================
class SongStack {
  constructor() {
    this.items = [];
    this.topIndex = -1;
  }

  Push(item) {
    this.topIndex++;
    this.items[this.topIndex] = item;
  }

  Pop() {
    if (this.topIndex < 0) return null;
    const removed = this.items[this.topIndex];
    this.topIndex--;
    return removed;
  }

  Peek() {
    return this.topIndex >= 0 ? this.items[this.topIndex] : null;
  }

  IsEmpty() {
    return this.topIndex === -1;
  }
}

// ================= QUEUE (Array-based) =================
class SongQueue {
  constructor() {
    this.items = [];
    this.frontIndex = 0;
    this.rearIndex = 0;
  }

  Enqueue(item) {
    this.items[this.rearIndex] = item;
    this.rearIndex++;
  }

  Dequeue() {
    if (this.frontIndex === this.rearIndex) return null;
    const removed = this.items[this.frontIndex];
    this.frontIndex++;
    return removed;
  }

  Peek() {
    return this.frontIndex < this.rearIndex
      ? this.items[this.frontIndex]
      : null;
  }

  IsEmpty() {
    return this.frontIndex === this.rearIndex;
  }
}

// ================= GLOBAL STRUCTURES =================
const playHistory = new SongStack();
const genreQueue = new SongQueue();
const videoPlayer = document.getElementById("videoFrame");

// ================= SONG DATA =================
const songList = [
  {
    title: "Xdinary Heroes - Strawberry Cake",
    genre: "KRock",
    video: "https://www.youtube.com/embed/VIDEO1ID",
  },
  {
    title: "Conan Gray - Heather",
    genre: "BrokenHeart",
    video: "https://www.youtube.com/embed/VIDEO2ID",
  },
  {
    title: "Bruno Mars - Grenade",
    genre: "BrokenHeart",
    video: "https://www.youtube.com/embed/VIDEO3ID",
  },
  {
    title: "Bastille - Pompeii",
    genre: "",
    video: "https://www.youtube.com/embed/F90Cw4l-8NY?si=LgRxyVq3V1pJQdPT",
  },
  {
    title: "ITZY - Wannabe",
    genre: "KPop",
    video: "https://www.youtube.com/embed/fE2h3lGlOsk?si=jB-vcL0fRErd7paC",
  },
  {
    title: "Incubus - Wish You Were Here",
    genre: "",
    video: "https://www.youtube.com/embed/fE2h3lGlOsk?si=jB-vcL0fRErd7paC",
  },
  {
    title: "Imagine Dragon - Demons",
    genre: "",
    video: "https://www.youtube.com/embed/mWRsgZuwf_8?si=WJj3Qww9KP-JG1GA",
  },
  {
    title: "ITZY - Sneakers",
    genre: "KPop",
    video: "https://www.youtube.com/embed/Hbb5GPxXF1w?si=Dd4vevvmxLLTjqe_C",
  },
  {
    title: "Red Velvet - Cosmic",
    genre: "KPop",
    video: "https://www.youtube.com/embed/FyG21rXCxlY?si=HDLxNF9lYpvatfut",
  },
  {
    title: "DAY6 - Zombie",
    genre: "KRock",
    video: "https://www.youtube.com/embed/k8gx-C7GCGU?si=opKM6y6N_lQTRhXe",
  },
  {
    title: "DAY6 - Shoot Me",
    genre: "",
    video: "https://www.youtube.com/embed/g2X2LdJAIpU?si=aUgIayiWaSmeL8Ux",
  },
  {
    title: "Olivia Rodrigo - Traitor",
    genre: "BrokenHeart",
    video: "https://www.youtube.com/embed/VIDEO7ID",
  },
];

// ================= MAIN FUNCTIONS =================
function SelectSong(songIndex) {
  const chosen = songList[songIndex];
  playHistory.Push(chosen);
  UpdateHistoryLog();
  videoPlayer.src = chosen.video + "?autoplay=1";
  document.getElementById("currentSong").textContent =
    "Now Playing: " + chosen.title;
  BuildGenreQueue(chosen.genre, chosen.title);
  DisplayRecommendations();
}

function BuildGenreQueue(genre, excludeTitle) {
  genreQueue.items = [];
  genreQueue.frontIndex = 0;
  genreQueue.rearIndex = 0;

  songList.forEach((song) => {
    if (song.genre === genre && song.title !== excludeTitle) {
      genreQueue.Enqueue(song);
    }
  });
}

function DisplayRecommendations() {
  const recDiv = document.getElementById("recommendations");
  recDiv.innerHTML = "";
  for (let i = genreQueue.frontIndex; i < genreQueue.rearIndex; i++) {
    recDiv.innerHTML += `<p>${genreQueue.items[i].title}</p>`;
  }
}

function UpdateHistoryLog() {
  const logDiv = document.getElementById("historyLog");
  logDiv.innerHTML = "";
  for (let i = playHistory.topIndex; i >= 0; i--) {
    const isTopSong = i === playHistory.topIndex;
    const div = document.createElement("div");
    div.textContent = playHistory.items[i].title;
    if (isTopSong) {
      div.style.color = "white";
      div.style.backgroundColor = "#007bff";
      div.style.fontWeight = "bold";
      div.style.padding = "3px";
      div.style.borderRadius = "3px";
    }
    logDiv.appendChild(div);
  }
}

function GoBack() {
  playHistory.Pop();
  UpdateHistoryLog();
  const previousSong = playHistory.Peek();

  if (!previousSong) {
    videoPlayer.src = "";
    document.getElementById("currentSong").textContent = "Now Playing: None";
    genreQueue.items = [];
    genreQueue.frontIndex = 0;
    genreQueue.rearIndex = 0;
    DisplayRecommendations();
    return;
  }

  videoPlayer.src = previousSong.video;
  document.getElementById("currentSong").textContent =
    "Now Playing: " + previousSong.title;
  BuildGenreQueue(previousSong.genre, previousSong.title);
  DisplayRecommendations();
}

// ===================== TRIE NODE =====================
class WordNode {
  constructor() {
    this.nextLetters = {};
    this.isWordDone = false;
  }
}

// ===================== TRIE STRUCTURE =====================
class WordFinderTree {
  constructor() {
    this.startPoint = new WordNode();
  }

  AddWord(newWord) {
    let walker = this.startPoint;
    for (let eachLetter of newWord.toLowerCase()) {
      if (!walker.nextLetters[eachLetter]) {
        walker.nextLetters[eachLetter] = new WordNode();
      }
      walker = walker.nextLetters[eachLetter];
    }
    walker.isWordDone = true;
  }

  MoveToPrefix(prefix) {
    let walker = this.startPoint;
    for (let eachLetter of prefix.toLowerCase()) {
      if (!walker.nextLetters[eachLetter]) return null;
      walker = walker.nextLetters[eachLetter];
    }
    return walker;
  }

  CollectWords(node, builtString, resultsList) {
    if (node.isWordDone) resultsList.push(builtString);
    for (let nextLetter in node.nextLetters) {
      this.CollectWords(
        node.nextLetters[nextLetter],
        builtString + nextLetter,
        resultsList
      );
    }
  }

  AutoSuggest(prefixText) {
    const startNode = this.MoveToPrefix(prefixText);
    const collected = [];
    if (!startNode) return collected;
    this.CollectWords(startNode, prefixText.toLowerCase(), collected);
    return collected;
  }
}

// ==================== TRIE SETUP ====================
const TitleSearchTree = new WordFinderTree();
songList.forEach((song) => TitleSearchTree.AddWord(song.title));

// ==================== SEARCH HANDLER ====================
function HandleSearchTyping() {
  const inputBox = document.getElementById("SongSearchBox");
  const panel = document.getElementById("SearchResultsBox");
  const text = inputBox.value.trim().toLowerCase();

  if (text.length === 0) {
    // Show all songs
    panel.innerHTML = "";
    songList.forEach((song) => {
      const div = document.createElement("div");
      div.className = "searchOption";
      div.textContent = song.title;
      div.onclick = () => PlaySongByTitle(song.title, inputBox, panel);
      panel.appendChild(div);
    });
    panel.style.display = "block";
    return;
  }

  const matches = TitleSearchTree.AutoSuggest(text);
  if (matches.length === 0) {
    panel.style.display = "none";
    return;
  }

  panel.innerHTML = "";
  matches.forEach((title) => {
    const div = document.createElement("div");
    div.className = "searchOption";
    div.textContent = title;
    div.onclick = () => PlaySongByTitle(title, inputBox, panel);
    panel.appendChild(div);
  });
  panel.style.display = "block";
}

function PlaySongByTitle(songTitle) {
  const index = songList.findIndex(
    (s) => s.title.toLowerCase() === songTitle.toLowerCase()
  );
  if (index === -1) return;

  SelectSong(index);
}
