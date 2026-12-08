const cafeAudioSource = document.createElement("audio").canPlayType('audio/mp4; codecs="mp4a.40.2"')
  ? "audio/Brewsmiths Cafe_9720.mp4"
  : "audio/Brewsmiths Cafe_9720.wav";

const places = {
  entrance: {
    title: "Tree bench",
    titleImage: "images/21.png",
    titleImageAlt: "Tree bench",
    titleImageLarge: true,
    description: "Take a seat beneath the trees. Let the breeze in the leaves set the pace for a slower walk.",
    descriptionImage: {
      src: "images/117-3-transparent.png",
      alt: "Hand-drawn tree bench and its name."
    },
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
    titleImage: "images/20.png",
    titleImageAlt: "Autumn tree",
    description: "Notice the shape of the branches and the changing colours of the canopy. Listen for the wind moving through the leaves.",
    descriptionImage: {
      src: "images/117-1-transparent.png",
      alt: "Handwritten text for the autumn trees."
    },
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
    titleImage: "images/entrance-four-title-transparent.png",
    titleImageAlt: "Entrance to Canbury Gardens",
    titleImageLarge: true,
    description: "You’ve found the entrance! Step through the gate and follow the leafy path. Local ducks have right of way, even when they’re going nowhere in particular.",
    descriptionImage: {
      src: "images/117-2-transparent.png",
      alt: "Handwritten text about the park entrance."
    },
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
const mapWorld = document.querySelector(".map-world");
const gardenDecorationLayer = document.querySelector("#garden-decoration-layer");
const gardenDecorationEntry = document.querySelector("#garden-decoration-entry");
const gardenDecorationTools = document.querySelector("#garden-decoration-tools");
const gardenDecorationDone = document.querySelector("#garden-decoration-done");
const gardenBallGame = document.querySelector("#garden-ball-game");
const gardenBallClose = document.querySelector("#garden-ball-close");
const gardenBallIntro = document.querySelector("#garden-ball-intro");
const gardenBallBoard = document.querySelector("#garden-ball-board");
const gardenBallFinish = document.querySelector("#garden-ball-finish");
const gardenBallFinishButton = document.querySelector("#garden-ball-finish-button");
const gardenBallTarget = document.querySelector("#garden-ball-target");
const gardenBallChoices = Array.from(document.querySelectorAll("[data-garden-ball]"));
const gardenBallDrops = document.querySelector("#garden-ball-drops");
const gardenBallStampButton = document.querySelector("#garden-ball-stamp");
const gardenBallNames = ["turquoise ball", "blue ball", "orange ball"];
const paperGameEntry = document.querySelector("#paper-game-entry");
const paperGameEntryImage = document.querySelector("#paper-game-entry-image");
const mapleGameEntry = document.querySelector("#maple-game-entry");
const paperGameOverlay = document.querySelector("#paper-cut-game");
const paperGameCountdown = document.querySelector("#paper-game-countdown");
const paperGameCountdownNumber = document.querySelector("#paper-game-countdown-number");
const paperGameIntro = document.querySelector("#paper-cut-intro");
const paperGameStageButton = document.querySelector("#paper-cut-stage");
const paperGameStageImage = document.querySelector("#paper-cut-stage-image");
const paperGameClose = document.querySelector("#paper-cut-close");
const paperGameTimeout = document.querySelector("#paper-game-timeout");
const paperGameRetry = document.querySelector("#paper-game-retry");
const mapleMazeInstructions = document.querySelector("#maple-maze-instructions");
const mapleMaze = document.querySelector("#maple-maze");
const mapleMazeArt = document.querySelector(".maple-maze-art");
const mapleMazeGrid = document.querySelector("#maple-maze-grid");
const mapleMazeBallMarkers = Array.from(document.querySelectorAll(".maple-maze-ball-marker"));
const mapleMazeControls = document.querySelector("#maple-maze-controls");
const mapleMazeLives = document.querySelector("#maple-maze-lives");
const mapleMazeLivesNumber = document.querySelector("#maple-maze-lives-number");
const mapleMazeGameOver = document.querySelector("#maple-maze-game-over");
const mapleMazeRetry = document.querySelector("#maple-maze-retry");
const mapleMazeFinish = document.querySelector("#maple-maze-finish");
const leafFallLayer = document.querySelector(".leaf-fall-layer");
const leafAssets = ["images/103.png", "images/104.png"];
const gardenDecorationItems = {
  "autumn-tree": { src: "images/20.png", label: "Autumn tree", width: "12%" },
  "tree-bench": { src: "images/21.png", label: "Tree bench", width: "14%" },
  "orange-leaf": { src: "images/103.png", label: "Orange leaf", width: "4%" },
  "gold-leaf": { src: "images/104.png", label: "Gold leaf", width: "4%" }
};
const leafFragment = document.createDocumentFragment();
for (let index = 0; index < 14; index += 1) {
  const leaf = document.createElement("img");
  const duration = 10 + Math.random() * 9;
  const baseLeafSize = (18 + Math.random() * 22) * 2;
  const leafSize = Math.random() < 0.25
    ? baseLeafSize * (1.4 + Math.random() * 0.8)
    : baseLeafSize;
  leaf.className = "falling-leaf";
  leaf.src = leafAssets[Math.floor(Math.random() * leafAssets.length)];
  leaf.alt = "";
  leaf.draggable = false;
  leaf.style.setProperty("--leaf-left", `${Math.random() * 100}%`);
  leaf.style.setProperty("--leaf-size", `${leafSize}px`);
  leaf.style.setProperty("--leaf-drift", `${Math.round(Math.random() * 280 - 140)}px`);
  leaf.style.setProperty("--leaf-rotation", `${Math.round(Math.random() * 900 - 450)}deg`);
  leaf.style.setProperty("--leaf-duration", `${duration.toFixed(1)}s`);
  leaf.style.setProperty("--leaf-delay", `-${(Math.random() * duration).toFixed(1)}s`);
  leaf.style.setProperty("--leaf-opacity", `${(0.55 + Math.random() * 0.35).toFixed(2)}`);
  leafFragment.append(leaf);
}
leafFallLayer.append(leafFragment);
const mapPins = document.querySelectorAll(".map-pin");
const locationDialog = document.querySelector("#location-dialog");
const escapeMenuButton = document.querySelector("#escape-menu");
const overlayDismiss = document.querySelector(".overlay-dismiss");
const placeTitle = document.querySelector("#place-title");
const placeDescription = document.querySelector("#place-description");
const placeMeta = document.querySelector("#place-meta");
const autumnMoodButton = document.querySelector("#autumn-mood-button");
const autumnMoodImage = document.querySelector("#autumn-mood-image");
const autumnMoodMessage = document.querySelector("#autumn-mood-message");
const autumnMoodImages = ["images/106-1.png", "images/106-4.png", "images/106-5.png"];
const autumnMoodMessages = ["images/107-1.png", "images/107-2.png", "images/107-3.png"];
const placeImage = document.querySelector("#place-image");
const placePhoto = document.querySelector(".place-photo");
const photoPrevious = document.querySelector("#photo-previous");
const photoNext = document.querySelector("#photo-next");
const photoCount = document.querySelector("#photo-count");
const photoCountCurrent = document.querySelector("#photo-count-current");
let activePin;
let currentPhotos = [];
let currentPhotoIndex = 0;
let selectedAutumnPhotoIndex = 0;
let paperGameStage = 1;
let paperGameMode = "cutting";
let paperGameCompleted = false;
let paperGameCartClickCount = 0;
let paperGameIntroTimer;
let paperGameCountdownInterval;
let paperGameSecondsLeft = 5;
const mapleMazeRows = [
  "L............",
  "LL...........",
  ".............",
  ".............",
  ".............",
  ".............",
  ".............",
  ".............",
  "............."
];
let mapleMazePlayer = { row: 6, column: 12 };
const mapleMazeCollected = new Set();
let mapleMazeWallPixels;
let mapleMazeRepeatTimer;
let mapleMazeSuccessTimer;
let mapleMazeLivesRemaining = 5;
let mapleMazeWallHitDirection;
let mapleMazeCompleted = false;
let completedCartMessageIndex = -1;
let gardenDecorationActive = false;
let gardenBallIntroTimer;
let gardenBallResultReady = false;
let selectedGardenDecoration = "autumn-tree";
const swanParade = document.querySelector(".swan-parade");
const swanTargets = Array.from(document.querySelectorAll(".swan-target"));
const swanBait = document.querySelector(".swan-bait");
const swanScore = document.querySelector("#swan-score");
const swanTime = document.querySelector("#swan-time");
const swanGameMessage = document.querySelector("#swan-game-message");
const swanGameIntro = document.querySelector("#swan-game-intro");
let swanGameActive = false;
let swanGameStarting = false;
let swanGameScore = 0;
let swanGameEndsAt = 0;
let swanGameTimer;
let swanMoveTimer;
let swanIntroTimer;
let swanVictoryTimer;

function chooseAutumnMoodImage(avoidCurrent = true) {
  const currentImage = autumnMoodImage.getAttribute("src");
  const availableImages = avoidCurrent
    ? autumnMoodImages.filter((image) => image !== currentImage)
    : autumnMoodImages;
  autumnMoodImage.src = availableImages[Math.floor(Math.random() * availableImages.length)];
  selectedAutumnPhotoIndex = Math.floor(Math.random() * Math.min(places.meadow.photos.length, 3));
}

function chooseAutumnMoodMessage() {
  const currentMessage = autumnMoodMessage.getAttribute("src");
  const availableMessages = autumnMoodMessages.filter((message) => message !== currentMessage);
  autumnMoodMessage.src = availableMessages[Math.floor(Math.random() * availableMessages.length)];
}

function renderMapleMaze() {
  const cells = [];
  mapleMazeRows.forEach((row, rowIndex) => {
    Array.from(row).forEach((value, columnIndex) => {
      const cell = document.createElement("div");
      cell.className = "maple-maze-cell";

      if (rowIndex === mapleMazePlayer.row && columnIndex === mapleMazePlayer.column) {
        const player = document.createElement("img");
        player.className = "maple-maze-player";
        player.src = "images/110-2.png";
        player.alt = "";
        cell.append(player);
      }
      cells.push(cell);
    });
  });
  mapleMazeGrid.replaceChildren(...cells);
  mapleMazeBallMarkers.forEach((marker) => {
    marker.classList.toggle("is-collected", mapleMazeCollected.has(marker.dataset.ballTarget));
  });
}

function cacheMapleMazeWallPixels() {
  const canvas = document.createElement("canvas");
  canvas.width = mapleMazeArt.naturalWidth;
  canvas.height = mapleMazeArt.naturalHeight;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    throw new Error("Unable to read the maple maze artwork for collision detection.");
  }
  context.drawImage(mapleMazeArt, 0, 0);
  mapleMazeWallPixels = context.getImageData(0, 0, canvas.width, canvas.height);
}

function isMapleMazeWallPixel(x, y) {
  const { data, width, height } = mapleMazeWallPixels;
  const pixelX = Math.max(0, Math.min(width - 1, Math.round(x)));
  const pixelY = Math.max(0, Math.min(height - 1, Math.round(y)));
  const offset = (pixelY * width + pixelX) * 4;
  const [red, green, blue, alpha] = data.subarray(offset, offset + 4);
  return alpha > 96 && red > 180 && green > 70 && blue < 100 && red - green > 40;
}

function mapleMazePathIsBlocked(fromRow, fromColumn, toRow, toColumn) {
  const width = mapleMazeWallPixels.width;
  const height = mapleMazeWallPixels.height;
  const startX = (fromColumn + 0.5) * width / 13;
  const startY = (fromRow + 0.5) * height / 9;
  const endX = (toColumn + 0.5) * width / 13;
  const endY = (toRow + 0.5) * height / 9;
  const steps = Math.ceil(Math.max(Math.abs(endX - startX), Math.abs(endY - startY)) / 3);

  for (let step = 0; step <= steps; step += 1) {
    const progress = step / steps;
    if (isMapleMazeWallPixel(
      startX + (endX - startX) * progress,
      startY + (endY - startY) * progress
    )) {
      return true;
    }
  }
  return false;
}

function updateMapleMazeLives() {
  renderSwanNumber(mapleMazeLivesNumber, mapleMazeLivesRemaining);
  mapleMazeLives.setAttribute("aria-label", `${mapleMazeLivesRemaining} lives remaining`);
}

function loseMapleMazeLife() {
  mapleMazeLivesRemaining -= 1;
  updateMapleMazeLives();
  if (mapleMazeLivesRemaining === 0) {
    clearInterval(mapleMazeRepeatTimer);
    mapleMazeWallHitDirection = undefined;
    mapleMaze.hidden = true;
    mapleMazeGameOver.hidden = false;
    mapleMazeRetry.focus();
  }
}

function moveMapleMaze(direction) {
  if (paperGameMode !== "maple-maze" || mapleMaze.hidden) return;
  const moves = {
    up: [-1, 0],
    down: [1, 0],
    left: [0, -1],
    right: [0, 1]
  };
  const move = moves[direction];
  if (!move) return;

  const nextRow = mapleMazePlayer.row + move[0];
  const nextColumn = mapleMazePlayer.column + move[1];
  const nextCell = mapleMazeRows[nextRow]?.[nextColumn];
  if (!nextCell) return;
  if (mapleMazePathIsBlocked(mapleMazePlayer.row, mapleMazePlayer.column, nextRow, nextColumn)) {
    if (mapleMazeWallHitDirection !== direction) {
      mapleMazeWallHitDirection = direction;
      loseMapleMazeLife();
    }
    return;
  }

  mapleMazeWallHitDirection = undefined;
  mapleMazePlayer = { row: nextRow, column: nextColumn };
  if (nextCell === "L") {
    mapleMazeCollected.add(`${nextRow},${nextColumn}`);
  }
  renderMapleMaze();

  if (mapleMazeCollected.size === 3) {
    mapleMazeCompleted = true;
    clearInterval(mapleMazeRepeatTimer);
    mapleMaze.hidden = true;
    mapleMazeFinish.hidden = false;
    mapleMazeFinish.focus();
    mapleMazeSuccessTimer = setTimeout(closePaperGame, 2200);
  }
}

async function startMapleMaze() {
  clearTimeout(mapleMazeSuccessTimer);
  mapleMazeInstructions.hidden = true;
  await mapleMazeArt.decode();
  if (paperGameOverlay.hidden || paperGameMode !== "maple-maze") return;
  if (!mapleMazeWallPixels) cacheMapleMazeWallPixels();
  mapleMazePlayer = { row: 6, column: 12 };
  mapleMazeWallHitDirection = undefined;
  mapleMazeCollected.clear();
  mapleMazeLivesRemaining = 5;
  updateMapleMazeLives();
  mapleMazeGameOver.hidden = true;
  mapleMazeFinish.hidden = true;
  renderMapleMaze();
  mapleMaze.hidden = false;
  mapleMazeControls.querySelector('[data-maze-direction="up"]').focus();
}

function startMapleGame() {
  clearTimeout(paperGameIntroTimer);
  clearInterval(paperGameCountdownInterval);
  clearTimeout(mapleMazeSuccessTimer);
  paperGameMode = "maple-maze";
  autumnMoodButton.disabled = false;
  autumnMoodMessage.classList.remove("is-final-message");
  autumnMoodMessage.src = "images/111.png";
  autumnMoodMessage.hidden = false;
  mapleGameEntry.hidden = true;
  paperGameOverlay.hidden = false;
  mapScreen.inert = true;
  paperGameCountdown.hidden = true;
  paperGameTimeout.hidden = true;
  paperGameStageButton.hidden = true;
  mapleMazeInstructions.hidden = true;
  mapleMaze.hidden = true;
  mapleMazeGameOver.hidden = true;
  mapleMazeFinish.hidden = true;
  paperGameIntro.hidden = false;
  paperGameClose.focus();
  paperGameIntroTimer = setTimeout(() => {
    paperGameIntro.hidden = true;
    mapleMazeInstructions.hidden = false;
    paperGameIntroTimer = setTimeout(() => {
      startMapleMaze();
    }, 2500);
  }, 2500);
}

function startGardenDecoration() {
  if (gardenBallResultReady) {
    startGardenMapDecoration();
    return;
  }
  clearTimeout(gardenBallIntroTimer);
  gardenBallGame.hidden = false;
  gardenBallIntro.hidden = false;
  gardenBallBoard.hidden = true;
  gardenBallFinish.hidden = true;
  gardenBallDrops.replaceChildren();
  gardenBallChoices.forEach((button, index) => {
    button.disabled = false;
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", `Choose ${gardenBallNames[index]}`);
  });
  gardenBallStampButton.disabled = false;
  gardenBallStampButton.setAttribute("aria-pressed", "false");
  gardenDecorationEntry.hidden = true;
  mapScreen.inert = true;
  gardenBallClose.focus();
  gardenBallIntroTimer = setTimeout(() => {
    gardenBallIntro.hidden = true;
    gardenBallBoard.hidden = false;
    gardenBallChoices[0].focus();
  }, 2500);
}

function startGardenMapDecoration() {
  gardenBallFinish.hidden = true;
  gardenBallGame.hidden = true;
  mapScreen.inert = false;
  gardenDecorationActive = true;
  gardenDecorationLayer.hidden = false;
  gardenDecorationLayer.classList.add("is-active");
  gardenDecorationTools.hidden = false;
  gardenDecorationEntry.hidden = true;
  const firstDecoration = gardenDecorationTools.querySelector('[data-garden-decoration="autumn-tree"]');
  firstDecoration.click();
  firstDecoration.focus();
}

function closeGardenBallGame() {
  clearTimeout(gardenBallIntroTimer);
  gardenBallGame.hidden = true;
  gardenBallIntro.hidden = true;
  gardenBallBoard.hidden = true;
  gardenBallFinish.hidden = true;
  mapScreen.inert = false;
  gardenDecorationEntry.hidden = false;
  gardenDecorationEntry.focus();
}

function finishGardenBallGame() {
  const maplePreview = gardenBallTarget.cloneNode(true);
  maplePreview.removeAttribute("id");
  maplePreview.removeAttribute("role");
  maplePreview.removeAttribute("aria-label");
  maplePreview.className = "garden-decoration-maple-preview";
  maplePreview.setAttribute("aria-hidden", "true");
  maplePreview.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));

  gardenBallResultReady = true;
  gardenDecorationEntry.replaceChildren(maplePreview);
  gardenDecorationEntry.setAttribute("aria-label", "Continue decorating your maple");
  gardenDecorationEntry.hidden = false;
  const messageLabel = "CART congratulates you: Congrats! It's a pretty maple!";
  autumnMoodMessage.src = "images/117-4-transparent.png";
  autumnMoodMessage.alt = messageLabel;
  autumnMoodMessage.classList.add("is-final-message");
  autumnMoodMessage.hidden = false;
  autumnMoodButton.setAttribute("aria-label", messageLabel);
  autumnMoodButton.title = messageLabel;
  completedCartMessageIndex = -1;
  gardenBallFinish.hidden = true;
  gardenBallGame.hidden = true;
  gardenBallIntro.hidden = true;
  gardenBallBoard.hidden = true;
  mapScreen.inert = false;
  gardenDecorationEntry.focus();
}

function dropGardenBall(button) {
  if (button.disabled) return;
  const ballIndex = Number(button.dataset.gardenBall);
  const effects = [
    { src: "images/116-6-arrows.png", className: "garden-ball-effect" },
    { src: "images/116-5-arrows.png", className: "garden-ball-effect" },
    { src: "images/116-3-ball.png", className: "garden-ball-dropped" }
  ];
  const effect = document.createElement("img");
  effect.className = effects[ballIndex].className;
  effect.src = effects[ballIndex].src;
  effect.alt = "";
  gardenBallDrops.append(effect);
  button.disabled = true;
  button.setAttribute("aria-pressed", "true");
  button.setAttribute("aria-label", `Placed ${gardenBallNames[ballIndex]}`);

  if (gardenBallChoices.every((choice) => choice.disabled)) {
    gardenBallChoices.forEach((button) => {
      button.disabled = true;
    });
    gardenBallBoard.hidden = true;
    gardenBallFinish.hidden = false;
    gardenBallFinishButton.focus();
    return;
  }
}

function addGardenGoodLuck() {
  if (gardenBallStampButton.disabled) return;
  const message = document.createElement("img");
  message.className = "garden-ball-good-luck";
  message.src = "images/116-7-good-luck.png";
  message.alt = "";
  gardenBallDrops.append(message);
  gardenBallStampButton.disabled = true;
  gardenBallStampButton.setAttribute("aria-pressed", "true");
}

function selectGardenDecoration(button) {
  selectedGardenDecoration = button.dataset.gardenDecoration;
  gardenDecorationTools.querySelectorAll("[data-garden-decoration]").forEach((option) => {
    option.setAttribute("aria-pressed", String(option === button));
  });
}

function placeGardenDecoration(event) {
  if (!gardenDecorationActive) return;
  const decoration = gardenDecorationItems[selectedGardenDecoration];
  const bounds = gardenDecorationLayer.getBoundingClientRect();
  const image = document.createElement("img");
  image.className = "garden-decoration-placement";
  image.src = decoration.src;
  image.alt = `${decoration.label} decoration`;
  image.style.left = `${((event.clientX - bounds.left) / bounds.width) * 100}%`;
  image.style.top = `${((event.clientY - bounds.top) / bounds.height) * 100}%`;
  image.style.width = decoration.width;
  image.dataset.gardenDecoration = selectedGardenDecoration;
  gardenDecorationLayer.append(image);
}

function finishGardenDecoration() {
  gardenDecorationActive = false;
  gardenDecorationLayer.classList.remove("is-active");
  gardenDecorationTools.hidden = true;
  gardenDecorationEntry.hidden = false;
  gardenDecorationEntry.focus();
}

function showPaperGameStage() {
  paperGameStageImage.src = `images/109-${paperGameStage}.png`;
  paperGameStageImage.alt = `Paper-cutting stage ${paperGameStage} of 4`;
  paperGameStageButton.setAttribute("aria-label", paperGameStage === 4
    ? "Finish paper-cutting game"
    : "Continue paper-cutting game");
  paperGameStageButton.hidden = false;
}

function closePaperGame() {
  clearTimeout(paperGameIntroTimer);
  clearInterval(paperGameCountdownInterval);
  clearTimeout(mapleMazeSuccessTimer);
  clearInterval(mapleMazeRepeatTimer);
  const closingMapleGame = paperGameMode === "maple-maze";
  paperGameOverlay.hidden = true;
  paperGameCountdown.hidden = true;
  paperGameIntro.hidden = true;
  paperGameStageButton.hidden = true;
  paperGameTimeout.hidden = true;
  mapleMazeInstructions.hidden = true;
  mapleMaze.hidden = true;
  mapleMazeGameOver.hidden = true;
  mapleMazeFinish.hidden = true;
  mapScreen.inert = false;
  if (closingMapleGame) {
    if (mapleMazeCompleted) {
      mapleGameEntry.hidden = true;
      autumnMoodMessage.src = "images/113-1-transparent.png";
      autumnMoodMessage.alt = "CART says: Quite a journey! Decorate it, make it garden.";
      autumnMoodMessage.classList.add("is-final-message");
      autumnMoodMessage.hidden = false;
      autumnMoodButton.setAttribute("aria-label", "CART: Quite a journey! Decorate it, make it garden.");
      autumnMoodButton.title = "CART: Quite a journey! Decorate it, make it garden.";
      completedCartMessageIndex = -1;
      gardenDecorationEntry.hidden = false;
      gardenDecorationEntry.focus();
    } else {
      mapleGameEntry.hidden = false;
      mapleGameEntry.focus();
    }
    return;
  }

  paperGameEntryImage.src = paperGameCompleted ? "images/109-4-transparent.png" : "images/109-5.png";
  paperGameEntry.hidden = false;
  if (paperGameCompleted) {
    autumnMoodMessage.src = "images/111.png";
    autumnMoodMessage.hidden = false;
    mapleGameEntry.hidden = false;
    mapleGameEntry.focus();
    return;
  }
  paperGameEntry.focus();
}

function updatePaperGameCountdown() {
  renderSwanNumber(paperGameCountdownNumber, paperGameSecondsLeft);
  paperGameCountdown.setAttribute("aria-label", `${paperGameSecondsLeft} seconds remaining`);
}

function timeoutPaperGame() {
  clearInterval(paperGameCountdownInterval);
  paperGameCountdown.hidden = true;
  paperGameStageButton.hidden = true;
  paperGameTimeout.hidden = false;
  paperGameRetry.focus();
}

function startPaperGameCountdown() {
  clearInterval(paperGameCountdownInterval);
  paperGameSecondsLeft = 5;
  updatePaperGameCountdown();
  paperGameCountdown.hidden = false;
  paperGameCountdownInterval = setInterval(() => {
    paperGameSecondsLeft -= 1;
    if (paperGameSecondsLeft === 0) {
      timeoutPaperGame();
      return;
    }
    updatePaperGameCountdown();
  }, 1000);
}

function startPaperGame() {
  clearTimeout(paperGameIntroTimer);
  clearInterval(paperGameCountdownInterval);
  paperGameMode = "cutting";
  paperGameStage = 1;
  paperGameEntry.hidden = true;
  paperGameOverlay.hidden = false;
  mapScreen.inert = true;
  paperGameCountdown.hidden = true;
  paperGameIntro.hidden = false;
  paperGameStageButton.hidden = true;
  paperGameTimeout.hidden = true;
  mapleMazeInstructions.hidden = true;
  mapleMaze.hidden = true;
  mapleMazeGameOver.hidden = true;
  mapleMazeFinish.hidden = true;
  paperGameClose.focus();
  paperGameIntroTimer = setTimeout(() => {
    paperGameIntro.hidden = true;
    showPaperGameStage();
    startPaperGameCountdown();
  }, 2500);
}

function advancePaperGame() {
  if (paperGameStage < 4) {
    paperGameStage += 1;
    showPaperGameStage();
    return;
  }

  clearInterval(paperGameCountdownInterval);
  paperGameCountdown.hidden = true;
  paperGameCompleted = true;
  closePaperGame();
}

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
  stopSwanGame();
  activePin = pin;

  mapPins.forEach((mapPin) => {
    const isActive = mapPin === pin;
    mapPin.classList.toggle("is-active", isActive);
  });

  if (place.titleImage) {
    const titleImage = document.createElement("img");
    titleImage.className = "place-title-image";
    titleImage.classList.toggle("place-title-image-large", place.titleImageLarge === true);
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
  if (pin.dataset.place === "entrance") {
    placePhoto.classList.remove("tree-bench-photo-active");
    void placePhoto.offsetWidth;
    placePhoto.classList.add("tree-bench-photo-active");
  } else {
    placePhoto.classList.remove("tree-bench-photo-active");
  }
  currentPhotos = place.photos || [{
    image: place.image,
    alt: place.alt
  }];
  showPhoto(pin.dataset.place === "meadow" ? selectedAutumnPhotoIndex : 0);
  configurePlaceSounds(place);
  locationDialog.classList.add("floating-details");
  locationDialog.classList.toggle("tree-bench-active", pin.dataset.place === "entrance");
  locationDialog.classList.toggle("autumn-tree-active", pin.dataset.place === "meadow");
  locationDialog.classList.toggle("entrance-active", pin.dataset.place === "entrance-four");
  locationDialog.classList.toggle("swan-parade-active", pin.dataset.place === "oak");
  locationDialog.classList.toggle("pond-swans-active", pin.dataset.place === "oak");
  locationDialog.hidden = false;
  locationDialog.setAttribute("aria-hidden", "false");
  mapScreen.inert = true;
  escapeMenuButton.focus();
}

mapWorld.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  if (gardenDecorationActive || mapleMazeCompleted) return;
  if (event.target.closest(
    ".map-pin, #autumn-mood-button, #paper-game-entry, #maple-game-entry, #garden-decoration-entry, #garden-decoration-tools"
  )) return;
  paperGameCartClickCount = 0;
  autumnMoodMessage.hidden = true;
});
gardenDecorationLayer.addEventListener("click", placeGardenDecoration);
gardenDecorationTools.querySelectorAll("[data-garden-decoration]").forEach((button) => {
  button.addEventListener("click", () => selectGardenDecoration(button));
});
gardenBallChoices.forEach((button) => {
  button.addEventListener("click", () => dropGardenBall(button));
});
gardenBallStampButton.addEventListener("click", addGardenGoodLuck);
gardenBallClose.addEventListener("click", closeGardenBallGame);

function startMapleMazeControl(event) {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-maze-direction]");
  if (!(button instanceof HTMLButtonElement)) return;
  event.preventDefault();
  button.setPointerCapture(event.pointerId);
  clearInterval(mapleMazeRepeatTimer);
  const direction = button.dataset.mazeDirection;
  moveMapleMaze(direction);
  mapleMazeRepeatTimer = setInterval(() => moveMapleMaze(direction), 180);
}

function stopMapleMazeControl() {
  clearInterval(mapleMazeRepeatTimer);
  mapleMazeWallHitDirection = undefined;
}

mapleMazeControls.addEventListener("pointerdown", startMapleMazeControl);
mapleMazeControls.addEventListener("pointerup", stopMapleMazeControl);
mapleMazeControls.addEventListener("pointercancel", stopMapleMazeControl);
mapleMazeControls.addEventListener("lostpointercapture", stopMapleMazeControl);
window.addEventListener("keyup", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)) {
    mapleMazeWallHitDirection = undefined;
  }
});
mapleMazeControls.addEventListener("click", (event) => {
  if (event.detail !== 0 || !(event.target instanceof Element)) return;
  const button = event.target.closest("[data-maze-direction]");
  if (button instanceof HTMLButtonElement) moveMapleMaze(button.dataset.mazeDirection);
});

mapPins.forEach((pin) => pin.addEventListener("click", () => showPlace(pin)));
photoPrevious.addEventListener("click", () => showPhoto(currentPhotoIndex - 1));
photoNext.addEventListener("click", () => showPhoto(currentPhotoIndex + 1));
autumnMoodButton.addEventListener("click", () => {
  chooseAutumnMoodImage();
  if (gardenBallResultReady) {
    chooseAutumnMoodMessage();
    const messageIndex = autumnMoodMessages.indexOf(autumnMoodMessage.getAttribute("src"));
    const messageLabel = `CART's original message ${messageIndex + 1} of ${autumnMoodMessages.length}`;
    autumnMoodMessage.alt = messageLabel;
    autumnMoodMessage.hidden = false;
    autumnMoodButton.setAttribute("aria-label", messageLabel);
    autumnMoodButton.title = messageLabel;
    return;
  }

  if (mapleMazeCompleted) {
    completedCartMessageIndex = (completedCartMessageIndex + 1) % autumnMoodMessages.length;
    const messageIndex = completedCartMessageIndex;
    const messageLabel = `CART's original message ${messageIndex + 1} of ${autumnMoodMessages.length}`;
    autumnMoodMessage.src = autumnMoodMessages[messageIndex];
    autumnMoodMessage.alt = messageLabel;
    autumnMoodMessage.hidden = false;
    autumnMoodButton.setAttribute("aria-label", messageLabel);
    autumnMoodButton.title = messageLabel;
    return;
  }

  if (autumnMoodMessage.hidden) {
    autumnMoodMessage.src = autumnMoodMessages[0];
    autumnMoodMessage.hidden = false;
  } else {
    chooseAutumnMoodMessage();
  }

  paperGameCartClickCount += 1;
  if (paperGameCartClickCount === 3) {
    paperGameCartClickCount = 0;
    paperGameEntryImage.src = paperGameCompleted ? "images/109-4-transparent.png" : "images/109-5.png";
    paperGameEntry.hidden = false;
  }
});
paperGameEntry.addEventListener("click", startPaperGame);
mapleGameEntry.addEventListener("click", startMapleGame);
gardenDecorationEntry.addEventListener("click", startGardenDecoration);
gardenDecorationDone.addEventListener("click", finishGardenDecoration);
gardenBallFinishButton.addEventListener("click", finishGardenBallGame);
paperGameStageButton.addEventListener("click", advancePaperGame);
paperGameRetry.addEventListener("click", startPaperGame);
mapleMazeRetry.addEventListener("click", startMapleMaze);
paperGameClose.addEventListener("click", closePaperGame);
chooseAutumnMoodImage(false);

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
  if (earnedVictory) {
    swanGameMessage.textContent = "Amazing swan spotting!";
    swanParade.classList.add("victory-active");
    swanVictoryTimer = setTimeout(stopSwanGame, 2400);
  }
}

function startSwanGame() {
  if (swanGameActive || swanGameStarting) return;

  clearInterval(swanGameTimer);
  clearTimeout(swanMoveTimer);
  clearTimeout(swanIntroTimer);
  clearTimeout(swanVictoryTimer);
  swanGameScore = 0;
  renderSwanNumber(swanScore, 0);
  renderSwanNumber(swanTime, 10);
  swanGameMessage.textContent = "";
  swanGameStarting = true;
  swanGameIntro.hidden = false;
  swanParade.classList.remove("game-running", "victory-active");
  swanParade.classList.add("game-intro");
  swanIntroTimer = setTimeout(beginSwanGame, 2500);
}

function beginSwanGame() {
  if (!swanGameStarting || locationDialog.hidden) return;

  swanGameStarting = false;
  swanGameIntro.hidden = true;
  swanParade.classList.remove("game-intro");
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
  swanGameStarting = false;
  clearInterval(swanGameTimer);
  clearTimeout(swanMoveTimer);
  clearTimeout(swanIntroTimer);
  clearTimeout(swanVictoryTimer);
  swanGameIntro.hidden = true;
  swanParade.classList.remove("game-intro", "game-running", "victory-active");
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

function closeLocation() {
  if (locationDialog.hidden) return;
  stopSwanGame();
  locationDialog.hidden = true;
  locationDialog.setAttribute("aria-hidden", "true");
  locationDialog.classList.remove("tree-bench-active");
  locationDialog.classList.remove("swan-parade-active");
  locationDialog.classList.remove("pond-swans-active");
  mapScreen.inert = false;
  stopPlayback();
  activePin?.focus();
}

escapeMenuButton.addEventListener("click", closeLocation);
overlayDismiss.addEventListener("click", closeLocation);
window.addEventListener("keydown", (event) => {
  if (!gardenBallGame.hidden) {
    if (event.key === "Escape") closeGardenBallGame();
    return;
  }
  if (!paperGameOverlay.hidden) {
    if (event.key === "Escape") closePaperGame();
    if (paperGameMode === "maple-maze" && !mapleMaze.hidden) {
      const directionByKey = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        w: "up",
        s: "down",
        a: "left",
        d: "right"
      };
      const direction = directionByKey[event.key] || directionByKey[event.key.toLowerCase()];
      if (direction) {
        event.preventDefault();
        moveMapleMaze(direction);
      }
    }
    return;
  }
  if (locationDialog.hidden) return;
  if (event.key === "Escape") closeLocation();
  if (event.key === "ArrowLeft") showPhoto(currentPhotoIndex - 1);
  if (event.key === "ArrowRight") showPhoto(currentPhotoIndex + 1);
});

const soundToggle = document.querySelector("#sound-toggle");
const soundToggleIcon = soundToggle.querySelector(".play-icon");
const soundAudio = new Audio();

soundAudio.preload = "none";
soundAudio.volume = 0.35;

let audioContext;
let noiseSource;
let noiseGain;
let isPlaying = false;
let selectedSoundSource;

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
  if (audioContext) audioContext.close();
});
