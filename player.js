const fileInput = document.getElementById("fileInput");
const playPauseBtn = document.getElementById("playPause");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const songName = document.getElementById("songName");
const playlistUI = document.getElementById("playlist");

const loopOneBtn = document.getElementById("loopOne");
const loopAllBtn = document.getElementById("loopAll");
const shuffleBtn = document.getElementById("shuffle");

let audio = new Audio();
let songs = [];
let currentIndex = -1;

let loopOne = false;
let loopAll = false;
let shuffle = false;
let isPlaying = false;

fileInput.addEventListener("change", (e) => {
  songs = Array.from(e.target.files);
  
  playlistUI.innerHTML = "";
  
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = song.name;
    
    li.addEventListener("click", () => {
      loadSong(index);
      playSong();
    });
    
    playlistUI.appendChild(li);
  });
  
  if (songs.length > 0) {
    loadSong(0);
  }
});


function loadSong(index) {
  currentIndex = index;
  audio.src = URL.createObjectURL(songs[index]);
  songName.textContent = songs[index].name;
  highlight();
}

function playPauseSong() {
  
  if (currentIndex === -1) return;
  
  if(isPlaying){
    audio.pause();
    playPauseBtn.textContent="▶";
    isPlaying = false;
  }
  else{
    audio.play();
    playPauseBtn.textContent="⏸";
    isPlaying = true;
  }
  
}

playPauseBtn.onclick = playPauseSong;

nextBtn.onclick = nextSong;

function highlight() {
  const items = playlistUI.querySelectorAll("li");
  
  items.forEach((li, i) => {
    li.classList.toggle("active", i === currentIndex);
  });
}

function nextSong() {
  if (songs.length === 0) return;
  
  if (shuffle) {
    currentIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentIndex = (currentIndex + 1) % songs.length;
  }
  
  loadSong(currentIndex);
  audio.play();
  isPlaying = true;
  playPauseBtn.textContent = "⏸";
}

prevBtn.addEventListener('click', function() {
  if (songs.length === 0) return;
  
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  
  loadSong(currentIndex);
  playPauseSong();
});

audio.addEventListener("ended", () => {
  
  
  if (loopOne) {
    audio.currentTime = 0;
    audio.play();
    return;
  }
  
  if (shuffle) {
    nextSong();
    return;
  }
  
  if (currentIndex < songs.length - 1) {
    nextSong();
  } else if (loopAll) {
    currentIndex = 0;
    loadSong(currentIndex);
    audio.play();
  }
  
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  
  progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

loopOneBtn.onclick = () => {
  loopOne = !loopOne;
  if (loopOne) {
    loopAll = false;
    shuffle = false;
  }
  
  audio.loop = loopOne;
  
  updateButtons();
};

loopAllBtn.onclick = () => {
  loopAll = !loopAll;
  if (loopAll) {
    loopOne = false;
    shuffle = false;
    audio.loop = false;
  }
  
  updateButtons();
};

shuffleBtn.onclick = () => {
  shuffle = !shuffle;
  if (shuffle) {
    loopOne = false;
    loopAll = false;
    audio.loop = false;
  }
  
  updateButtons();
};

function updateButtons() {
  loopOneBtn.classList.toggle("active", loopOne);
  loopAllBtn.classList.toggle("active", loopAll);
  shuffleBtn.classList.toggle("active", shuffle);
}

