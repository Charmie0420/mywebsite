const cafeAudioSource = document.createElement("audio").canPlayType('audio/mp4; codecs="mp4a.40.2"')
  ? "audio/Brewsmiths Cafe_9720.mp4"
  : "audio/Brewsmiths Cafe_9720.wav";

const places = {
  entrance: {
    title: "Tree bench",
    description: "Take a seat beneath the trees. Let the breeze in the leaves set the pace for a slower walk.",
    meta: "Stay for about 3 minutes",
    image: "images/Image (1).png",
    alt: "Illustration of a park bench beneath an autumn tree",
    photos: [
      {
        image: "images/Image (1).jpeg",
        alt: "Autumn tree-lined park path beside the river"
      },
      {
        image: "images/Image (3).jpeg",
        alt: "Riverside path under the trees"
      },
      {
        image: "images/Image (4).jpeg",
        alt: "Large riverside tree beside the park path"
      },
      {
        image: "images/Image (5).jpeg",
        alt: "Autumn lawn with park buildings beyond"
      },
      {
        image: "images/Image (8).jpeg",
        alt: "Tree-lined lawn beside nearby buildings"
      }
    ],
    audioTracks: [
      {
        id: "brewsmiths-cafe-9720",
        name: "Brewsmiths Cafe 9720",
        src: cafeAudioSource
      }
    ]
  },
  oak: {
    title: "Pond swans",
    titleImage: "images/pond-swans-title.png",
    description: "Slow down by the water and look for reflections and birds. Give the wildlife plenty of room as you watch.",
    descriptionImage: {
      src: "images/pond-swans-description.png",
      alt: "In autumn, swans start swimming above the river. You can interact with them by touching them or feeding them berries."
    },
    meta: "",
    photos: [
      {
        image: "images/Image (6).jpeg",
        alt: "Swans and ducks by the river"
      },
      {
        image: "images/Image (7).jpeg",
        alt: "Swans and geese along the riverbank"
      }
    ],
    audioTracks: [
      {
        id: "thames-reach-4700",
        name: "Thames Reach 4700",
        src: "audio/Thames Reach_4700.mp4"
      }
    ]
  },
  meadow: {
    title: "Autumn tree",
    description: "Notice the shape of the branches and the changing colours of the canopy. Listen for the wind moving through the leaves.",
    meta: "Stay for about 4 minutes",
    photos: [
      {
        image: "images/Image (9).jpeg",
        alt: "Open autumn lawn beneath trees"
      },
      {
        image: "images/Image (10).jpeg",
        alt: "Tree-lined riverside walkway in autumn"
      },
      {
        image: "images/Image (11).jpeg",
        alt: "Large riverside tree beside a park path"
      },
      {
        image: "images/Image (12).jpeg",
        alt: "Autumn trees beside a riverside path"
      }
    ],
    audioTracks: [
      {
        id: "canbury1",
        name: "Canbury 1",
        src: "audio/canbury1.mp4"
      }
    ]
  },
  "entrance-four": {
    title: "The Quackway In",
    titleImage: "images/entrance-four-title.png",
    titleImageAlt: "Entrance to Canbury Gardens",
    description: "You’ve found the entrance! Step through the gate and follow the leafy path. Local ducks have right of way, even when they’re going nowhere in particular.",
    meta: "Stay 5 minutes (duck delays may apply).",
    photos: [
      {
        image: "images/2.jpeg",
        alt: "Entrance gate to Canbury Gardens"
      },
      {
        image: "images/1.jpeg",
        alt: "A closer view of the Canbury Gardens entrance gate"
      }
    ],
    audioTracks: [
      {
        id: "canbury2",
        name: "Canbury 2",
        src: "audio/canbury2.mp4"
      }
    ]
  }
};

const mapScreen = document.querySelector(".map-screen");
const chairHotspot = document.querySelector(".chair-hotspot");
const chairHotspotIcon = chairHotspot.querySelector("img");
const mapPins = document.querySelectorAll(".map-pin");
const locationDialog = document.querySelector("#location-dialog");
const escapeMenuButton = document.querySelector("#escape-menu");
const overlayDismiss = document.querySelector(".overlay-dismiss");
const placeTitle = document.querySelector("#place-title");
const placeDescription = document.querySelector("#place-description");
const placeMeta = document.querySelector("#place-meta");
const placeImage = document.querySelector("#place-image");
const placePhoto = document.querySelector(".place-photo");
const photoPrevious = document.querySelector("#photo-previous");
const photoNext = document.querySelector("#photo-next");
const photoCount = document.querySelector("#photo-count");
const photoCountCurrent = document.querySelector("#photo-count-current");
let activePin;
let currentPhotos = [];
let currentPhotoIndex = 0;
const swanParade = document.querySelector(".swan-parade");
const swanTargets = Array.from(document.querySelectorAll(".swan-target"));
const swanBait = document.querySelector(".swan-bait");
const swanScore = document.querySelector("#swan-score");
const swanTime = document.querySelector("#swan-time");
const swanGameMessage = document.querySelector("#swan-game-message");
const swanGameRestart = document.querySelector("#swan-game-restart");
let swanGameActive = false;
let swanGameScore = 0;
let swanGameEndsAt = 0;
let swanGameTimer;
let swanMoveTimer;
let swanVictoryTimer;

function renderSwanNumber(element, value) {
  const number = String(Math.max(0, Math.floor(value)));
  if (element.dataset.value === number) return;

  const digits = number === "10" ? ["10"] : Array.from(number);
  element.replaceChildren(...digits.map((digit) => {
    const image = document.createElement("img");
    image.src = `images/swan-number-${digit}.png`;
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    image.draggable = false;
    return image;
  }));
  element.dataset.value = number;
  element.setAttribute("aria-label", number);
}

function showPhoto(index) {
  if (currentPhotos.length === 0) return;

  currentPhotoIndex = (index + currentPhotos.length) % currentPhotos.length;
  const photo = currentPhotos[currentPhotoIndex];
  const hasMultiplePhotos = currentPhotos.length > 1;
  placeImage.src = photo.image;
  placeImage.alt = photo.alt;
  photoPrevious.hidden = !hasMultiplePhotos;
  photoNext.hidden = !hasMultiplePhotos;
  photoCount.hidden = !hasMultiplePhotos;
  renderSwanNumber(photoCountCurrent, currentPhotoIndex + 1);
  photoCount.setAttribute("aria-label", `Photo ${currentPhotoIndex + 1} of ${currentPhotos.length}`);
  placePhoto.classList.toggle("has-gallery", hasMultiplePhotos);
}

function showPlace(pin) {
  const place = places[pin.dataset.place];
  if (!place) return;
  stopChairAudio();
  stopSwanGame();
  activePin = pin;

  mapPins.forEach((mapPin) => {
    const isActive = mapPin === pin;
    mapPin.classList.toggle("is-active", isActive);
  });

  if (place.titleImage) {
    const titleImage = document.createElement("img");
    titleImage.className = "place-title-image";
    titleImage.src = place.titleImage;
    titleImage.alt = place.titleImageAlt || place.title;
    placeTitle.replaceChildren(titleImage);
  } else {
    placeTitle.textContent = place.title;
  }
  if (place.descriptionImage) {
    const descriptionImage = document.createElement("img");
    descriptionImage.className = "place-description-image";
    descriptionImage.src = place.descriptionImage.src;
    descriptionImage.alt = place.descriptionImage.alt;
    placeDescription.replaceChildren(descriptionImage);
  } else {
    placeDescription.textContent = place.description;
  }
  placeMeta.textContent = place.meta;
  placeMeta.parentElement.hidden = !place.meta;
  currentPhotos = place.photos || [{
    image: place.image,
    alt: place.alt
  }];
  showPhoto(0);
  configurePlaceSounds(place);
  locationDialog.classList.add("floating-details");
  locationDialog.classList.toggle("swan-parade-active", pin.dataset.place === "oak");
  locationDialog.classList.toggle("pond-swans-active", pin.dataset.place === "oak");
  locationDialog.hidden = false;
  locationDialog.setAttribute("aria-hidden", "false");
  mapScreen.inert = true;
  escapeMenuButton.focus();
}

mapPins.forEach((pin) => pin.addEventListener("click", () => showPlace(pin)));
photoPrevious.addEventListener("click", () => showPhoto(currentPhotoIndex - 1));
photoNext.addEventListener("click", () => showPhoto(currentPhotoIndex + 1));

function moveSwans() {
  const bounds = swanParade.getBoundingClientRect();
  const targetWidth = swanTargets[0].offsetWidth;
  const targetHeight = swanTargets[0].offsetHeight;
  const safeTop = Math.min(110, bounds.height * 0.18);

  swanTargets.forEach((target) => {
    const maxLeft = Math.max(0, bounds.width - targetWidth);
    const maxTop = Math.max(safeTop, bounds.height - targetHeight);
    target.style.left = `${Math.random() * maxLeft}px`;
    target.style.top = `${safeTop + Math.random() * (maxTop - safeTop)}px`;
  });
}

function moveSwanBait() {
  const bounds = swanParade.getBoundingClientRect();
  const baitWidth = swanBait.offsetWidth;
  const baitHeight = swanBait.offsetHeight;
  const safeTop = Math.min(110, bounds.height * 0.18);
  const maxLeft = Math.max(0, bounds.width - baitWidth);
  const maxTop = Math.max(safeTop, bounds.height - baitHeight);

  swanBait.style.left = `${Math.random() * maxLeft}px`;
  swanBait.style.top = `${safeTop + Math.random() * (maxTop - safeTop)}px`;
}

function lureSwan() {
  if (!swanGameActive) return;

  const baitX = Number.parseFloat(swanBait.style.left) + swanBait.offsetWidth / 2;
  const baitY = Number.parseFloat(swanBait.style.top) + swanBait.offsetHeight / 2;
  const targetWidth = swanTargets[0].offsetWidth;
  const targetHeight = swanTargets[0].offsetHeight;
  const nearestSwan = swanTargets.reduce((nearest, target) => {
    const targetX = Number.parseFloat(target.style.left) + targetWidth / 2;
    const targetY = Number.parseFloat(target.style.top) + targetHeight / 2;
    const nearestX = Number.parseFloat(nearest.style.left) + targetWidth / 2;
    const nearestY = Number.parseFloat(nearest.style.top) + targetHeight / 2;
    const distance = Math.hypot(targetX - baitX, targetY - baitY);
    const nearestDistance = Math.hypot(nearestX - baitX, nearestY - baitY);
    return distance < nearestDistance ? target : nearest;
  }, swanTargets[0]);

  nearestSwan.style.setProperty("--swan-speed", "350ms");
  nearestSwan.style.left = `${Math.max(0, baitX - targetWidth / 2)}px`;
  nearestSwan.style.top = `${Math.max(110, baitY - targetHeight / 2)}px`;
  swanGameMessage.textContent = "The swan is chasing the berry—catch it!";
  moveSwanBait();
  scheduleSwanMove();
}

function scheduleSwanMove() {
  clearTimeout(swanMoveTimer);
  swanMoveTimer = setTimeout(() => {
    if (!swanGameActive) return;
    moveSwans();
    scheduleSwanMove();
  }, Math.max(250, 1100 - swanGameScore * 55));
}

function finishSwanGame() {
  swanGameActive = false;
  clearInterval(swanGameTimer);
  clearTimeout(swanMoveTimer);
  swanTargets.forEach((target) => {
    target.style.left = "";
    target.style.top = "";
    target.style.removeProperty("--swan-speed");
    target.setAttribute("aria-label", "Touch a swan to start a new round");
  });
  swanBait.style.left = "";
  swanBait.style.top = "";
  swanParade.classList.remove("game-running");
  renderSwanNumber(swanTime, 0);
  swanGameMessage.textContent = `Time's up! You touched ${swanGameScore} swan${swanGameScore === 1 ? "" : "s"}.`;
  const earnedVictory = swanGameScore >= 5;
  swanGameRestart.hidden = earnedVictory;
  if (earnedVictory) {
    swanGameMessage.textContent = "Amazing swan spotting!";
    swanParade.classList.add("victory-active");
    swanVictoryTimer = setTimeout(stopSwanGame, 2400);
  } else {
    swanGameRestart.hidden = false;
  }
}

function startSwanGame() {
  clearInterval(swanGameTimer);
  clearTimeout(swanMoveTimer);
  swanGameScore = 0;
  renderSwanNumber(swanScore, 0);
  renderSwanNumber(swanTime, 10);
  swanGameMessage.textContent = "";
  swanGameRestart.hidden = true;
  swanGameActive = true;
  swanGameEndsAt = Date.now() + 10000;
  swanParade.classList.add("game-running");
  swanTargets.forEach((target) => {
    target.style.setProperty("--swan-speed", "800ms");
    target.setAttribute("aria-label", "Touch swan");
  });
  moveSwans();
  moveSwanBait();
  scheduleSwanMove();
  swanGameTimer = setInterval(() => {
    const secondsLeft = Math.max(0, Math.ceil((swanGameEndsAt - Date.now()) / 1000));
    renderSwanNumber(swanTime, secondsLeft);
    if (secondsLeft === 0) finishSwanGame();
  }, 100);
}

function stopSwanGame() {
  swanGameActive = false;
  clearInterval(swanGameTimer);
  clearTimeout(swanMoveTimer);
  clearTimeout(swanVictoryTimer);
  swanParade.classList.remove("game-running", "victory-active");
  swanGameRestart.hidden = true;
  renderSwanNumber(swanTime, 10);
  renderSwanNumber(swanScore, 0);
  swanGameMessage.textContent = "";
  swanTargets.forEach((target) => {
    target.style.left = "";
    target.style.top = "";
    target.style.removeProperty("--swan-speed");
    target.setAttribute("aria-label", "Touch this swan to start the game");
  });
  swanBait.style.left = "";
  swanBait.style.top = "";
}

swanTargets.forEach((target) => {
  target.addEventListener("click", () => {
    if (!swanGameActive) {
      startSwanGame();
      return;
    }

    swanGameScore += 1;
    renderSwanNumber(swanScore, swanGameScore);
    swanGameMessage.textContent = "Keep going! The swans are speeding up.";
    const speed = `${Math.max(100, 800 - swanGameScore * 45)}ms`;
    swanTargets.forEach((swan) => swan.style.setProperty("--swan-speed", speed));
    moveSwans();
    scheduleSwanMove();
  });
});
swanBait.addEventListener("click", lureSwan);
swanGameRestart.addEventListener("click", startSwanGame);

function closeLocation() {
  if (locationDialog.hidden) return;
  stopSwanGame();
  locationDialog.hidden = true;
  locationDialog.setAttribute("aria-hidden", "true");
  locationDialog.classList.remove("swan-parade-active");
  locationDialog.classList.remove("pond-swans-active");
  mapScreen.inert = false;
  stopPlayback();
  activePin?.focus();
}

escapeMenuButton.addEventListener("click", closeLocation);
overlayDismiss.addEventListener("click", closeLocation);
window.addEventListener("keydown", (event) => {
  if (locationDialog.hidden) return;
  if (event.key === "Escape") closeLocation();
  if (event.key === "ArrowLeft") showPhoto(currentPhotoIndex - 1);
  if (event.key === "ArrowRight") showPhoto(currentPhotoIndex + 1);
});

const soundToggle = document.querySelector("#sound-toggle");
const soundToggleIcon = soundToggle.querySelector(".play-icon");
const soundAudio = new Audio();
const chairAudio = new Audio(cafeAudioSource);

soundAudio.preload = "none";
soundAudio.volume = 0.35;
chairAudio.preload = "none";

let audioContext;
let noiseSource;
let noiseGain;
let isPlaying = false;
let selectedSoundSource;

function updateChairHotspot(playing) {
  chairHotspot.classList.toggle("is-playing", playing);
  chairHotspot.setAttribute("aria-pressed", String(playing));
  chairHotspot.setAttribute("aria-label", playing
    ? "Stop Brewsmiths Cafe 9720 and return to the map"
    : "Play Brewsmiths Cafe 9720");
  chairHotspotIcon.src = playing ? "images/sound-pause-button.png" : "images/sound-play-button.png";
}

function stopChairAudio() {
  chairAudio.pause();
  chairAudio.currentTime = 0;
  updateChairHotspot(false);
}

async function toggleChairAudio() {
  if (!chairAudio.paused) {
    stopChairAudio();
    return;
  }

  chairAudio.volume = 0.35;
  try {
    await chairAudio.play();
    updateChairHotspot(true);
  } catch (error) {
    updateChairHotspot(false);
    console.error("Unable to play the chair recording:", error);
  }
}

chairHotspot.addEventListener("click", toggleChairAudio);
chairAudio.addEventListener("ended", () => {
  chairAudio.currentTime = 0;
  updateChairHotspot(false);
});
chairAudio.addEventListener("error", () => {
  updateChairHotspot(false);
  console.error("The chair recording could not be loaded:", chairAudio.error);
});

function configurePlaceSounds(place) {
  selectedSoundSource = place.audioTracks?.[0]?.src;
}

function updatePlaybackButton(playing) {
  isPlaying = playing;
  soundToggle.setAttribute("aria-pressed", String(playing));
  soundToggle.setAttribute("aria-label", playing ? "Pause sound" : "Play sound");
  soundToggleIcon.src = playing ? "images/sound-pause-button.png" : "images/sound-play-button.png";
}

function stopPlayback() {
  if (noiseSource) {
    noiseSource.stop();
    noiseSource.disconnect();
    noiseSource = null;
  }
  soundAudio.pause();
  soundAudio.currentTime = 0;
  updatePlaybackButton(false);
}

function startWhiteNoise() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    console.error("White noise is not supported in this browser.");
    return;
  }

  audioContext ??= new AudioContextConstructor();
  if (audioContext.state === "suspended") audioContext.resume();

  const buffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let index = 0; index < channel.length; index += 1) {
    channel[index] = (Math.random() * 2 - 1) * 0.35;
  }

  const filter = audioContext.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 900;
  noiseGain = audioContext.createGain();
  noiseGain.gain.value = 0.35 * 0.22;
  noiseSource = audioContext.createBufferSource();
  noiseSource.buffer = buffer;
  noiseSource.loop = true;
  noiseSource.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(audioContext.destination);
  noiseSource.start();
  updatePlaybackButton(true);
}

async function startSelectedSound() {
  if (!selectedSoundSource) {
    startWhiteNoise();
    return;
  }

  soundAudio.src = selectedSoundSource;
  try {
    await soundAudio.play();
    updatePlaybackButton(true);
  } catch (error) {
    console.error("Unable to play the selected audio:", error);
  }
}

soundToggle.addEventListener("click", () => {
  if (isPlaying) {
    stopPlayback();
    return;
  }
  startSelectedSound();
});

soundAudio.addEventListener("ended", () => updatePlaybackButton(false));
soundAudio.addEventListener("error", () => {
  updatePlaybackButton(false);
  console.error("The selected sound could not be played:", soundAudio.error);
});

window.addEventListener("pagehide", () => {
  stopPlayback();
  stopChairAudio();
  if (audioContext) audioContext.close();
});
