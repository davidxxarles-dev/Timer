// Set your target event date here
const eventDate = new Date("2025-12-23T00:00:00").getTime();

function updateTimer() {
  const now = new Date().getTime();
  const timeLeft = eventDate - now;

  if (timeLeft <= 0) {
    document.getElementById("timer").innerHTML = "<h2>🎉 The event has started!</h2>";
    return; // stop updating once event is reached
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = days.toString().padStart(2, "0");
  document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
  document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
  document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
}

// Loop with requestAnimationFrame
let lastUpdate = 0;
function loop(timestamp) {
  if (timestamp - lastUpdate >= 1000) {
    // update once per second
    updateTimer();
    lastUpdate = timestamp;
  }
  requestAnimationFrame(loop);
}

// Start the loop
requestAnimationFrame(loop);
