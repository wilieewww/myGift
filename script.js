
/* INTRO SCREENS */

function showScreen(screenId) {
  document.querySelectorAll('.intro-screen').forEach(screen => {
    screen.classList.remove('active');
  });

  document.getElementById(screenId).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function enterWebsite() {
  document.querySelectorAll('.intro-screen').forEach(screen => {
    screen.classList.remove('active');
  });

  document.getElementById('main-website').classList.add('visible');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* =====================================
   CUSTOM MP3 PLAYER
===================================== */

/*
  All MP3 files must be inside the "music" folder.
  File names must match the names below.
*/

const tracks = [

  // BLACKPINK

  {
    title: "As If It's Your Last",
    artist: "BLACKPINK",
    file: "music./blackpink-1.mp3",
    category: "blackpink"
  },
  {
    title: "Ready For Love",
    artist: "BLACKPINK",
    file: "music./blackpink-2.mp3",
    category: "blackpink"
  },
  {
    title: "Forever Young",
    artist: "BLACKPINK",
    file: "music./blackpink-3.mp3",
    category: "blackpink"
  },

  // LISA

  {
    title: "V12",
    artist: "LISA",
    file: "music./lisa-1.mp3",
    category: "lisa"
  },
  {
    title: "Moonlit Floor (Kiss Me)",
    artist: "LISA",
    file: "music./lisa-2.mp3",
    category: "lisa"
  },
  {
    title: "Dream",
    artist: "LISA",
    file: "music./lisa-3.mp3",
    category: "lisa"
  },

  // JISOO

  {
    title: "Your Love",
    artist: "JISOO",
    file: "music./jisoo-1.mp3",
    category: "jisoo"
  },
  {
    title: "Earthquake",
    artist: "JISOO",
    file: "music./jisoo-2.mp3",
    category: "jisoo"
  },
  {
    title: "Hugs & Kisses",
    artist: "JISOO",
    file: "music./jisoo-3.mp3",
    category: "jisoo"
  },

  // JENNIE

  {
    title: "Seoul City",
    artist: "JENNIE",
    file: "music./jennie-1.mp3",
    category: "jennie"
  },
  {
    title: "Less Than a Lover",
    artist: "JENNIE",
    file: "music./jennie-2.mp3",
    category: "jennie"
  },
  {
    title: "FALLEN ANGEL",
    artist: "JENNIE",
    file: "music./jennie-3.mp3",
    category: "jennie"
  },

  // ROSÉ

  {
    title: "Gone",
    artist: "ROSÉ",
    file: "music./rose-1.mp3",
    category: "rose"
  },
  {
    title: "Number One Girl",
    artist: "ROSÉ",
    file: "music./rose-2.mp3",
    category: "rose"
  },
  {
    title: "APT.",
    artist: "ROSÉ",
    file: "music./rose-3.mp3",
    category: "rose"
  }

];

/* ELEMENTS */

const audio = document.getElementById("audio-player");
const playButton = document.getElementById("play-pause");
const seekBar = document.getElementById("seek-bar");
const shuffleButton = document.getElementById("shuffle-track");

const title = document.getElementById("track-title");
const artist = document.getElementById("track-artist");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const songList = document.getElementById("song-list");
const playerMessage = document.getElementById("player-message");

const categoryButtons =
  document.querySelectorAll(".vinyl-category");

/* STATE */

let currentTrack = 3;
let currentCategory = "lisa";
let shuffleEnabled = false;
let playQueue = [];
let queuePosition = 0;
let isSeeking = false;

/* GET TRACKS BY CATEGORY */

function getCategoryTracks(category) {

  if (category === "all") {
    return tracks.map((track, index) => index);
  }

  return tracks
    .map((track, index) => ({track, index}))
    .filter(item => item.track.category === category)
    .map(item => item.index);

}

/* SHUFFLE */

function shuffleArray(array) {

  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] =
      [shuffled[j], shuffled[i]];

  }

  return shuffled;

}

/* FORMAT TIME */

function formatTime(seconds) {

  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${minutes}:${String(secs).padStart(2, "0")}`;

}

/* UPDATE CATEGORY BUTTONS */

function updateCategoryButtons() {

  categoryButtons.forEach(button => {

    button.classList.toggle(
      "active",
      button.dataset.category === currentCategory
    );

  });

}

/* UPDATE SHUFFLE BUTTON */

function updateShuffleButton() {

  shuffleButton.classList.toggle(
    "active",
    shuffleEnabled || currentCategory === "all"
  );

}

/* RENDER SONG LIST */

function renderSongList() {

  songList.innerHTML = "";

  const visibleTracks = getCategoryTracks(currentCategory);

  visibleTracks.forEach((trackIndex, position) => {

    const track = tracks[trackIndex];

    const button = document.createElement("button");

    button.className = "song-option";
    button.dataset.track = trackIndex;

    button.textContent =
      `${String(position + 1).padStart(2, "0")}. ${track.title}`;

    button.classList.toggle(
      "active",
      trackIndex === currentTrack
    );

    button.addEventListener("click", () => {

      const positionInQueue = playQueue.indexOf(trackIndex);

      if (positionInQueue !== -1) {
        queuePosition = positionInQueue;
      }

      loadTrack(trackIndex, true);

    });

    songList.appendChild(button);

  });

}

/* UPDATE SONG SELECTION */

function updateSongSelection() {

  document.querySelectorAll(".song-option").forEach(button => {

    button.classList.toggle(
      "active",
      Number(button.dataset.track) === currentTrack
    );

  });

}

/* LOAD TRACK */

function loadTrack(index, autoplay = false) {

  if (!tracks[index]) return;

  currentTrack = index;

  const track = tracks[currentTrack];

  title.textContent = track.title;
  artist.textContent = track.artist;

  audio.src = track.file;
  audio.load();

  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Reproducir");

  seekBar.value = 0;
  currentTime.textContent = "0:00";
  duration.textContent = "0:00";

  updateSongSelection();

  if (autoplay) {

    audio.play().catch(() => {

      playerMessage.textContent =
        "Couldn't play this file. Check the MP3 name ♡";

    });

  } else {

    playerMessage.textContent =
      track.title + " is ready to play ♡";

  }

}

/* SELECT CATEGORY */

function selectCategory(category) {

  currentCategory = category;

  const categoryTracks = getCategoryTracks(category);

  if (category === "all") {

    shuffleEnabled = true;
    playQueue = shuffleArray(categoryTracks);

    playerMessage.textContent = "All songs · Shuffle ♡";

  } else {

    playQueue = shuffleEnabled
      ? shuffleArray(categoryTracks)
      : categoryTracks;

    playerMessage.textContent =
      category.toUpperCase() + " · 3 songs ♡";

  }

  queuePosition = 0;

  updateCategoryButtons();
  updateShuffleButton();
  renderSongList();

  loadTrack(playQueue[queuePosition], true);

}

/* NEXT TRACK */

function nextTrack() {

  if (!playQueue.length) return;

  queuePosition++;

  if (queuePosition >= playQueue.length) {

    queuePosition = 0;

    if (currentCategory === "all" || shuffleEnabled) {

      playQueue = shuffleArray(
        getCategoryTracks(currentCategory)
      );

    }

  }

  loadTrack(playQueue[queuePosition], true);

}

/* PREVIOUS TRACK */

function previousTrack() {

  if (!playQueue.length) return;

  if (audio.currentTime > 3) {

    audio.currentTime = 0;
    return;

  }

  queuePosition--;

  if (queuePosition < 0) {
    queuePosition = playQueue.length - 1;
  }

  loadTrack(playQueue[queuePosition], true);

}

/* PLAY / PAUSE */

playButton.addEventListener("click", () => {

  if (audio.paused) {

    audio.play().catch(() => {

      playerMessage.textContent =
        "Couldn't play this file. Check the MP3 name ♡";

    });

  } else {

    audio.pause();

  }

});

/* PREVIOUS / NEXT BUTTONS */

document.getElementById("previous-track")
  .addEventListener("click", previousTrack);

document.getElementById("next-track")
  .addEventListener("click", nextTrack);

/* CATEGORY BUTTONS */

categoryButtons.forEach(button => {

  button.addEventListener("click", () => {

    const category = button.dataset.category;

    if (category !== currentCategory) {
      selectCategory(category);
    }

  });

});

/* SHUFFLE */

shuffleButton.addEventListener("click", () => {

  if (currentCategory === "all") {

    const current = currentTrack;

    playQueue = shuffleArray(getCategoryTracks("all"));

    queuePosition = playQueue.indexOf(current);

    playerMessage.textContent = "All songs · Shuffle ♡";

    updateShuffleButton();

    return;

  }

  shuffleEnabled = !shuffleEnabled;

  const categoryTracks = getCategoryTracks(currentCategory);

  if (shuffleEnabled) {

    const remainingTracks = categoryTracks.filter(
      index => index !== currentTrack
    );

    playQueue = [
      currentTrack,
      ...shuffleArray(remainingTracks)
    ];

    queuePosition = 0;

    playerMessage.textContent = "Shuffle is on ♡";

  } else {

    playQueue = categoryTracks;

    queuePosition = playQueue.indexOf(currentTrack);

    playerMessage.textContent = "Shuffle is off ♡";

  }

  updateShuffleButton();

});

/* AUDIO METADATA */

audio.addEventListener("loadedmetadata", () => {

  duration.textContent = formatTime(audio.duration);

});

/* UPDATE PROGRESS */

audio.addEventListener("timeupdate", () => {

  currentTime.textContent = formatTime(audio.currentTime);

  if (
    !isSeeking &&
    Number.isFinite(audio.duration) &&
    audio.duration > 0
  ) {

    seekBar.value =
      (audio.currentTime / audio.duration) * 100;

  }

});

/* SEEK BAR */

seekBar.addEventListener("pointerdown", () => {
  isSeeking = true;
});

seekBar.addEventListener("pointerup", () => {
  isSeeking = false;
});

seekBar.addEventListener("change", () => {

  if (Number.isFinite(audio.duration)) {

    audio.currentTime =
      (seekBar.value / 100) * audio.duration;

  }

  isSeeking = false;

});

/* SONG ENDS */

audio.addEventListener("ended", nextTrack);

/* PLAY EVENT */

audio.addEventListener("play", () => {

  playButton.textContent = "Ⅱ";
  playButton.setAttribute("aria-label", "Pausar");

  playerMessage.textContent =
    tracks[currentTrack].title + " · Now playing ♡";

});

/* PAUSE EVENT */

audio.addEventListener("pause", () => {

  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Reproducir");

});

/* AUDIO ERROR */

audio.addEventListener("error", () => {

  if (audio.error) {

    playerMessage.textContent =
      "Audio file not found. Check the MP3 name and music folder ♡";

  }

});

/* INITIAL SETUP */

playQueue = getCategoryTracks("lisa");

queuePosition = playQueue.indexOf(3);

updateCategoryButtons();
updateShuffleButton();
renderSongList();
loadTrack(3, false);
