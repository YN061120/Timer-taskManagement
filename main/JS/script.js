// grab elements (once)
const sessionInput = document.getElementById('sessionTime');
const countdown = document.getElementById('countDown');
const resetBtn = document.getElementById('reset');

let time = 0; // seconds
let intervalId = null;

function starting() {
  const minutes = sessionInput ? Number(sessionInput.value) : NaN;
  if (!Number.isFinite(minutes) || minutes <= 0) { // checkings
    alert('Please enter a valid session time (minutes)');
    return;
  }

  // initialize seconds
  time = Math.floor(minutes) * 60;

  // clear existing interval if any
  if (intervalId) {
    clearInterval(intervalId);
  }

  // show immediately and start ticking
  update_count_down();
  intervalId = setInterval(update_count_down, 1000);
}

function update_count_down() {
  if (!countdown) return;

  if (time <= 0) {
    // stop and show 00:00
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    countdown.innerHTML = '00:00';  
    // notify user once when the timer reaches zero
    alert("The Session Has Ended!\nGreat Job\nKeep going");
    return;
  }

  const mins = Math.floor(time / 60);
  const secs = time % 60;
  const s = secs < 10 ? '0' + secs : secs;
  countdown.innerHTML = `${mins}:${s}`;

  time--;
}

// Reset button handler
if (resetBtn) {
  resetBtn.addEventListener('click', function () {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    time = 0;
    if (countdown) countdown.innerHTML = '00:00';
    if (sessionInput) sessionInput.value = '';
  });
}
let value = 1;
// sessions handling
