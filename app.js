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
  },
  {
    id: 'hub-hsr',
    name: 'HSR Layout Sector 2 Booth',
    area: '27th Main Road, HSR Sector 2',
    type: 'fast-charge',
    lat: 12.9121,
    lng: 77.6446,
    availableBikes: 8,
    chargingPorts: 5,
    avgBattery: 93,
    pricing: '₹10 / 15m',
    landmark: 'Near NIFT Campus & BDA Complex',
    bikes: [
      { id: 'ZM-⚡204', battery: 95, range: '54 km', status: 'Ready' },
      { id: 'ZM-⚡887', battery: 90, range: '48 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-christ',
    name: 'Christ University Central Hub',
    area: 'Hosur Main Road, Bhavani Nagar',
    type: 'university',
    lat: 12.9344,
    lng: 77.6060,
    availableBikes: 16,
    chargingPorts: 6,
    avgBattery: 98,
    pricing: '₹10 / 15m',
    landmark: 'Opposite Main Gate Footbridge',
    bikes: [
      { id: 'ZM-⚡112', battery: 99, range: '62 km', status: 'Ready' },
      { id: 'ZM-⚡430', battery: 96, range: '56 km', status: 'Ready' },
      { id: 'ZM-⚡774', battery: 94, range: '53 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-mgroad',
    name: 'MG Road Boulevard Booth',
    area: 'MG Road Metro Station, Church St Exit',
    type: 'metro',
    lat: 12.9756,
    lng: 77.6066,
    availableBikes: 7,
    chargingPorts: 2,
    avgBattery: 87,
    pricing: '₹10 / 15m',
    landmark: 'Behind Rangoli Metro Art Center',
    bikes: [
      { id: 'ZM-⚡339', battery: 89, range: '47 km', status: 'Ready' },
      { id: 'ZM-⚡601', battery: 84, range: '42 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-whitefield',
    name: 'Whitefield ITPL Metro Booth',
    area: 'ITPL Main Road, Pattandur Agrahara',
    type: 'fast-charge',
    lat: 12.9866,
    lng: 77.7381,
    availableBikes: 12,
    chargingPorts: 5,
    avgBattery: 92,
    pricing: '₹10 / 15m',
    landmark: 'Adjacent to ITPL Gate 3 Metro Entrance',
    bikes: [
      { id: 'ZM-⚡901', battery: 94, range: '53 km', status: 'Ready' },
      { id: 'ZM-⚡554', battery: 91, range: '49 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-ecity',
    name: 'Electronic City Phase 1 Booth',
    area: 'Wipro Avenue / Infosys Gate 1',
    type: 'fast-charge',
    lat: 12.8452,
    lng: 77.6602,
    availableBikes: 10,
    chargingPorts: 4,
    avgBattery: 95,
    pricing: '₹10 / 15m',
    landmark: 'Opposite Velankani Tech Park',
    bikes: [
      { id: 'ZM-⚡419', battery: 96, range: '56 km', status: 'Ready' },
      { id: 'ZM-⚡303', battery: 93, range: '51 km', status: 'Ready' }
    ]
  }
];

let leafletMap = null;
let mapMarkers = [];
let selectedHub = BLR_HUBS[0];

// Map Initialization
function initMap() {
  const mapElement = document.getElementById('blr-live-map');
  if (!mapElement) return;

  // Initialize Leaflet Map
  leafletMap = L.map('blr-live-map', {
    center: [12.965, 77.62],
    zoom: 12,
    zoomControl: true,
    attributionControl: false
  });

  // Clean CartoDB Positron / OSM tiles with High Contrast
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
    subdomains: 'abcd'
  }).addTo(leafletMap);

  renderHubMarkers('all');
  renderHubCards('all');

  // Filter Buttons
  const filterBtns = document.querySelectorAll('.hub-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-emerald-600', 'text-white', 'shadow-[2px_2px_0px_0px_#0f172a]');
        b.classList.add('bg-white', 'text-slate-800');
      });
      btn.classList.remove('bg-white', 'text-slate-800');
      btn.classList.add('bg-emerald-600', 'text-white', 'shadow-[2px_2px_0px_0px_#0f172a]');
      
      const filterType = btn.getAttribute('data-filter');
      playClickSound();
      renderHubMarkers(filterType);
      renderHubCards(filterType);
    });
  });
}

function renderHubMarkers(filter) {
  if (!leafletMap) return;

  // Clear existing
  mapMarkers.forEach(m => leafletMap.removeLayer(m));
  mapMarkers = [];

  const filtered = filter === 'all' 
    ? BLR_HUBS 
    : BLR_HUBS.filter(h => h.type === filter || (filter === 'fast-charge' && h.chargingPorts >= 4));

  filtered.forEach(hub => {
    // Custom Neobrutalist Pin HTML
    const customIcon = L.divIcon({
      className: 'custom-neo-pin',
      html: `
        <div class="relative group cursor-pointer transition-transform hover:scale-110">
          <div class="bg-emerald-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded-full border-2 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a] flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-slate-950 animate-ping"></span>
            <span>⚡ ${hub.availableBikes}</span>
          </div>
          <div class="w-2.5 h-2.5 bg-slate-900 rotate-45 mx-auto -mt-1"></div>
        </div>
      `,
      iconSize: [60, 32],
      iconAnchor: [30, 32]
    });

    const marker = L.marker([hub.lat, hub.lng], { icon: customIcon }).addTo(leafletMap);

    // Popup with quick details & action
    const popupContent = `
      <div class="p-1 font-sans">
        <div class="flex items-center justify-between gap-2 border-b-2 border-slate-900 pb-1.5 mb-1.5">
          <span class="text-xs font-black uppercase text-emerald-700 tracking-wider">ZipMini Hub</span>
          <span class="text-[10px] bg-yellow-300 font-bold px-1.5 py-0.5 rounded border border-slate-900">🟢 Active</span>
        </div>
        <h4 class="font-bold text-sm text-slate-900 leading-snug">${hub.name}</h4>
        <p class="text-xs text-slate-600 mt-0.5">${hub.landmark}</p>
        <div class="grid grid-cols-2 gap-1.5 my-2 bg-slate-100 p-1.5 rounded border border-slate-900">
          <div class="text-[11px] font-bold text-slate-700">⚡ ${hub.availableBikes} Bikes Ready</div>
          <div class="text-[11px] font-bold text-emerald-800">🔋 ${hub.avgBattery}% Avg Battery</div>
        </div>
        <button onclick="openBookingModalForHub('${hub.id}')" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-1.5 px-2 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a] active:translate-x-0.5 active:translate-y-0.5">
          Reserve Bike @ ₹10 →
        </button>
      </div>
    `;

    marker.bindPopup(popupContent);
    marker.on('click', () => {
      selectedHub = hub;
      highlightHubCard(hub.id);
    });

    mapMarkers.push(marker);
  });
}

function renderHubCards(filter) {
  const container = document.getElementById('hub-cards-container');
  if (!container) return;

  const filtered = filter === 'all' 
    ? BLR_HUBS 
    : BLR_HUBS.filter(h => h.type === filter || (filter === 'fast-charge' && h.chargingPorts >= 4));

  container.innerHTML = filtered.map(hub => `
    <div id="card-${hub.id}" onclick="selectHubAndFocus('${hub.id}')" class="hub-list-card cursor-pointer bg-white rounded-xl p-4 border-2 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] hover:translate-x-1 transition-all">
      <div class="flex items-start justify-between">
        <div>
          <span class="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded-md border border-slate-900 mb-1">
            ${hub.type === 'university' ? '🎓 Campus Booth' : (hub.type === 'metro' ? '🚇 Metro Connect' : '⚡ Fast-Swap')}
          </span>
          <h4 class="font-bold text-base text-slate-900 leading-tight">${hub.name}</h4>
          <p class="text-xs text-slate-600 mt-1">${hub.landmark}</p>
        </div>
        <div class="text-right">
          <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-300">
            ${hub.pricing}
          </span>
        </div>
      </div>

      <div class="mt-3.5 pt-3 border-t-2 border-dashed border-slate-200 flex items-center justify-between text-xs">
        <div class="flex items-center gap-3">
          <span class="font-bold text-slate-900 flex items-center gap-1">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
            ${hub.availableBikes} Bikes
          </span>
          <span class="text-slate-600 font-medium flex items-center gap-1">
            <i data-lucide="zap" class="w-3.5 h-3.5 text-amber-500"></i> ${hub.avgBattery}% Chg
          </span>
        </div>
        <button onclick="event.stopPropagation(); openBookingModalForHub('${hub.id}')" class="bg-slate-900 hover:bg-emerald-600 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors border border-slate-900">
          Book Now
        </button>
      </div>
    </div>
  `).join('');

  initIcons();
}

window.selectHubAndFocus = function(hubId) {
  const hub = BLR_HUBS.find(h => h.id === hubId);
  if (!hub || !leafletMap) return;
  selectedHub = hub;
  leafletMap.flyTo([hub.lat, hub.lng], 15, { duration: 0.8 });
  highlightHubCard(hubId);
  playClickSound();
};

function highlightHubCard(hubId) {
  document.querySelectorAll('.hub-list-card').forEach(c => {
    c.classList.remove('ring-4', 'ring-emerald-500', 'bg-emerald-50/50');
  });
  const activeCard = document.getElementById(`card-${hubId}`);
  if (activeCard) {
    activeCard.classList.add('ring-4', 'ring-emerald-500', 'bg-emerald-50/50');
    activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// -------------------------------------------------------------
// Interactive Bengaluru Commute Fare & Savings Calculator
// -------------------------------------------------------------
const POPULAR_ROUTES = {
  silkboard_koramangala: { name: 'Silk Board Junction ⇄ Koramangala 5th Block', dist: 4.2, mins: 16 },
  iisc_malleshwaram: { name: 'IISc Main Gate ⇄ Malleshwaram 8th Cross', dist: 2.8, mins: 12 },
  indiranagar_metro: { name: 'Indiranagar Metro ⇄ 100 Feet Road Food St', dist: 1.8, mins: 8 },
  hsr_bellandur: { name: 'HSR Layout Sector 2 ⇄ Bellandur Central', dist: 5.5, mins: 22 },
  christ_dairycircle: { name: 'Christ University ⇄ Dairy Circle / SG Palya', dist: 2.0, mins: 9 },
  custom: { name: 'Custom Commute Distance', dist: 3.5, mins: 15 }
};

let studentDiscountActive = false;

function initSavingsCalculator() {
  const routeSelect = document.getElementById('route-select');
  const distSlider = document.getElementById('distance-slider');
  const distValueLabel = document.getElementById('slider-dist-val');
  const tripsPerDaySlider = document.getElementById('trips-slider');
  const tripsValueLabel = document.getElementById('slider-trips-val');
  const studentToggle = document.getElementById('student-discount-toggle');

  function calculate() {
    const dist = parseFloat(distSlider.value);
    const tripsPerDay = parseInt(tripsPerDaySlider.value, 10);
    const monthlyDays = 22; // Working/College days in a month

    distValueLabel.textContent = `${dist.toFixed(1)} km`;
    tripsValueLabel.textContent = `${tripsPerDay} ${tripsPerDay === 1 ? 'trip' : 'trips'}/day`;

    // Pricing calculation
    // ZipMini: ₹10 for base 15 mins (up to ~3.5 km), + ₹2 per extra km
    let zipMiniPerTrip = 10;
    if (dist > 3.5) {
      zipMiniPerTrip += Math.ceil((dist - 3.5) * 2.5);
    }
    if (studentDiscountActive) {
      zipMiniPerTrip = Math.max(8, Math.round(zipMiniPerTrip * 0.8)); // 20% student discount
    }

    // Auto Rickshaw Bangalore: Minimum ₹36 (for 2km), then ₹18/km + peak traffic waiting
    let autoPerTrip = 36;
    if (dist > 2.0) {
      autoPerTrip += Math.round((dist - 2.0) * 18);
    }
    // Real BLR auto premium (traffic / driver round off)
    autoPerTrip += Math.round(dist * 2);

    // Uber / Ola Auto / Cab
    const cabPerTrip = Math.max(75, Math.round(autoPerTrip * 1.6));

    // Update Per-Trip UI
    document.getElementById('zipmini-trip-cost').textContent = `₹${zipMiniPerTrip}`;
    document.getElementById('auto-trip-cost').textContent = `₹${autoPerTrip}`;
    document.getElementById('cab-trip-cost').textContent = `₹${cabPerTrip}`;

    // Monthly Totals
    const zipMiniMonthly = zipMiniPerTrip * tripsPerDay * monthlyDays;
    const autoMonthly = autoPerTrip * tripsPerDay * monthlyDays;
    const monthlySavings = autoMonthly - zipMiniMonthly;
    const yearlySavings = monthlySavings * 12;

    document.getElementById('monthly-savings-total').textContent = `₹${monthlySavings.toLocaleString('en-IN')}`;
    document.getElementById('yearly-savings-total').textContent = `₹${yearlySavings.toLocaleString('en-IN')}`;
    document.getElementById('savings-percentage-badge').textContent = `${Math.round((monthlySavings / autoMonthly) * 100)}% Cheaper!`;
  }

  if (routeSelect) {
    routeSelect.addEventListener('change', (e) => {
      const selected = POPULAR_ROUTES[e.target.value];
      if (selected && e.target.value !== 'custom') {
        distSlider.value = selected.dist;
      }
      playClickSound();
      calculate();
    });
  }

  if (distSlider) {
    distSlider.addEventListener('input', () => {
      if (routeSelect) routeSelect.value = 'custom';
      calculate();
    });
  }

  if (tripsPerDaySlider) {
    tripsPerDaySlider.addEventListener('input', () => {
      calculate();
    });
  }

  if (studentToggle) {
    studentToggle.addEventListener('change', (e) => {
      studentDiscountActive = e.target.checked;
      const badge = document.getElementById('student-discount-badge');
      if (badge) {
        if (studentDiscountActive) {
          badge.classList.remove('opacity-40', 'bg-slate-200');
          badge.classList.add('bg-yellow-300', 'text-slate-900', 'border-slate-900');
          playTone(880, 'sine', 0.15);
        } else {
          badge.classList.add('opacity-40', 'bg-slate-200');
          badge.classList.remove('bg-yellow-300', 'text-slate-900');
        }
      }
      calculate();
    });
  }

  calculate();
}

// -------------------------------------------------------------
// Interactive 3-Step Flow Simulator (Scan -> Unlock -> Park)
// -------------------------------------------------------------
let currentSimStep = 1;

function initInteractiveFlow() {
  const stepButtons = document.querySelectorAll('.flow-step-selector');
  stepButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const step = parseInt(btn.getAttribute('data-step'), 10);
      setSimulationStep(step);
      playClickSound();
    });
  });

  const nextSimBtn = document.getElementById('next-sim-btn');
  if (nextSimBtn) {
    nextSimBtn.addEventListener('click', () => {
      let nextStep = currentSimStep + 1;
      if (nextStep > 3) nextStep = 1;
      setSimulationStep(nextStep);
      playClickSound();
    });
  }
}

function setSimulationStep(step) {
  currentSimStep = step;

  // Update tabs
  document.querySelectorAll('.flow-step-selector').forEach(btn => {
    const s = parseInt(btn.getAttribute('data-step'), 10);
    if (s === step) {
      btn.classList.add('bg-slate-900', 'text-white', 'shadow-[3px_3px_0px_0px_#059669]');
      btn.classList.remove('bg-white', 'text-slate-800');
    } else {
      btn.classList.remove('bg-slate-900', 'text-white', 'shadow-[3px_3px_0px_0px_#059669]');
      btn.classList.add('bg-white', 'text-slate-800');
    }
  });

  // Toggle visual preview views
  const view1 = document.getElementById('sim-view-1');
  const view2 = document.getElementById('sim-view-2');
  const view3 = document.getElementById('sim-view-3');

  if (view1 && view2 && view3) {
    view1.classList.add('hidden');
    view2.classList.add('hidden');
    view3.classList.add('hidden');

    if (step === 1) {
      view1.classList.remove('hidden');
      // Trigger scan sound
      playTone(440, 'triangle', 0.2);
    } else if (step === 2) {
      view2.classList.remove('hidden');
      playUnlockChime();
    } else if (step === 3) {
      view3.classList.remove('hidden');
      playTone(660, 'sine', 0.15);
    }
  }

  // Update explanation label
  const stepTitle = document.getElementById('sim-step-title');
  const stepDesc = document.getElementById('sim-step-desc');
  const nextSimBtn = document.getElementById('next-sim-btn');

  if (step === 1) {
    if (stepTitle) stepTitle.textContent = "Step 1: Scan QR & Instant ID Verification";
    if (stepDesc) stepDesc.textContent = "Point your camera at the handlebar QR code. Our system checks your college or national ID in under 3 seconds with zero manual paperwork.";
    if (nextSimBtn) nextSimBtn.textContent = "Proceed to Unlock Step →";
  } else if (step === 2) {
    if (stepTitle) stepTitle.textContent = "Step 2: Pay ₹10 & Auto-Release Helmet";
    if (stepDesc) stepDesc.textContent = "Pre-paid slots start at just ₹10. The onboard smart magnetic lock unlatches the UV-sanitized helmet instantly.";
    if (nextSimBtn) nextSimBtn.textContent = "Proceed to Parking Step →";
  } else if (step === 3) {
    if (stepTitle) stepTitle.textContent = "Step 3: Geofence Park & Snap Damage-Free Photo";
    if (stepDesc) stepDesc.textContent = "Park at any designated ZipMini booth. Snap one quick photo to confirm no damage and conclude the rental with ₹0 hidden penalties.";
    if (nextSimBtn) nextSimBtn.textContent = "Restart Flow Simulator ↺";
  }

  initIcons();
}

// -------------------------------------------------------------
// Interactive Web App Booking & Live Ride Simulator Modal
// -------------------------------------------------------------
let rideTimerInterval = null;
let rideSecondsElapsed = 0;
let isBikeUnlocked = false;

function initBookingModal() {
  const modal = document.getElementById('booking-modal');
  const closeBtn = document.getElementById('close-booking-modal-btn');
  const triggerBtns = document.querySelectorAll('.trigger-booking-modal');

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      openBookingModalForHub('hub-koramangala');
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      closeBookingModal();
    });
  }

  // Handle plan buttons
  document.querySelectorAll('.pricing-plan-option').forEach(option => {
    option.addEventListener('click', () => {
      document.querySelectorAll('.pricing-plan-option').forEach(o => {
        o.classList.remove('border-emerald-600', 'bg-emerald-50', 'ring-2', 'ring-emerald-500');
        o.classList.add('border-slate-900', 'bg-white');
      });
      option.classList.remove('border-slate-900', 'bg-white');
      option.classList.add('border-emerald-600', 'bg-emerald-50', 'ring-2', 'ring-emerald-500');
      playClickSound();
    });
  });

  // Handle Unlock Simulation Button
  const unlockBtn = document.getElementById('confirm-unlock-btn');
  if (unlockBtn) {
    unlockBtn.addEventListener('click', () => {
      startRideSimulation();
    });
  }

  // End Trip Button
  const endTripBtn = document.getElementById('end-trip-btn');
  if (endTripBtn) {
    endTripBtn.addEventListener('click', () => {
      endRideSimulation();
    });
  }
}

window.openBookingModalForHub = function(hubId) {
  const hub = BLR_HUBS.find(h => h.id === hubId) || BLR_HUBS[0];
  selectedHub = hub;

  const modal = document.getElementById('booking-modal');
  const modalHubTitle = document.getElementById('modal-hub-title');
  const modalHubAddress = document.getElementById('modal-hub-address');
  const bikeSelectorContainer = document.getElementById('modal-bike-selector');

  if (modalHubTitle) modalHubTitle.textContent = hub.name;
  if (modalHubAddress) modalHubAddress.textContent = hub.landmark;

  // Render Bike selection chips
  if (bikeSelectorContainer && hub.bikes) {
    bikeSelectorContainer.innerHTML = hub.bikes.map((bike, idx) => `
      <div onclick="selectBike('${bike.id}', ${bike.battery}, '${bike.range}')" class="bike-chip cursor-pointer ${idx === 0 ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500' : 'border-slate-900 bg-white'} border-2 rounded-xl p-3 shadow-[2px_2px_0px_0px_#0f172a] transition-all">
        <div class="flex items-center justify-between font-bold text-xs text-slate-900">
          <span>${bike.id}</span>
          <span class="text-emerald-700">🔋 ${bike.battery}%</span>
        </div>
        <div class="text-[11px] text-slate-500 mt-1 font-medium">Range: ${bike.range}</div>
      </div>
    `).join('');
  }

  // Reset modal state
  document.getElementById('booking-pre-ride-state')?.classList.remove('hidden');
  document.getElementById('booking-active-ride-state')?.classList.add('hidden');
  document.getElementById('booking-completed-state')?.classList.add('hidden');

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  playClickSound();
  initIcons();
};

window.selectBike = function(bikeId, battery, range) {
  document.querySelectorAll('.bike-chip').forEach(c => {
    c.classList.remove('border-emerald-600', 'bg-emerald-50', 'ring-2', 'ring-emerald-500');
    c.classList.add('border-slate-900', 'bg-white');
  });
  event.currentTarget.classList.remove('border-slate-900', 'bg-white');
  event.currentTarget.classList.add('border-emerald-600', 'bg-emerald-50', 'ring-2', 'ring-emerald-500');
  playClickSound();
};

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  if (rideTimerInterval) {
    clearInterval(rideTimerInterval);
    rideTimerInterval = null;
  }
}

function startRideSimulation() {
  const preState = document.getElementById('booking-pre-ride-state');
  const activeState = document.getElementById('booking-active-ride-state');
  const unlockBtn = document.getElementById('confirm-unlock-btn');

  if (unlockBtn) {
    unlockBtn.innerHTML = `
      <span class="animate-spin inline-block mr-2">⚙️</span>
      Unlocking Smart Latch...
    `;
    unlockBtn.disabled = true;
  }

  setTimeout(() => {
    if (preState) preState.classList.add('hidden');
    if (activeState) activeState.classList.remove('hidden');
    
    playUnlockChime();
    isBikeUnlocked = true;
    rideSecondsElapsed = 0;

    // Start Live Ride Dashboard Counter
    if (rideTimerInterval) clearInterval(rideTimerInterval);
    rideTimerInterval = setInterval(() => {
      rideSecondsElapsed++;
      const mins = Math.floor(rideSecondsElapsed / 60);
      const secs = rideSecondsElapsed % 60;
      const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      
      const timerDisplay = document.getElementById('live-ride-timer');
      if (timerDisplay) timerDisplay.textContent = timeStr;

      // Simulated fare calculation
      const baseFare = 10;
      const currentFare = baseFare + (mins > 15 ? (mins - 15) * 1.5 : 0);
      const fareDisplay = document.getElementById('live-ride-fare');
      if (fareDisplay) fareDisplay.textContent = `₹${Math.round(currentFare)}`;

      // Simulated speed
      const speedDisplay = document.getElementById('live-ride-speed');
      if (speedDisplay) {
        const speed = Math.floor(18 + Math.sin(rideSecondsElapsed) * 4);
        speedDisplay.textContent = `${speed} km/h`;
      }
    }, 1000);

    if (unlockBtn) {
      unlockBtn.innerHTML = `⚡ Pay ₹10 & Unlock Bike`;
      unlockBtn.disabled = false;
    }
  }, 1200);
}

function endRideSimulation() {
  if (rideTimerInterval) {
    clearInterval(rideTimerInterval);
    rideTimerInterval = null;
  }

  playLockSound();
  const activeState = document.getElementById('booking-active-ride-state');
  const completedState = document.getElementById('booking-completed-state');

  if (activeState) activeState.classList.add('hidden');
  if (completedState) completedState.classList.remove('hidden');

  // Set final trip receipt
  const mins = Math.max(1, Math.floor(rideSecondsElapsed / 60));
  const finalFare = 10 + (mins > 15 ? (mins - 15) * 1.5 : 0);
  
  const tripDurationLabel = document.getElementById('receipt-trip-duration');
  const tripFareLabel = document.getElementById('receipt-trip-fare');
  if (tripDurationLabel) tripDurationLabel.textContent = `${mins} mins`;
  if (tripFareLabel) tripFareLabel.textContent = `₹${Math.round(finalFare)}`;
}

// -------------------------------------------------------------
// Student ID Verification Modal & Perk Simulator
// -------------------------------------------------------------
function initStudentVerification() {
  const studentBtn = document.getElementById('open-student-verification-btn');
  const modal = document.getElementById('student-verify-modal');
  const closeBtn = document.getElementById('close-student-modal-btn');
  const form = document.getElementById('student-verify-form');

  if (studentBtn && modal) {
    studentBtn.addEventListener('click', () => {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      playClickSound();
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const collegeInput = document.getElementById('student-college-input').value;
      const nameInput = document.getElementById('student-name-input').value;

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.innerHTML = `<span class="animate-spin inline-block mr-2">⚡</span> Verifying Edu ID...`;

      setTimeout(() => {
        submitBtn.innerHTML = `✅ Pass Issued! (20% OFF Active)`;
        submitBtn.classList.remove('bg-emerald-600');
        submitBtn.classList.add('bg-emerald-700');
        playUnlockChime();

        // Enable student toggle on calculator
        const studentToggle = document.getElementById('student-discount-toggle');
        if (studentToggle) {
          studentToggle.checked = true;
          studentToggle.dispatchEvent(new Event('change'));
        }

        setTimeout(() => {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
          submitBtn.innerHTML = `Verify & Claim Student Pass`;
          submitBtn.classList.remove('bg-emerald-700');
          submitBtn.classList.add('bg-emerald-600');
        }, 1200);
      }, 1000);
    });
  }
}

// -------------------------------------------------------------
// Neobrutalist FAQ Accordion
// -------------------------------------------------------------
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-accordion-item');
  items.forEach(item => {
    const header = item.querySelector('.faq-header');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');

    if (header && content) {
      header.addEventListener('click', () => {
        const isOpen = !content.classList.contains('hidden');

        // Close all others
        items.forEach(other => {
          other.querySelector('.faq-content')?.classList.add('hidden');
          const otherIcon = other.querySelector('.faq-icon');
          if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        });

        if (!isOpen) {
          content.classList.remove('hidden');
          if (icon) icon.style.transform = 'rotate(180deg)';
          playClickSound();
        } else {
          content.classList.add('hidden');
          if (icon) icon.style.transform = 'rotate(0deg)';
        }
      });
    }
  });
}

// -------------------------------------------------------------
// Real-Time BLR Live Rental Stream Simulation
// -------------------------------------------------------------
const LIVE_FEED_EVENTS = [
  "⚡ Kabir S. unlocked #ZM-808 at Koramangala 5th Block (₹10 slot)",
  "⚡ Ananya R. parked #ZM-990 safely at IISc Main Gate Booth",
  "⚡ Karthik V. completed a 2.4 km ride from Indiranagar Metro for ₹10",
  "⚡ Preethi M. verified Student Pass (Christ University) • 20% discount unlocked",
  "⚡ Rahul N. unlocked #ZM-204 at HSR Layout Sector 2",
  "⚡ Sneha D. returned helmet safely at Whitefield ITPL Hub • ₹0 penalty",
  "⚡ Tanmay P. unlocked #ZM-419 at Electronic City Phase 1"
];

function initLiveTicker() {
  const tickerEl = document.getElementById('live-activity-ticker-text');
  if (!tickerEl) return;

  let eventIdx = 0;
  setInterval(() => {
    eventIdx = (eventIdx + 1) % LIVE_FEED_EVENTS.length;
    tickerEl.style.opacity = '0';
    setTimeout(() => {
      tickerEl.textContent = LIVE_FEED_EVENTS[eventIdx];
      tickerEl.style.opacity = '1';
    }, 250);
  }, 4000);
}
