const canvas = document.getElementById("estrelas");
const ctx = canvas.getContext("2d");
let estrelas = [];

function ajustarTamanho() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
ajustarTamanho();
window.addEventListener("resize", ajustarTamanho);

for (let i = 0; i < 200; i++) {
  estrelas.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    raio: Math.random() * 1.5,
    velocidade: Math.random() * 0.5,
  });
}

function desenharEstrelas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fff";
  estrelas.forEach(estrela => {
    ctx.beginPath();
    ctx.arc(estrela.x, estrela.y, estrela.raio, 0, Math.PI * 2);
    ctx.fill();
  });
}

function animar() {
  estrelas.forEach(estrela => {
    estrela.y += estrela.velocidade;
    if (estrela.y > canvas.height) estrela.y = 0;
  });
  desenharEstrelas();
  requestAnimationFrame(animar);
}
animar();


const botao = document.getElementById("botao");
botao.addEventListener("click", () => {
  document.body.classList.toggle("ativo");
  botao.textContent = document.body.classList.contains("ativo")
    ? "Desativar luz estelar 🌑"
    : "Ativar luz estelar ✨";
});
