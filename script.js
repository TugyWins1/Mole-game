const moles = document.querySelectorAll(".mole");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const gameOverScreen = document.getElementById("gameOverScreen");
const finalScore = document.getElementById("finalScore");

let score = 0;
let timeLeft = 30;
let gameInterval;
let moleInterval;
let jumpscareTriggered = false;

function updateScore() {
  score++;
  scoreDisplay.textContent = score;

  if (score === 10 && !jumpscareTriggered) {
    jumpscareTriggered = true;
    showJumpscare();
  }
}

moles.forEach((mole) => {
  mole.addEventListener("click", () => {
    if (mole.style.opacity !== "0") {
      updateScore();

      
      const deathImages = [
        "./images/Mole dead.png",
        "./images/Mdead1.png",
        "./images/Mdead2.png",
        "./images/Mdead3.png",
      ];
      const randomDeathImage =
        deathImages[Math.floor(Math.random() * deathImages.length)];


      mole.style.backgroundImage = `url('${randomDeathImage}')`;
      mole.style.opacity = "0";

      setTimeout(() => {

        mole.style.backgroundImage = "url('./images/Mole.png')";
        mole.style.opacity = "1";
      }, 10000);
    }
  });

});

function popUpRandomMole() {
  const index = Math.floor(Math.random() * moles.length);
  const mole = moles[index];

  mole.style.opacity = "1";

  setTimeout(() => {
    mole.style.opacity = "0";
  }, 2000);
}

function startGame() {
  moleInterval = setInterval(popUpRandomMole, 800);
  gameInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(moleInterval);
      clearInterval(gameInterval);
      endGame();
    }
  }, 1000);
}

function endGame() {
  finalScore.textContent = score;
  gameOverScreen.style.display = "flex";
}

function restartGame() {
  score = 0;
  timeLeft = 30;
  jumpscareTriggered = false;
  scoreDisplay.textContent = score;
  timerDisplay.textContent = timeLeft;
  gameOverScreen.style.display = "none";

  startGame();
}

function showJumpscare() {
  const jumpscare = document.createElement("img");
  jumpscare.src = "./images/Mole dead.png";
  jumpscare.style.position = "fixed";
  jumpscare.style.top = "0";
  jumpscare.style.left = "0";
  jumpscare.style.width = "100vw";
  jumpscare.style.height = "100vh";
  jumpscare.style.zIndex = "9999";
  jumpscare.style.objectFit = "cover";
  jumpscare.style.animation = "shake 0.5s infinite";
  document.body.appendChild(jumpscare);

  const scream = new Audio("./audio/F.mp3");
  scream.play();

  setTimeout(() => {
    document.body.removeChild(jumpscare);
  }, 1000);
}

scoreDisplay.textContent = score;
timerDisplay.textContent = timeLeft;
startGame();
