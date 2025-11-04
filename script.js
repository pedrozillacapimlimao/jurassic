// ===== Menu responsivo =====
const btnMenu = document.getElementById('btn-menu');
const menu = document.querySelector('nav ul');

btnMenu.addEventListener('click', () => {
  menu.classList.toggle('show');
});

// ===== Som de rugido =====
const roar = document.getElementById('roar');
const logo = document.getElementById('logo');

logo.addEventListener('click', () => {
  roar.currentTime = 0;
  roar.play();
  logo.style.transform = 'scale(1.2)';
  setTimeout(() => logo.style.transform = 'scale(1)', 400);
});

// ===== Efeito Modo Caos =====
const chaosBtn = document.getElementById('chaosBtn');
const overlay = document.querySelector('.overlay');

chaosBtn.addEventListener('click', () => {
  let i = 0;
  const interval = setInterval(() => {
    overlay.style.background = `rgba(255,255,255,${Math.random() * 0.6})`;
    setTimeout(() => overlay.style.background = 'rgba(255,255,255,0)', 100);
    i++;
    if (i > 10) clearInterval(interval);
  }, 200);

  document.body.style.backgroundImage = "url('imagens/fundo_caos.jpg')";
});