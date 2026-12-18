const screen = document.querySelector('#screen');
const track = document.querySelector('#track');
const videos = [...track.querySelectorAll('video')];
const frames = [...track.children];
const buttons = [...document.querySelectorAll('[data-step]')];
const modes = [...document.querySelectorAll('[data-mode]')];
const dots = [...document.querySelectorAll('.position i')];
const play = document.querySelector('#play');
const sound = document.querySelector('#sound');
const status = document.querySelector('#feed-status');
const adButton = document.querySelector('#ad-cta');
const watchAd = document.querySelector('#watch-ad');
const playUnlocked = document.querySelector('#play-unlocked');
const steps = {
  rewarded: [
    ['Watch the drama','Start the first episode.'],
    ['Reach the next episode','Choose to watch an ad to unlock it.'],
    ['Watch the full ad','The next episode unlocks when the ad finishes.'],
    ['Play the unlocked episode','Continue watching after earning the reward.']
  ],
  'non-rewarded': [
    ['Watch the drama','Start the first episode.'],
    ['Swipe to the next clip','The next episode slides into view.'],
    ['See the ad','A sponsored ad appears in the feed.'],
    ['Preview the destination','Tap Get to see a simulated App Store destination.']
  ]
};
let mode, index, unlocked, started, playing, previewing;
let muted = true;
let generation = 0;
let pointerStart = null;
let lastWheel = 0;
const isRewarded = () => mode === 'rewarded';
const isLocked = () => isRewarded() && index === 1 && !unlocked && !previewing;

function render() {
  track.style.transform = 'translateY(' + (-100 * index) + '%)';
  frames.forEach((frame,i) => frame.setAttribute('aria-hidden', String(i !== index)));
  document.querySelector('#reward-gate').hidden = !isLocked();
  document.querySelector('#destination-preview').hidden = isRewarded();
  document.querySelector('#reward-preview').hidden = !isRewarded();
  adButton.hidden = isRewarded();
  adButton.tabIndex = !isRewarded() && index === 2 ? 0 : -1;
  watchAd.tabIndex = isLocked() ? 0 : -1;
  playUnlocked.tabIndex = isRewarded() && index === 3 && (unlocked || previewing) ? 0 : -1;
  document.querySelector('#reward-outcome-description').textContent = previewing
    ? 'Preview of the reward after ad completion.'
    : 'You watched the full ad.';
  buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
  dots.forEach((dot,i) => dot.classList.toggle('on', i === index));
  play.textContent = playing ? 'Pause Ⅱ' : !started ? 'Play the experience ▶' :
    isLocked() ? 'Watch ad ▶' : index === 3 || videos[index].ended ? 'Replay experience ▶' : 'Resume ▶';
}

function pause() {
  generation++;
  playing = false;
  videos.forEach(video => video.pause());
  render();
}

async function startVideo(restart) {
  const action = ++generation;
  const video = videos[index];
  if (!video) return;
  if (restart) video.currentTime = 0;
  video.muted = muted;
  playing = true;
  render();
  try {
    await video.play();
  } catch {
    if (action !== generation) return;
    pause();
    status.textContent = 'Playback paused. Press Resume to try again.';
  }
}

function goTo(next, shouldPlay = true, preview = false) {
  if (isRewarded() && next === 3 && !unlocked && !preview) {
    status.textContent = 'Finish watching the ad to unlock episode 02.';
    return;
  }
  pause();
  previewing = preview;
  index = next;
  started = true;
  render();
  status.textContent = steps[mode][index][1];
  if (shouldPlay && !isLocked() && index < videos.length) startVideo(true);
}

function setMode(next) {
  mode = next;
  index = 0;
  unlocked = false;
  previewing = false;
  started = false;
  pause();
  videos.forEach(video => { video.currentTime = 0; });
  modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
  buttons.forEach((button,i) => {
    button.querySelector('b').textContent = steps[mode][i][0];
    button.querySelector('small').textContent = steps[mode][i][1];
  });
  document.querySelector('#mode-description').textContent = isRewarded()
    ? 'Watch an ad to unlock the next episode.'
    : 'See how a sponsored ad appears between clips.';
  document.querySelector('#experience-note').textContent = isRewarded()
    ? 'Simulated placement with supplied Bingo Blitz creative. A separate install-based offer could unlock additional episodes.'
    : 'Simulated placement with supplied Bingo Blitz creative. The store screen is a preview.';
  status.textContent = 'Play the experience or select a step.';
}

function modeFromUrl() {
  return location.hash === '#experience-non-rewarded' ? 'non-rewarded' : 'rewarded';
}

modes.forEach(button => button.addEventListener('click', () => {
  if (mode === button.dataset.mode) return;
  setMode(button.dataset.mode);
  history.replaceState(null,'',isRewarded() ? '#experience' : '#experience-non-rewarded');
}));
window.addEventListener('hashchange', () => {
  if (!location.hash.startsWith('#experience')) return;
  const next = modeFromUrl();
  if (mode !== next) setMode(next);
  if (next === 'non-rewarded') document.querySelector('#experience').scrollIntoView();
});

play.addEventListener('click', () => {
  if (playing) {
    pause();
    status.textContent = 'Paused. Press Resume to continue.';
  } else if (isLocked()) goTo(2);
  else if (!started || index === 3 || videos[index].ended) {
    unlocked = false;
    goTo(0);
  } else startVideo(false);
});
sound.addEventListener('click', () => {
  muted = !muted;
  videos.forEach(video => { video.muted = muted; });
  sound.setAttribute('aria-pressed', String(!muted));
  sound.textContent = muted ? 'Sound off' : 'Sound on';
});
videos.forEach((video,i) => video.addEventListener('ended', () => {
  if (index !== i || !playing) return;
  if (isRewarded() && i === 2) {
    unlocked = true;
    goTo(3, false);
  } else if (i === 0 || (!isRewarded() && i === 1)) goTo(i + 1);
  else {
    pause();
    status.textContent = isRewarded() ? 'Episode complete. Replay to see the reward flow again.' : 'Ad finished. Tap Get or select Preview the destination.';
  }
}));
buttons.forEach(button => button.addEventListener('click', () => {
  const step = Number(button.dataset.step);
  goTo(step, true, isRewarded() && step === 3 && !unlocked);
}));
adButton.addEventListener('click', () => { if (!isRewarded()) goTo(3,false); });
watchAd.addEventListener('click', () => goTo(2));
playUnlocked.addEventListener('click', () => { if (unlocked || previewing) goTo(1, true, previewing); });

function navigate(delta) {
  const next = index + delta;
  if (next >= 0 && next < frames.length) goTo(next);
}
screen.addEventListener('keydown', event => {
  if (!['ArrowUp','ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  navigate(event.key === 'ArrowDown' ? 1 : -1);
});
screen.addEventListener('pointerdown', event => {
  pointerStart = event.target.closest('button') ? null : event.clientY;
});
screen.addEventListener('pointerup', event => {
  if (pointerStart === null) return;
  const distance = pointerStart - event.clientY;
  pointerStart = null;
  if (Math.abs(distance) >= 35) navigate(distance > 0 ? 1 : -1);
});
screen.addEventListener('pointercancel', () => { pointerStart = null; });
screen.addEventListener('wheel', event => {
  if (document.activeElement !== screen || Math.abs(event.deltaY) < 12) return;
  if (performance.now() - lastWheel < 550) return;
  lastWheel = performance.now();
  event.preventDefault();
  navigate(event.deltaY > 0 ? 1 : -1);
}, {passive:false});
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
setMode(modeFromUrl());
if (location.hash === '#experience-non-rewarded') window.addEventListener('load', () => document.querySelector('#experience').scrollIntoView(), {once:true});
