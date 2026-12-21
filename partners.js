const partnerSection = document.querySelector('.partner-rail');
const pauseLogos = document.querySelector('#partner-pause');
pauseLogos.addEventListener('click', () => {
  const paused = pauseLogos.getAttribute('aria-pressed') !== 'true';
  pauseLogos.setAttribute('aria-pressed', String(paused));
  pauseLogos.textContent = paused ? 'Play logo animation' : 'Pause logo animation';
  partnerSection.classList.toggle('is-paused', paused);
});
