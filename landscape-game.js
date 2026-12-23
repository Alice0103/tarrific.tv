(() => {
  const root = document.querySelector('#experience');
  const fox = new Image();
  fox.src = 'media/fox.png';
  let frame;

  let activeCanvas;
  let resume;

  function mountGame() {
    cancelAnimationFrame(frame);
    const canvas = root.querySelector('.orbit-landscape canvas');
    if (canvas === activeCanvas && canvas) {
      resume();
      return;
    }
    activeCanvas = canvas;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    let previous;
    let time = 0;
    let score = 0;
    let nextStar = 0;
    const portrait = Boolean(canvas.closest('.hardware.phone'));
    const width = portrait ? 480 : 960;
    const height = portrait ? 960 : 540;
    const floor = height * .8;
    const foxLeft = portrait ? 89 : 230;
    const foxCenterX = foxLeft + 55;
    const starX = (id) => foxCenterX + 140 + 280 * id - time * 140;
    canvas.width = width;
    canvas.height = height;

    function draw(now) {
      if (!canvas.isConnected) return;
      if (previous !== undefined) time += Math.min((now - previous) / 1000, .1);
      previous = now;
      const gradient = context.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#0c204a');
      gradient.addColorStop(1, '#365faa');
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
      for (let i = 0; i < 45; i++) {
        const x = ((i * 193 - time * 18) % 1000 + 1000) % 1000;
        context.fillStyle = i % 3 ? '#b7daff' : '#ffffff';
        context.fillRect(x, (i * 73) % (height - 150), i % 3 + 1, i % 3 + 1);
      }
      context.fillStyle = '#102b56';
      context.beginPath();
      context.moveTo(0, floor + 8);
      for (let x = 0; x <= width + 40; x += 40) {
        context.lineTo(x, floor - 32 + Math.sin(x / 100 + time * .3) * 32);
      }
      context.lineTo(width, height);
      context.lineTo(0, height);
      context.fill();
      const cycle = time % 2;
      const lift = Math.sin(cycle / 2 * Math.PI) * 130;
      context.fillStyle = '#7dcaff';
      for (let i = 0; i < 5; i++) {
        const x = ((i * 260 - time * 140) % 1300 + 1300) % 1300 - 150;
        context.fillRect(x, floor, 150, 13);
      }
      const foxCenterY = floor - 55 - lift;
      const starY = floor - 185;
      if (Math.hypot(starX(nextStar) - foxCenterX, starY - foxCenterY) <= 32) {
        nextStar++;
        score++;
      }
      context.save();
      context.font = '46px Arial';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = '#ffe89b';
      for (let id = nextStar; starX(id) < width + 30; id++) {
        context.fillText('★', starX(id), starY);
      }
      context.restore();
      if (fox.complete && fox.naturalWidth) context.drawImage(fox, foxLeft, floor - 110 - lift, 110, 110);
      context.fillStyle = '#ffffff';
      context.font = '600 25px Arial';
      context.fillText('ORBITTAIL', 28, portrait ? 100 : 40);
      context.font = '22px Arial';
      context.fillText('STARS  ' + score, 28, portrait ? 138 : 78);
      context.font = portrait ? '16px Arial' : '22px Arial';
      context.textAlign = 'right';
      context.fillText('GALAXY RUN', width - 28, portrait ? 100 : 40);
      context.textAlign = 'left';;
      context.fillStyle = '#e4eeff';
      context.font = '18px Arial';
      context.fillText('Catch stars. Keep exploring.', 28, height - 30);
      if (!root.classList.contains('frozen')) frame = requestAnimationFrame(draw);
    }
    resume = () => {
      previous = undefined;
      frame = requestAnimationFrame(draw);
    };
    resume();
  }
  new MutationObserver(mountGame).observe(root.querySelector('.display'), {childList:true, subtree:true});
  new MutationObserver(mountGame).observe(root, {attributes:true, attributeFilter:['class']});
})();
