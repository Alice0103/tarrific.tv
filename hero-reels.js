const reelHero = document.querySelector('.drama-hero');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const reels = [...reelHero.querySelectorAll('.drama-reel')].map(element => ({
  video: element.querySelector('video'), clips: element.dataset.clips.split(' '), index: 0
}));
let visible = true;
let paused = motionPreference.matches;

function start(reel) {
  if (!reel.video.getAttribute('src')) reel.video.src = 'media/hero/' + reel.clips[reel.index] + '.mp4';
  reel.video.play().catch(() => {});
}

function updatePlayback() {
  reels.forEach(reel => {
    if (!paused && visible && !document.hidden) start(reel);
    else reel.video.pause();
  });
}

for (const reel of reels) {
  reel.video.addEventListener('ended', () => {
    reel.index = (reel.index + 1) % reel.clips.length;
    reel.video.src = 'media/hero/' + reel.clips[reel.index] + '.mp4';
    if (!paused && visible && !document.hidden) start(reel);
  });
}
motionPreference.addEventListener('change', event => { paused = event.matches; updatePlayback(); });
document.addEventListener('visibilitychange', updatePlayback);
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }, { threshold: 0.1 }).observe(reelHero);
}
updatePlayback();
