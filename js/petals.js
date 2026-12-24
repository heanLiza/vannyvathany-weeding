// Falling petals, gold sparkles and flying birds
(() => {
  const canvas = document.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const random = Math.random;
  // kind: 2 = bird, 1 = petal, 0 = sparkle
  const particles = Array.from({ length: 55 }, (_, i) => ({
    x: random(), y: random(), speed: 0.3 + random() * 0.7, phase: random() * 7,
    kind: i < 4 ? 2 : i < 22 ? 1 : 0,
  }));

  function drawBird(p, t, w, h, a) {
    p.x = (p.x + p.speed / 900) % 1;
    ctx.translate(p.x * w, 60 + p.y * h * 0.3 + Math.sin(a) * 15);
    const flap = Math.sin(t / 90 + p.phase) * 9;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(-3, 0);
    ctx.quadraticCurveTo(-6, -flap - 6, -15, -flap);
    ctx.lineTo(0, 3);
    ctx.lineTo(15, -flap);
    ctx.quadraticCurveTo(6, -flap - 6, 3, 0);
    ctx.ellipse(0, 1, 7, 3, 0, 0, 7);
    ctx.fill();
  }

  function drawFalling(p, w, h, a) {
    p.y = (p.y + p.speed / (p.kind ? 700 : 1100)) % 1;
    ctx.translate(p.x * w + Math.sin(a) * 18, p.y * h);
    ctx.rotate(a);
    ctx.beginPath();
    if (p.kind) {
      ctx.fillStyle = p.phase > 3 ? '#fff6dfdd' : '#9aab66cc';
      ctx.ellipse(0, 0, 6, 3.5, 0, 0, 7);
    } else {
      ctx.fillStyle = '#e6c04a';
      ctx.shadowColor = '#fff3b0';
      ctx.shadowBlur = 8;
      ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(a * 2));
      ctx.arc(0, 0, 1.8, 0, 7);
    }
    ctx.fill();
  }

  function draw(t) {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      const a = t / 700 + p.phase;
      ctx.save();
      if (p.kind === 2) drawBird(p, t, w, h, a);
      else drawFalling(p, w, h, a);
      ctx.restore();
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
