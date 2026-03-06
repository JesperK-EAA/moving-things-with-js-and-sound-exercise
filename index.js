// Your code here
const dodger = document.getElementById("dodger");

const movementAudio = document.getElementById("movementSound");
const gameoverAudio = document.getElementById("gameoverSound");

const pointList = document.querySelectorAll(".point");

/* Create points */
pointList.forEach((point) => {
  point.style.left = `${Math.floor(Math.random() * 300)}px`;
  point.style.bottom = `${Math.floor(Math.random() * 300)}px`;
});

/* Help to check pos (NOT IN UES ONLY TEST) */
function checkPos() {
  console.log(dodger.style.left);
  console.log(dodger.style.bottom);
}

/* Movement left */
function moveDodgerLeft() {
  const leftNumbers = dodger.style.left.replace("px", "");
  const left = parseInt(leftNumbers, 10);

  if (left > 0) {
    dodger.style.left = `${left - 1}px`;
  }

  if (dodger.style.left === "1px") {
    gameoverReset();
  }
}

/* Movement right */
function moveDodgerRight() {
  const rightNumbers = dodger.style.left.replace("px", "");
  const right = parseInt(rightNumbers, 10);

  if (right > 0) {
    dodger.style.left = `${right + 1}px`;
  }

  if (dodger.style.left === "360px") {
    gameoverReset();
  }
}

/* Movement up */
function moveDodgerUp() {
  const bottomNumbers = dodger.style.bottom.replace("px", "");
  const bottom = parseInt(bottomNumbers);

  if (bottom > 0) {
    dodger.style.bottom = `${bottom + 1}px`;
  }

  if (dodger.style.bottom === "380px") {
    gameoverReset();
  }
}

/* Movement down */
function moveDodgerDown() {
  const bottomNumbers = dodger.style.bottom.replace("px", "");
  const bottom = parseInt(bottomNumbers);

  if (bottom > 0) {
    dodger.style.bottom = `${bottom - 1}px`;
  }
  if (dodger.style.bottom === "1px") {
    gameoverReset();
  }
}

/* Play move sound */
function playSoundOnMovement() {
  movementAudio.currentTime = 0;
  movementAudio.play();
}

/* Game sound */
function gameoverSound() {
  gameoverAudio.currentTime = 0;
  gameoverAudio.play();
}

/* Game reset */
function gameoverReset() {
  gameoverSound();
  dodger.style.left = "200px";
  dodger.style.bottom = "200px";
}

//can remove but only if px perfext the same location 
function PlayerGetPoint() {
  pointList.forEach((point) => {
    if (
      dodger.style.left == point.style.left &&
      dodger.style.bottom == point.style.bottom
    ) {
      console.log("should remove the element");
      point.remove();
    }
  });
}

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") {
    moveDodgerLeft();
    playSoundOnMovement();
    PlayerGetPoint();
  }

  if (e.key === "ArrowRight") {
    moveDodgerRight();
    playSoundOnMovement();
    PlayerGetPoint();
  }

  if (e.key === "ArrowUp") {
    moveDodgerUp();
    playSoundOnMovement();
    PlayerGetPoint();
  }

  if (e.key === "ArrowDown") {
    moveDodgerDown();
    playSoundOnMovement();
    PlayerGetPoint();
  }
});
