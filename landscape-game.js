(() => {
  const root = document.querySelector('#experience');
  const fox = new Image();
  fox.src = 'media/fox.png';
  let frame;

  function mountGame() {
    cancelAnimationFrame(frame);
    const canvas = root.querySelector('.orbit-landscape canvas');
    if (!canvas) return;
    const context = canvas.getContext('2d');
    const started = performance.now();
    canvas.width = 960;
    canvas.height = 540;

    function draw(now) {
      if (!canvas.isConnected) return;
      const time = (now - started) / 1000;
      const gradient = context.createLinearGradient(0, 0, 960, 540);
      gradient.addColorStop(0, '#0c204a');
      gradient.addColorStop(1, '#365faa');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 960, 540);
      for (let i = 0; i < 45; i++) {
        const x = ((i * 193 - time * 18) % 1000 + 1000) % 1000;
        context.fillStyle = i % 3 ? '#b7daff' : '#ffffff';
        context.fillRect(x, (i * 73) % 390, i % 3 + 1, i % 3 + 1);
      }
      context.fillStyle = '#9cbcf866';
      context.beginPath();
      context.arc(800, 115, 70, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#102b56';
      context.beginPath();
      context.moveTo(0, 440);
      for (let x = 0; x <= 1000; x += 40) {
        context.lineTo(x, 400 + Math.sin(x / 100 + time * .3) * 32);
      }
      context.lineTo(960, 540);
      context.lineTo(0, 540);
      context.fill();
      const cycle = time % 2;
      const lift = Math.sin(cycle / 2 * Math.PI) * 130;
      context.fillStyle = '#7dcaff';
      for (let i = 0; i < 5; i++) {
        const x = ((i * 260 - time * 140) % 1300 + 1300) % 1300 - 150;
        context.fillRect(x, 432, 150, 13);
      }
      context.font = '46px Arial';
      for (let i = 0; i < 5; i++) {
        const x = ((i * 240 - time * 140) % 1200 + 1200) % 1200 - 90;
        context.fillStyle = '#ffe89b';
        context.fillText('★', x, 260 + Math.sin(i) * 35);
      }
      if (fox.complete && fox.naturalWidth) context.drawImage(fox, 230, 325 - lift, 110, 110);
      context.fillStyle = '#ffffff';
      context.font = '600 25px Arial';
      context.fillText('ORBITTAIL', 28, 40);
      context.font = '22px Arial';
      context.fillText('STARS  ' + Math.floor(time / 2), 28, 78);
      context.fillText('GALAXY RUN', 760, 40);
      context.fillStyle = '#e4eeff';
      context.font = '18px Arial';
      context.fillText('Catch stars. Keep exploring.', 28, 510);
      if (!root.classList.contains('frozen')) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }
  new MutationObserver(mountGame).observe(root.querySelector('.display'), {childList:true, subtree:true});
  new MutationObserver(mountGame).observe(root, {attributes:true, attributeFilter:['class']});
})();
