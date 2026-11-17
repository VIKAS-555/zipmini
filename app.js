/**
 * ZipMini - Bengaluru Electric Mini-Bike Rental
 * Interactive Core Application & Simulation Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initMap();
  initSavingsCalculator();
  initInteractiveFlow();
  initBookingModal();
  initStudentVerification();
  initFaqAccordion();
  initLiveTicker();
  initAudioEffects();
});

// Initialize Lucide Icons
function initIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Global Audio Engine (Web Audio API Synthesizer - Zero External Assets Needed)
let audioEnabled = true;
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(freq, type, duration, delay = 0) {
  if (!audioEnabled || !audioCtx) return;
  try {
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    setTimeout(() => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    }, delay);
  } catch (e) {
    console.warn("Audio unavailable:", e);
  }
}

function playUnlockChime() {
  playTone(523.25, 'sine', 0.15, 0);   // C5
  playTone(659.25, 'sine', 0.15, 100); // E5
  playTone(783.99, 'sine', 0.25, 200); // G5
  playTone(1046.50, 'sine', 0.4, 320); // C6
}

function playClickSound() {
  playTone(800, 'triangle', 0.05, 0);
}

function playLockSound() {
  playTone(783.99, 'sine', 0.12, 0);
  playTone(523.25, 'sine', 0.25, 120);
}

function initAudioEffects() {
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      audioEnabled = !audioEnabled;
      soundToggleBtn.innerHTML = audioEnabled 
        ? '<i data-lucide="volume-2" class="w-4 h-4 text-emerald-700"></i><span class="text-xs font-bold text-slate-800">Sound ON</span>'
        : '<i data-lucide="volume-x" class="w-4 h-4 text-slate-500"></i><span class="text-xs font-bold text-slate-500">Muted</span>';
      initIcons();
      if (audioEnabled) playTone(600, 'sine', 0.1);
    });
  }
}

// Bengaluru Hubs Dataset
const BLR_HUBS = [
  {
    id: 'hub-koramangala',
    name: 'Koramangala 5th Block Hub',
    area: 'Koramangala, Near Jyoti Nivas College',
    type: 'university',
    lat: 12.9352,
    lng: 77.6245,
    availableBikes: 9,
    chargingPorts: 4,
    avgBattery: 96,
    pricing: '₹10 / 15m',
    landmark: 'Opposite Empire / 200m from JNC Gate',
    bikes: [
      { id: 'ZM-⚡808', battery: 98, range: '58 km', status: 'Ready' },
      { id: 'ZM-⚡412', battery: 94, range: '52 km', status: 'Ready' },
      { id: 'ZM-⚡105', battery: 91, range: '49 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-iisc',
    name: 'IISc Campus Main Gate Booth',
    area: 'Malleshwaram / CV Raman Rd',
    type: 'university',
    lat: 13.0182,
    lng: 77.5670,
    availableBikes: 14,
    chargingPorts: 6,
    avgBattery: 99,
    pricing: '₹10 / 15m',
    landmark: 'Right at IISc Main Gate & Prof CNR Rao Circle',
    bikes: [
      { id: 'ZM-⚡990', battery: 100, range: '65 km', status: 'Ready' },
      { id: 'ZM-⚡722', battery: 97, range: '55 km', status: 'Ready' },
      { id: 'ZM-⚡331', battery: 95, range: '53 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-indiranagar',
    name: 'Indiranagar 100ft Road Metro Hub',
    area: 'Indiranagar Metro Station Gate A',
    type: 'metro',
    lat: 12.9784,
    lng: 77.6408,
    availableBikes: 11,
    chargingPorts: 3,
    avgBattery: 90,
    pricing: '₹10 / 15m',
    landmark: 'Under Metro Pillar #74, 100 Feet Rd junction',
    bikes: [
      { id: 'ZM-⚡504', battery: 92, range: '50 km', status: 'Ready' },
      { id: 'ZM-⚡618', battery: 88, range: '46 km', status: 'Ready' }
    ]
