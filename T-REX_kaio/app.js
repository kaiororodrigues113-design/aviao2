const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const audioGameOver = document.getElementById("audioGameOver");

function jump() {
  if (!dino.classList.contains("jump")) {
    dino.classList.add("jump");
    setTimeout(() => dino.classList.remove("jump"), 1000);
  }
}

document.addEventListener("keydown", jump);

function startGame() {
  cactus.style.display = "block";
  cactus.style.animation = "cactusMove 1.5s infinite linear";
  checkCollision = setInterval(collisionLoop, 10);
}

function stopGame() {
  cactus.style.animation = "none";
  cactus.style.display = "none";
  clearInterval(checkCollision);
}

function collisionLoop() {
  const dinoRect = dino.getBoundingClientRect();
  const cactusRect = cactus.getBoundingClientRect();

  const overlap = !(
    dinoRect.top > cactusRect.bottom ||
    dinoRect.bottom < cactusRect.top ||
    dinoRect.right < cactusRect.left ||
    dinoRect.left > cactusRect.right
  );

  if (overlap) {
    audioGameOver.currentTime = 0;
    audioGameOver.play();

    stopGame();

    const msg = document.createElement("div");
    msg.textContent = "Você derrubou as torres!";
    msg.style.position = "absolute";
    msg.style.top = "50%";
    msg.style.left = "50%";
    msg.style.transform = "translate(-50%, -50%)";
    msg.style.fontSize = "32px";
    msg.style.color = "red";
    document.body.appendChild(msg);

    setTimeout(() => {
      msg.remove();
      startGame();
    }, 2000);
  }
}

let checkCollision;
startGame();

 