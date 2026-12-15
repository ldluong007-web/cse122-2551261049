const hourTens = document.getElementById("hour-tens");
const hourUnits = document.getElementById("hour-units");
const minuteTens = document.getElementById("minute-tens");
const minuteUnits = document.getElementById("minute-units");
const secondTens = document.getElementById("second-tens");
const secondUnits = document.getElementById("second-units");
const greeting = document.getElementById("greeting");
const colons = document.querySelectorAll(".colon");

function updateGreeting(hour) {
  if (hour < 12) {
    greeting.textContent = "Chào buổi sáng";
  } else if (hour < 18) {
    greeting.textContent = "Chào buổi chiều";
  } else {
    greeting.textContent = "Chào buổi tối";
  }
}

function setDigit(image, value) {
  image.src = "images/" + String(value).padStart(2, "0") + ".gif";
  image.alt = String(value);
}

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  setDigit(hourTens, Math.floor(hours / 10));
  setDigit(hourUnits, hours % 10);
  setDigit(minuteTens, Math.floor(minutes / 10));
  setDigit(minuteUnits, minutes % 10);
  setDigit(secondTens, Math.floor(seconds / 10));
  setDigit(secondUnits, seconds % 10);

  updateGreeting(hours);

  colons.forEach(function (colon) {
    colon.classList.toggle("hidden", seconds % 2 === 1);
  });
}

updateClock();
setInterval(updateClock, 1000);
