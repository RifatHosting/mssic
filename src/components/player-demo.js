// Demo Player
const tracks = [
  { name: 'Midnight Drive', artist: 'SONIQUE Demo', duration: '3:47', total: 227 },
  { name: 'Neon Horizons', artist: 'SONIQUE Demo', duration: '4:12', total: 252 },
  { name: 'Static Pulse', artist: 'SONIQUE Demo', duration: '2:58', total: 178 },
  { name: 'Velvet Underground', artist: 'SONIQUE Demo', duration: '5:03', total: 303 },
];

let currentTrack = 0;
let isPlaying = false;
let currentSec = 0;
let playInterval = null;
let shuffle = false;
let repeat = false;
let volume = 80;

const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const trackName = document.getElementById('trackName');
const trackArtist = document.getElementById('trackArtist');
const progressFill = document.getElementById('progressFill');
const progressThumb = document.getElementById('progressThumb');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const volumeSlider = document.getElementById('volumeSlider');
const vinylDisc = document.getElementById('vinylDisc');
const bars = document.querySelectorAll('.bar');

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function loadTrack(idx) {
  const t = tracks[idx];
  trackName.textContent = t.name;
  trackArtist.textContent = t.artist;
  totalTimeEl.textContent = t.duration;
  currentSec = 0;
  updateProgress();
}

function updateProgress() {
  const t = tracks[currentTrack];
  const pct = (currentSec / t.total) * 100;
  progressFill.style.width = pct + '%';
  progressThumb.style.left = pct + '%';
  currentTimeEl.textContent = formatTime(currentSec);
  
  // Animate bars
  const activeBars = Math.floor((pct / 100) * bars.length);
  bars.forEach((bar, i) => {
    bar.classList.toggle('active', i < activeBars);
  });
}

function play() {
  isPlaying = true;
  playBtn.querySelector('.play-icon').style.display = 'none';
  playBtn.querySelector('.pause-icon').style.display = 'block';
  vinylDisc.classList.add('spinning');
  
  playInterval = setInterval(() => {
    currentSec++;
    if (currentSec >= tracks[currentTrack].total) {
      if (repeat) {
        currentSec = 0;
      } else {
        nextTrack();
        return;
      }
    }
    updateProgress();
    // Randomize bar heights slightly for visual effect
    bars.forEach(bar => {
      const baseH = parseInt(bar.style.getPropertyValue('--h'));
      const jitter = (Math.random() - 0.5) * 10;
      bar.style.height = `calc(var(--h) + ${jitter}%)`;
    });
  }, 1000);
}

function pause() {
  isPlaying = false;
  playBtn.querySelector('.play-icon').style.display = 'block';
  playBtn.querySelector('.pause-icon').style.display = 'none';
  vinylDisc.classList.remove('spinning');
  clearInterval(playInterval);
  bars.forEach(bar => bar.style.height = 'var(--h)');
}

function nextTrack() {
  pause();
  if (shuffle) {
    let next;
    do { next = Math.floor(Math.random() * tracks.length); }
    while (next === currentTrack && tracks.length > 1);
    currentTrack = next;
  } else {
    currentTrack = (currentTrack + 1) % tracks.length;
  }
  loadTrack(currentTrack);
  play();
}

function prevTrack() {
  pause();
  if (currentSec > 3) {
    currentSec = 0;
    updateProgress();
    play();
    return;
  }
  currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrack);
  play();
}

playBtn.addEventListener('click', () => isPlaying ? pause() : play());
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);

shuffleBtn.addEventListener('click', () => {
  shuffle = !shuffle;
  shuffleBtn.classList.toggle('active', shuffle);
});

repeatBtn.addEventListener('click', () => {
  repeat = !repeat;
  repeatBtn.classList.toggle('active', repeat);
});

volumeSlider.addEventListener('input', e => {
  volume = e.target.value;
  // Visual only
  volumeSlider.style.background = `linear-gradient(to right, white ${volume}%, rgba(255,255,255,0.15) ${volume}%)`;
});

// Progress bar click
document.querySelector('.progress-bar').addEventListener('click', e => {
  const rect = e.currentTarget.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  currentSec = Math.floor(pct * tracks[currentTrack].total);
  updateProgress();
});

// Init
loadTrack(0);
volumeSlider.style.background = `linear-gradient(to right, white 80%, rgba(255,255,255,0.15) 80%)`;
