function createConfetti() {
  const confetti = document.createElement("div");
  confetti.classList.add("confetti");

  confetti.style.left = Math.random() * 100 + "vw";
  confetti.style.background =
    `hsl(${Math.random() * 360}, 100%, 50%)`;
  confetti.style.animationDuration =
    (3 + Math.random() * 3) + "s";

  document.getElementById("confetti").appendChild(confetti);

  setTimeout(() => confetti.remove(), 6000);
}

// start confetti automatically
setInterval(createConfetti, 150);

function closeWin() {
  document.querySelector(".win-screen").style.display = "none";
}
