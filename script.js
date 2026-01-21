
    let seconds = 0;
    let minutes = 0;
    let hours = 0;
    let timer = null;

    const timeEl = document.getElementById("time");
    const startBtn = document.getElementById("start");
    const stopBtn = document.getElementById("stop");

    function updateTime() {
      seconds++;

      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }

      if (minutes === 60) {
        minutes = 0;
        hours++;
      }

      timeEl.innerText =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}`;
    }

    startBtn.addEventListener("click", () => {
      if (!timer) {
        timer = setInterval(updateTime, 1000);
      }
    });

    stopBtn.addEventListener("click", () => {
      clearInterval(timer);
      timer = null;
    });
