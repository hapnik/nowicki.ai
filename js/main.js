// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal sections on scroll
const revealEls = document.querySelectorAll(".section, .pillars");
revealEls.forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
  { threshold: 0.12 }
);
revealEls.forEach((el) => io.observe(el));

// Particle wave background (inspired by the LinkedIn banner)
(() => {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dpr, t = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = innerWidth * dpr;
    h = canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + "px";
    canvas.style.height = innerHeight + "px";
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const cols = 90, rows = 14;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c / (cols - 1)) * w;
        const p = c / cols;
        const y =
          h * 0.72 +
          Math.sin(p * 6 + t + r * 0.35) * h * 0.06 +
          Math.cos(p * 3 - t * 0.6) * h * 0.04 +
          r * 9 * dpr;
        const hue = 270 - p * 80; // violet -> cyan
        const alpha = 0.55 - r * 0.035;
        ctx.fillStyle = `hsla(${hue}, 95%, 65%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.3 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (!reduce) {
      t += 0.012;
      requestAnimationFrame(draw);
    }
  }

  addEventListener("resize", resize);
  resize();
  draw();
})();
