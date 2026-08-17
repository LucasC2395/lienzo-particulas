const canvas = document.getElementById("lienzo");
const ctx = canvas.getContext("2d");

const NUM_PARTICULAS = 120;
const RADIO_MAX = 2.5;
const VELOCIDAD_MAX = 0.4;

let particulas = [];

function redimensionar() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function crearParticula() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * VELOCIDAD_MAX * 2,
    vy: (Math.random() - 0.5) * VELOCIDAD_MAX * 2,
    radio: Math.random() * RADIO_MAX + 0.5,
  };
}

function inicializarParticulas() {
  particulas = Array.from({ length: NUM_PARTICULAS }, crearParticula);
}

function actualizarParticula(p) {
  p.x += p.vx;
  p.y += p.vy;

  if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
  if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
}

function dibujarParticula(p) {
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
  ctx.fill();
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of particulas) {
    actualizarParticula(p);
    dibujarParticula(p);
  }

  requestAnimationFrame(animar);
}

function dibujarEstatico() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particulas) {
    dibujarParticula(p);
  }
}

window.addEventListener("resize", redimensionar);

redimensionar();
inicializarParticulas();

const prefiereMenosMovimiento = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (prefiereMenosMovimiento) {
  dibujarEstatico();
} else {
  animar();
}
