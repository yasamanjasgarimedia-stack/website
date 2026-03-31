
const dots = document.querySelectorAll('.status-dot');
setInterval(() => {
  if (!dots.length) return;
  const randomDot = dots[Math.floor(Math.random() * dots.length)];
  const isCompleted = randomDot.dataset.completed === 'true';
  if (!isCompleted) {
    randomDot.style.opacity = Math.random() > 0.5 ? '0.5' : '1';
  }
}, 500);
