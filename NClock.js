function updateClock() {

  let now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();


  let hourDeg = (hours % 12) * 30 + minutes * 0.5;
  
  let minuteDeg = minutes * 6;
  let secondDeg = seconds * 6;

  document.getElementById("hour").style.transform =
    `translateX(-50%) rotate(${hourDeg}deg)`;

  document.getElementById("minute").style.transform =
    `translateX(-50%) rotate(${minuteDeg}deg)`;

  document.getElementById("second").style.transform =
    `translateX(-50%) rotate(${secondDeg}deg)`;

  // Digital Clock
  let h = hours.toString().padStart(2,'0');
  let m = minutes.toString().padStart(2,'0');
  let s = seconds.toString().padStart(2,'0');

  document.getElementById("digitalClock").innerText = `${h} : ${m} : ${s}`;
}

setInterval(updateClock,1000);
updateClock();

