/* crystal.js — generated PNG gem with floating + tilt effect */
(function () {
  const holder = document.getElementById('crystal-holder');
  if (!holder) return;

  // Стили для контейнера и изображения
  const style = document.createElement('style');
  style.textContent = `
    #crystal-holder{
      position:relative;
      width:100%;
      max-width:460px;
      height:380px;
      margin:0 auto;
      overflow:hidden;
      border-radius:14px;
      border:1px solid var(--line,rgba(212,175,55,.25));
      background:radial-gradient(circle at 50% 45%,rgba(194,24,58,.18),rgba(11,11,15,.6) 70%);
      display:flex;
      align-items:center;
      justify-content:center;
    }
    #crystal-holder .gem-img{
      width:72%;
      max-width:320px;
      height:auto;
      display:block;
      filter:drop-shadow(0 0 28px rgba(194,24,58,.55)) drop-shadow(0 0 60px rgba(212,175,55,.25));
      animation:gemFloat 4.2s ease-in-out infinite;
      transform-style:preserve-3d;
      will-change:transform;
      user-select:none;
      pointer-events:none;
    }
    @keyframes gemFloat{
      0%,100%{transform:translateY(0) rotateZ(0deg)}
      50%{transform:translateY(-12px) rotateZ(1.5deg)}
    }
    #crystal-holder .gem-glow{
      position:absolute;
      width:60%;
      aspect-ratio:1/1;
      border-radius:50%;
      background:radial-gradient(circle,rgba(212,175,55,.28),transparent 65%);
      filter:blur(18px);
      animation:glowPulse 3.6s ease-in-out infinite;
      pointer-events:none;
    }
    @keyframes glowPulse{
      0%,100%{opacity:.55;transform:scale(1)}
      50%{opacity:.95;transform:scale(1.12)}
    }
  `;
  document.head.appendChild(style);

  // Разметка: свечение + картинка
  holder.innerHTML = `
    <div class="gem-glow"></div>
    <img class="gem-img" src="bix_logo_512.png" alt="Bixbite Legacy crystal">
  `;

  const img = holder.querySelector('.gem-img');
  const glow = holder.querySelector('.gem-glow');

  // Реакция на курсор: лёгкий 3D-наклон
  let raf = null;
  let targetRX = 0, targetRY = 0, curRX = 0, curRY = 0;

  holder.addEventListener('pointermove', (e) => {
    const r = holder.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    targetRY = px * 18;   // наклон по Y
    targetRX = -py * 14;  // наклон по X
    if (!raf) raf = requestAnimationFrame(loop);
  });

  holder.addEventListener('pointerleave', () => {
    targetRX = 0;
    targetRY = 0;
    if (!raf) raf = requestAnimationFrame(loop);
  });

  function loop() {
    curRX += (targetRX - curRX) * 0.12;
    curRY += (targetRY - curRY) * 0.12;
    img.style.transform = `perspective(900px) rotateX(${curRX}deg) rotateY(${curRY}deg)`;
    glow.style.transform = `translate(${curRY * 0.4}px, ${-curRX * 0.4}px) scale(1)`;

    if (Math.abs(curRX - targetRX) > 0.05 || Math.abs(curRY - targetRY) > 0.05) {
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  }

  // Клик по кристаллу — салют
  holder.addEventListener('click', () => {
    const btn = document.getElementById('fireBtn');
    if (btn) btn.click();
  });
})();
