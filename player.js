const trackFiles = {
  "life-itself": "Glass Animals - Life Itself.mp3",
  "youth": "Glass Animals - Youth.mp3",
  "s2e3": "Glass Animals - Season 2 Episode 3.mp3",
  "pork-soda": "Glass Animals - Pork Soda.mp3",
  "mamas-gun": "Glass Animals - Mama's Gun.mp3",
  "cane-shuga": "Glass Animals - Cane Shuga.mp3",
  "take-a-slice": "Glass Animals - Take A Slice.mp3",
  "poplar-st": "Glass Animals - Poplar St.mp3",
  "paradise": "Glass Animals - The Other Side Of Paradise.mp3",
  "agnes": "Glass Animals - Agnes.mp3",
  "sandwiches": "Glass Animals - [Premade Sandwiches].mp3"
};

const songPage = document.querySelector(".song-page");
const playToggle = document.querySelector("#play");

if (songPage && playToggle) {
  const trackKey = Object.keys(trackFiles).find((key) => songPage.classList.contains(key));
  const source = trackFiles[trackKey];
  const audio = new Audio();
  const progress = document.querySelector(".progress-bar");
  const volume = document.querySelector(".volume-bar");
  const timeLabels = document.querySelectorAll(".progress-times span");
  const mobileProgress = document.querySelector(".mobile-player-prog");

  if (source) {
    const encodedSource = encodeURIComponent(source).replaceAll("'", "%27");
    audio.src = new URL(`audio/${encodedSource}`, document.baseURI).href;
    audio.preload = "metadata";
  }

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
  };

  playToggle.addEventListener("change", () => {
    if (playToggle.checked) {
      audio.play().catch(() => {
        playToggle.checked = false;
      });
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("loadedmetadata", () => {
    if (timeLabels[1]) timeLabels[1].textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    const percentage = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    if (progress) progress.value = percentage;
    if (timeLabels[0]) timeLabels[0].textContent = formatTime(audio.currentTime);
    if (mobileProgress) mobileProgress.style.width = `${percentage}%`;
  });

  progress?.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  });

  if (volume) {
    audio.volume = Number(volume.value) / 100;
    volume.addEventListener("input", () => {
      audio.volume = Number(volume.value) / 100;
      const label = document.querySelector(".volume-label");
      if (label) label.textContent = volume.value;
    });
  }

  audio.addEventListener("ended", () => {
    playToggle.checked = false;
    if (progress) progress.value = 0;
    if (timeLabels[0]) timeLabels[0].textContent = "0:00";
    if (mobileProgress) mobileProgress.style.width = "0%";
  });

  audio.addEventListener("error", () => {
    playToggle.checked = false;
    const status = document.querySelector(".nav-player");
    if (status) status.textContent = "音频加载失败，请检查 audio 文件";
  });
}
