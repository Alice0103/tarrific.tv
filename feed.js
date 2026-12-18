const screen = document.querySelector('#screen');
const track = document.querySelector('#track');
const videos = [...track.querySelectorAll('video')];
const frames = [...track.children];
const buttons = [...document.querySelectorAll('[data-step]')];
const dots = [...document.querySelectorAll('.position i')];
const play = document.querySelector('#play');
const sound = document.querySelector('#sound');
const status = document.querySelector('#feed-status');
const adButton = document.querySelector('#ad-cta');
const messages = [
  'Playing the first short-drama clip.',
  'Swiped to the next clip.',
  'Sponsored ad. Tap Get to preview the destination.',
  'Destination preview. Replay to watch the feed again.'
];
let index = 0;
let playing = false;
let started = false;
let muted = true;
let generation = 0;
let lastWheel = 0;
let pointerStart = null;

function showButton() {
  const label = playing ? 'Pause' : !started ? 'Play the experience' : index === 3 || videos[index].ended ? 'Replay experience' : 'Resume';
  play.textContent = label + (playing ? ' Ⅱ' : ' ▶');
}

function pause() {
  generation++;
  playing = false;
  videos.forEach(video => video.pause());
  showButton();
}

async function goTo(next, shouldPlay) {
  const action = ++generation;
  videos.forEach(video => video.pause());
  started = true;
  index = Math.max(0, Math.min(next, frames.length - 1));
  playing = shouldPlay && index < videos.length;
  track.style.transform = 'translateY(' + (-100 * index) + '%)';
  frames.forEach((frame, i) => frame.setAttribute('aria-hidden', String(i !== index)));
  adButton.tabIndex = index === 2 ? 0 : -1;
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  dots.forEach((dot, i) => dot.classList.toggle('on', i === index));
  status.textContent = messages[index];
  showButton();
  const video = videos[index];
  if (!playing || !video) return;
  video.currentTime = 0;
  video.muted = muted;
  try {
    await video.play();
  } catch {
    if (action !== generation) return;
    pause();
    status.textContent = 'Playback is paused. Press Resume to try again.';
  }
}

play.addEventListener('click', async () => {
  if (playing) {
    pause();
    status.textContent = 'Paused. Resume, swipe or select a step.';
  } else if (!started || index === 3 || videos[index].ended) {
    await goTo(0, true);
  } else {
    const action = ++generation;
    playing = true;
    showButton();
    try {
      await videos[index].play();
      if (action === generation) status.textContent = messages[index];
    } catch {
      if (action === generation) pause();
    }
  }
});
sound.addEventListener('click', () => {
  muted = !muted;
  videos.forEach(video => { video.muted = muted; });
  sound.setAttribute('aria-pressed', String(!muted));
  sound.textContent = muted ? 'Sound off' : 'Sound on';
});
videos.forEach((video, i) => {
  video.addEventListener('ended', () => {
    if (i !== index || !playing) return;
    if (i < 2) goTo(i + 1, true);
    else {
      pause();
      status.textContent = 'Ad finished. Tap Get, preview the destination or replay.';
    }
  });
});
buttons.forEach(button => button.addEventListener('click', () => goTo(Number(button.dataset.step), true)));
adButton.addEventListener('click', () => goTo(3, false));
screen.addEventListener('keydown', event => {
  if (!['ArrowUp','ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  const next = index + (event.key === 'ArrowDown' ? 1 : -1);
  if (next >= 0 && next < frames.length) goTo(next, true);
});
screen.addEventListener('pointerdown', event => {
  pointerStart = event.clientY;
});
screen.addEventListener('pointerup', event => {
  if (pointerStart === null) return;
  const distance = pointerStart - event.clientY;
  pointerStart = null;
  if (Math.abs(distance) < 35) return;
  const next = index + (distance > 0 ? 1 : -1);
  if (next >= 0 && next < frames.length) goTo(next, true);
});
screen.addEventListener('pointercancel', () => { pointerStart = null; });
screen.addEventListener('wheel', event => {
  if (document.activeElement !== screen || Math.abs(event.deltaY) < 12) return;
  const next = index + (event.deltaY > 0 ? 1 : -1);
  if (next < 0 || next >= frames.length) return;
  event.preventDefault();
  if (performance.now() - lastWheel < 550) return;
  lastWheel = performance.now();
  goTo(next, true);
}, {passive:false});
dots[0].classList.add('on');
frames.slice(1).forEach(frame => frame.setAttribute('aria-hidden','true'));
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
