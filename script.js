let progress = document.getElementById("progress");
let song = document.getElementById("song");
let ctrlBtn = document.getElementById("ctrlBtn");

song.onloadedmetadata = () => {
  progress.max = song.duration;
  progress.value = song.currentTime;
};

const playPause = () => {
  if (ctrlBtn.classList.contains("fa-pause")) {
    song.pause();
    ctrlBtn.classList.remove("fa-pause");
    ctrlBtn.classList.add("fa-play");
  } else {
    song.play();
    ctrlBtn.classList.add("fa-pause");
    ctrlBtn.classList.remove("fa-play");
  }
};

if (song.play()) {
  setInterval(() => {
    progress.value = song.currentTime;
  }, 500);
}

progress.onchange = () => {
  song.play();
  song.currentTime = progress.value;
  ctrlBtn.classList.add("fa-pause");
  ctrlBtn.classList.remove("fa-play");
};
