let diplay = document.getElementById("display");

function getClock() {
  let d = new Date();
  let hours = d.getHours();
  let minutes = d.getMinutes();
  let seconds = d.getSeconds();

  //   check for am and pm
  let ampm = hours >= 12 ? "PM" : "AM";

  //    chnage standard time to indian time
  hours = hours % 12;
  if (hours == 0) {
    hours = 12;
  }

  //cehcking the length and adding zeros
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");

  display.textContent = hours + ":" + minutes + ":" + seconds + " " + ampm;
}

setInterval(getClock, 1000);
