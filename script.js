const places = {
  entrance: {
    number: "LOCATION 01",
    category: "REST · BENCH",
    title: "Tree bench",
    description: "Take a seat beneath the trees. Let the breeze in the leaves set the pace for a slower walk.",
    meta: "Stay for about 3 minutes",
    image: "images/Image (1).png",
    alt: "Illustration of a park bench beneath an autumn tree",
    caption: "A seat beneath the trees",
    photos: [
      {
        image: "images/Image (1).jpeg",
        alt: "Autumn tree-lined park path beside the river",
        caption: "A path beneath the autumn trees"
      },
      {
        image: "images/Image (3).jpeg",
        alt: "Riverside path under the trees",
        caption: "Following the river through the park"
      },
      {
        image: "images/Image (4).jpeg",
        alt: "Large riverside tree beside the park path",
        caption: "Trees and benches along the river"
      },
      {
        image: "images/Image (5).jpeg",
        alt: "Autumn lawn with park buildings beyond",
        caption: "Open lawn among autumn leaves"
      },
      {
        image: "images/Image (8).jpeg",
        alt: "Tree-lined lawn beside nearby buildings",
        caption: "A wider view of the park grounds"
      }
    ],
    audioTracks: [
      {
        id: "brewsmiths-cafe-9720",
        name: "Brewsmiths Cafe 9720",
        src: "audio/Brewsmiths Cafe_9720.mp4"
      }
    ]
  },
  oak: {
    number: "LOCATION 02",
    category: "WATER · WILDLIFE",
    title: "Pond swans",
    description: "Slow down by the water and look for reflections and birds. Give the wildlife plenty of room as you watch.",
    meta: "Stay for about 5 minutes",
    photos: [
      {
        image: "images/Image (6).jpeg",
        alt: "Swans and ducks by the river",
        caption: "Swans resting along the riverbank"
      },
      {
        image: "images/Image (7).jpeg",
        alt: "Swans and geese along the riverbank",
        caption: "A closer view of the water birds"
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
    number: "LOCATION 03",
    category: "NATURE · TREES",
    title: "Autumn tree",
    description: "Notice the shape of the branches and the changing colours of the canopy. Listen for the wind moving through the leaves.",
    meta: "Stay for about 4 minutes",
    photos: [
      {
        image: "images/Image (9).jpeg",
        alt: "Open autumn lawn beneath trees",
        caption: "An open autumn lawn beneath the trees"
      },
      {
        image: "images/Image (10).jpeg",
        alt: "Tree-lined riverside walkway in autumn",
        caption: "A shaded riverside walkway"
      },
      {
        image: "images/Image (11).jpeg",
        alt: "Large riverside tree beside a park path",
        caption: "A riverside path beneath a large tree"
      },
      {
        image: "images/Image (12).jpeg",
        alt: "Autumn trees beside a riverside path",
        caption: "A walk along the river beneath autumn trees"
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
    number: "LOCATION 04",
    category: "PARK ENTRY · DUCK PRIORITY",
    title: "The Quackway In",
    description: "You’ve found the entrance! Step through the gate and follow the leafy path. Local ducks have right of way, even when they’re going nowhere in particular.",
    meta: "Stay 5 minutes (duck delays may apply).",
    photos: [
      {
        image: "images/2.jpeg",
        alt: "Entrance gate to Canbury Gardens",
        caption: "The leafy red carpet to the park"
      },
      {
        image: "images/1.jpeg",
        alt: "A closer view of the Canbury Gardens entrance gate",
        caption: "A closer look at the VIP entrance"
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
const mapPins = document.querySelectorAll(".map-pin");
const locationDialog = document.querySelector("#location-dialog");
const escapeMenuButton = document.querySelector("#escape-menu");
const overlayDismiss = document.querySelector(".overlay-dismiss");
const placeIndex = document.querySelector("#place-index");
const placeCategory = document.querySelector("#place-category");
const placeTitle = document.querySelector("#place-title");
const placeDescription = document.querySelector("#place-description");
const placeMeta = document.querySelector("#place-meta");
const placeImage = document.querySelector("#place-image");
const placePhoto = document.querySelector(".place-photo");
const photoCaption = document.querySelector("#photo-caption");
const photoPrevious = document.querySelector("#photo-previous");
const photoNext = document.querySelector("#photo-next");
const photoCount = document.querySelector("#photo-count");
let activePin;
let currentPhotos = [];
let currentPhotoIndex = 0;

function showPhoto(index) {
  if (currentPhotos.length === 0) return;

  currentPhotoIndex = (index + currentPhotos.length) % currentPhotos.length;
  const photo = currentPhotos[currentPhotoIndex];
  const hasMultiplePhotos = currentPhotos.length > 1;
  placeImage.src = photo.image;
  placeImage.alt = photo.alt;
  photoCaption.textContent = photo.caption;
  photoPrevious.hidden = !hasMultiplePhotos;
  photoNext.hidden = !hasMultiplePhotos;
  photoCount.hidden = !hasMultiplePhotos;
  photoCount.textContent = `${currentPhotoIndex + 1} / ${currentPhotos.length}`;
  placePhoto.classList.toggle("has-gallery", hasMultiplePhotos);
}

function showPlace(pin) {
  const place = places[pin.dataset.place];
  if (!place) return;
  activePin = pin;

  mapPins.forEach((mapPin) => {
    const isActive = mapPin === pin;
    mapPin.classList.toggle("is-active", isActive);
  });

  placeIndex.textContent = place.number;
  placeCategory.textContent = place.category;
  placeTitle.textContent = place.title;
  placeDescription.textContent = place.description;
  placeMeta.textContent = place.meta;
  currentPhotos = place.photos || [{
    image: place.image,
    alt: place.alt,
    caption: place.caption
  }];
  showPhoto(0);
  configurePlaceSounds(place);
  locationDialog.classList.add("floating-details");
  locationDialog.classList.toggle("swan-parade-active", pin.dataset.place === "oak");
  locationDialog.hidden = false;
  locationDialog.setAttribute("aria-hidden", "false");
  mapScreen.inert = true;
  escapeMenuButton.focus();
}

mapPins.forEach((pin) => pin.addEventListener("click", () => showPlace(pin)));
photoPrevious.addEventListener("click", () => showPhoto(currentPhotoIndex - 1));
photoNext.addEventListener("click", () => showPhoto(currentPhotoIndex + 1));

function closeLocation() {
  if (locationDialog.hidden) return;
  locationDialog.hidden = true;
  locationDialog.setAttribute("aria-hidden", "true");
  locationDialog.classList.remove("swan-parade-active");
  mapScreen.inert = false;
  stopPlayback();
  soundStatus.textContent = "Press play to start; pause whenever you like.";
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

const soundSelect = document.querySelector("#sound-select");
const audioFilesInput = document.querySelector("#audio-files");
const soundToggle = document.querySelector("#sound-toggle");
const soundToggleLabel = document.querySelector("#sound-toggle-label");
const soundStatus = document.querySelector("#sound-status");
const volumeControl = document.querySelector("#sound-volume");
const uploadedAudio = new Audio();
const audioUrls = [];

let audioContext;
let noiseSource;
let noiseGain;
let isPlaying = false;

function configurePlaceSounds(place) {
  soundSelect.querySelectorAll("option[data-place-audio]").forEach((option) => option.remove());

  const tracks = place.audioTracks || [];
  tracks.forEach((track) => {
    const option = document.createElement("option");
    option.value = `place-audio-${track.id}`;
    option.textContent = track.name;
    option.dataset.audioSrc = track.src;
    option.dataset.placeAudio = "true";
    soundSelect.append(option);
  });

  if (tracks.length > 0) {
    soundSelect.value = `place-audio-${tracks[0].id}`;
    soundStatus.textContent = `${tracks[0].name} selected. Press play to listen.`;
  } else if (soundSelect.value === "white-noise") {
    soundStatus.textContent = "Press play to start; pause whenever you like.";
  } else {
    soundStatus.textContent = `Press play to listen to ${soundSelect.selectedOptions[0].textContent}.`;
  }
}

function updatePlaybackButton(playing) {
  isPlaying = playing;
  soundToggle.setAttribute("aria-pressed", String(playing));
  soundToggle.querySelector(".play-icon").textContent = playing ? "Ⅱ" : "▶";
  soundToggleLabel.textContent = playing ? "Pause sound" : "Play sound";
}

function stopPlayback() {
  if (noiseSource) {
    noiseSource.stop();
    noiseSource.disconnect();
    noiseSource = null;
  }
  uploadedAudio.pause();
  updatePlaybackButton(false);
}

function startWhiteNoise() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    soundStatus.textContent = "White noise is not supported in this browser. Try one of your recordings.";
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
  noiseGain.gain.value = Number(volumeControl.value) * 0.22;
  noiseSource = audioContext.createBufferSource();
  noiseSource.buffer = buffer;
  noiseSource.loop = true;
  noiseSource.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(audioContext.destination);
  noiseSource.start();
  updatePlaybackButton(true);
  soundStatus.textContent = "Playing soft white noise.";
}

async function startSelectedSound() {
  if (soundSelect.value === "white-noise") {
    startWhiteNoise();
    return;
  }

  const selectedOption = soundSelect.selectedOptions[0];
  const audioUrl = selectedOption?.dataset.audioUrl || selectedOption?.dataset.audioSrc;
  if (!audioUrl) {
    soundStatus.textContent = "Add a recording first, then select it here.";
    return;
  }

  uploadedAudio.src = audioUrl;
  uploadedAudio.volume = Number(volumeControl.value);
  try {
    await uploadedAudio.play();
    updatePlaybackButton(true);
    soundStatus.textContent = `Playing: ${selectedOption.textContent}`;
  } catch (error) {
    soundStatus.textContent = "This recording could not be played. Check its format and try again.";
    console.error("Unable to play the selected audio:", error);
  }
}

soundToggle.addEventListener("click", () => {
  if (isPlaying) {
    stopPlayback();
    soundStatus.textContent = "Sound paused.";
    return;
  }
  startSelectedSound();
});

soundSelect.addEventListener("change", () => {
  stopPlayback();
  soundStatus.textContent = soundSelect.value === "white-noise"
    ? "Press play to start; pause whenever you like."
    : "Press play to listen to your recording.";
});

uploadedAudio.addEventListener("ended", () => updatePlaybackButton(false));
uploadedAudio.addEventListener("error", () => {
  updatePlaybackButton(false);
  soundStatus.textContent = "This recording could not be played. Check its format and try again.";
});

volumeControl.addEventListener("input", () => {
  if (noiseGain && audioContext) noiseGain.gain.value = Number(volumeControl.value) * 0.22;
  uploadedAudio.volume = Number(volumeControl.value);
});

audioFilesInput.addEventListener("change", () => {
  const files = Array.from(audioFilesInput.files || []).filter((file) => file.type.startsWith("audio/"));
  if (files.length === 0) {
    soundStatus.textContent = "No audio files found. Choose a supported audio recording.";
    return;
  }

  stopPlayback();
  soundSelect.querySelectorAll("option[data-audio-url]").forEach((option) => option.remove());
  audioUrls.splice(0).forEach((url) => URL.revokeObjectURL(url));

  files.forEach((file, index) => {
    const url = URL.createObjectURL(file);
    audioUrls.push(url);
    const option = document.createElement("option");
    option.value = `recording-${index}`;
    option.textContent = file.name;
    option.dataset.audioUrl = url;
    soundSelect.append(option);
  });

  soundSelect.value = "recording-0";
  soundStatus.textContent = `Added ${files.length} recording${files.length === 1 ? "" : "s"}. Press play to listen.`;
  audioFilesInput.value = "";
});

window.addEventListener("pagehide", () => {
  stopPlayback();
  audioUrls.forEach((url) => URL.revokeObjectURL(url));
  if (audioContext) audioContext.close();
});
