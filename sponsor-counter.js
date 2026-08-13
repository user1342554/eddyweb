const counter = document.querySelector(".reach-counter");

if (counter) {
  const target = Number(counter.dataset.target);
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const formatCounter = (value) =>
    `≈ ${value.toFixed(2).replace(".", ",")} mio.`;

  if (reduceMotion) {
    counter.textContent = formatCounter(target);
  } else {
    const duration = 1600;
    let startTime;

    const countUp = (time) => {
      startTime ??= time;
      const progress = Math.min((time - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 4);

      counter.textContent = formatCounter(target * easedProgress);

      if (progress < 1) {
        requestAnimationFrame(countUp);
      } else {
        counter.textContent = formatCounter(target);
        counter.classList.add("is-complete");
      }
    };

    requestAnimationFrame(countUp);
  }
}
