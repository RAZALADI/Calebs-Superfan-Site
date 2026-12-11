
const songs = [
  "tPwzoZ-e664",
  "EM8WM9hUFO8",
  "tBdLO8u-0L8",
  "7drCWkXZSF4"
];

const descriptions = [
  "First boss theme I ever heard, I have nostolgia for it",
  "After spending so many hours hearing this theme while running through the city, it grew on me",
  "I SPENT UPWARDS OF 4 HOURS TRYING TO BEAT THIS SECRET BOSS AND HAD TO HEAR THIS SONG EVERY TIME AND IT STILL SLAPS",
  "I heard a tuff remix of the song on youtube called where might the money be then I realized how good the original song is"
];

let currentSong = null;

function changeSong(index) {
  const placeholder = document.getElementById("placeholder");
  const player = document.getElementById("player");
  const description = document.getElementById("description");

  placeholder.classList.add("hidden");
  player.classList.remove("hidden");

  player.src = "https://www.youtube.com/embed/" + songs[index] + "?autoplay=1";

  description.textContent = descriptions[index];

  currentSong = index;
}

function nextSong() {
  if (currentSong == null) {
    changeSong(0);
  } else {
    let nextIndex = currentSong + 1;

    if (nextIndex >= songs.length) {
      nextIndex = 0;
    }

    changeSong(nextIndex);
  }
}
