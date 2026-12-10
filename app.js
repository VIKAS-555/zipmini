/**
 * ZipMini - Bengaluru Electric Mini-Bike Rental
 * Interactive Core Application & Simulation Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initHeroBikePrototype();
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

// Interactive Hero Bike Prototype (Smart Latch & Cruise Toggle)
function initHeroBikePrototype() {
  const stage = document.getElementById('hero-bike-stage');
  const toggleBtn = document.getElementById('hero-latch-toggle');
  const label = document.getElementById('hero-latch-label');
  const dot = document.getElementById('hero-latch-dot');
  const led = document.getElementById('hero-latch-led');

  if (!stage) return;

  let unlocked = false;

  const toggleState = () => {
    unlocked = !unlocked;
    stage.classList.toggle('is-unlocked', unlocked);

    if (label) {
      label.textContent = unlocked
        ? 'Helmet Released • Cruising 22 km/h'
        : 'Smart Latch Armed • Tap to Test';
    }
    if (dot) {
      dot.classList.toggle('bg-emerald-500', !unlocked);
      dot.classList.toggle('bg-yellow-400', unlocked);
    }
    if (led) {
      led.setAttribute('fill', unlocked ? '#FDE047' : '#10B981');
    }

    if (unlocked) {
      playUnlockChime();
    } else {
      playLockSound();
    }
  };

  stage.addEventListener('click', toggleState);
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleState();
    }
  });
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleState);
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

// Bengaluru Hubs Dataset (All 18 Operational Hubs)
const BLR_HUBS = [
  {
    id: 'hub-koramangala',
    name: 'Koramangala 5th Block Hub',
    area: 'Koramangala, Near Jyoti Nivas College',
    zone: 'Koramangala',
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
    zone: 'IISc Malleshwaram',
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
    id: 'hub-christ',
    name: 'Christ University Central Hub',
    area: 'Hosur Main Road, Bhavani Nagar',
    zone: 'SG Palya / Dairy Circle',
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
    id: 'hub-rvce',
    name: 'RVCE Mysore Road Gate Booth',
    area: 'RV Vidyaniketan Post, Mysore Rd',
    zone: 'Kengeri / Pattanagere',
    type: 'university',
    lat: 12.9237,
    lng: 77.4987,
    availableBikes: 11,
    chargingPorts: 4,
    avgBattery: 94,
    pricing: '₹10 / 15m',
    landmark: '50m from Pattanagere Metro & RVCE Gate',
    bikes: [
      { id: 'ZM-⚡641', battery: 97, range: '57 km', status: 'Ready' },
      { id: 'ZM-⚡215', battery: 93, range: '51 km', status: 'Ready' },
      { id: 'ZM-⚡509', battery: 90, range: '48 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-pes',
    name: 'PES University Ring Road Hub',
    area: '100 Feet Ring Rd, Banashankari 3rd Stage',
    zone: 'Banashankari',
    type: 'university',
    lat: 12.9345,
    lng: 77.5345,
    availableBikes: 13,
    chargingPorts: 5,
    avgBattery: 95,
    pricing: '₹10 / 15m',
    landmark: 'Next to PES Main Auditorium Gate',
    bikes: [
      { id: 'ZM-⚡833', battery: 98, range: '59 km', status: 'Ready' },
      { id: 'ZM-⚡127', battery: 95, range: '54 km', status: 'Ready' },
      { id: 'ZM-⚡488', battery: 92, range: '50 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-stjosephs',
    name: "St. Joseph's University Booth",
    area: 'Lalbagh Road, Shanthala Nagar',
    zone: 'Richmond / Langford',
    type: 'university',
    lat: 12.9625,
    lng: 77.5964,
    availableBikes: 8,
    chargingPorts: 3,
    avgBattery: 91,
    pricing: '₹10 / 15m',
    landmark: 'Adjacent to Lalbagh Road Student Gate',
    bikes: [
      { id: 'ZM-⚡310', battery: 94, range: '52 km', status: 'Ready' },
      { id: 'ZM-⚡745', battery: 89, range: '47 km', status: 'Ready' },
      { id: 'ZM-⚡602', battery: 87, range: '45 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-indiranagar',
    name: 'Indiranagar 100ft Road Metro Hub',
    area: 'Indiranagar Metro Station Gate A',
    zone: 'Indiranagar',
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
      { id: 'ZM-⚡618', battery: 88, range: '46 km', status: 'Ready' },
      { id: 'ZM-⚡279', battery: 91, range: '49 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-mgroad',
    name: 'MG Road Boulevard Booth',
    area: 'MG Road Metro Station, Church St Exit',
    zone: 'MG Road / CBD',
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
      { id: 'ZM-⚡601', battery: 84, range: '42 km', status: 'Ready' },
      { id: 'ZM-⚡912', battery: 91, range: '50 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-majestic',
    name: 'Majestic Interchange Metro Hub',
    area: 'Nadaprabhu Kempegowda Station, Gate B',
    zone: 'Majestic CBD',
    type: 'metro',
    lat: 12.9757,
    lng: 77.5728,
    availableBikes: 15,
    chargingPorts: 4,
    avgBattery: 92,
    pricing: '₹10 / 15m',
    landmark: 'Outside Green/Purple Line Exit B',
    bikes: [
      { id: 'ZM-⚡190', battery: 95, range: '55 km', status: 'Ready' },
      { id: 'ZM-⚡445', battery: 91, range: '49 km', status: 'Ready' },
      { id: 'ZM-⚡708', battery: 89, range: '47 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-jayanagar',
    name: 'Jayanagar 4th Block Metro Hub',
    area: 'RV Road / Jayanagar 4th Block Complex',
    zone: 'Jayanagar',
    type: 'metro',
    lat: 12.9293,
    lng: 77.5802,
    availableBikes: 10,
    chargingPorts: 3,
    avgBattery: 93,
    pricing: '₹10 / 15m',
    landmark: 'Opposite Jayanagar Shopping Complex East Gate',
    bikes: [
      { id: 'ZM-⚡521', battery: 96, range: '56 km', status: 'Ready' },
      { id: 'ZM-⚡384', battery: 92, range: '51 km', status: 'Ready' },
      { id: 'ZM-⚡667', battery: 90, range: '48 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-banashankari',
    name: 'Banashankari Metro Terminal Hub',
    area: 'Kanakapura Rd, BSK TTMC Junction',
    zone: 'Banashankari',
    type: 'metro',
    lat: 12.9154,
    lng: 77.5736,
    availableBikes: 9,
    chargingPorts: 3,
    avgBattery: 91,
    pricing: '₹10 / 15m',
    landmark: 'Below Banashankari Metro Skywalk',
    bikes: [
      { id: 'ZM-⚡229', battery: 94, range: '52 km', status: 'Ready' },
      { id: 'ZM-⚡854', battery: 90, range: '48 km', status: 'Ready' },
      { id: 'ZM-⚡173', battery: 88, range: '46 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-yelachenahalli',
    name: 'Yelachenahalli Metro South Hub',
    area: 'Kanakapura Main Rd, JP Nagar 6th Phase',
    zone: 'JP Nagar South',
    type: 'metro',
    lat: 12.8961,
    lng: 77.5701,
    availableBikes: 6,
    chargingPorts: 2,
    avgBattery: 89,
    pricing: '₹10 / 15m',
    landmark: 'Near Green Line South Terminal Exit',
    bikes: [
      { id: 'ZM-⚡940', battery: 92, range: '50 km', status: 'Ready' },
      { id: 'ZM-⚡316', battery: 87, range: '45 km', status: 'Ready' },
      { id: 'ZM-⚡582', battery: 85, range: '43 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-hsr',
    name: 'HSR Layout Sector 2 Booth',
    area: '27th Main Road, HSR Sector 2',
    zone: 'HSR Layout',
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
      { id: 'ZM-⚡887', battery: 90, range: '48 km', status: 'Ready' },
      { id: 'ZM-⚡142', battery: 94, range: '53 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-whitefield',
    name: 'Whitefield ITPL Metro Booth',
    area: 'ITPL Main Road, Pattandur Agrahara',
    zone: 'Whitefield ITPL',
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
      { id: 'ZM-⚡554', battery: 91, range: '49 km', status: 'Ready' },
      { id: 'ZM-⚡678', battery: 89, range: '47 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-ecity',
    name: 'Electronic City Phase 1 Booth',
    area: 'Wipro Avenue / Infosys Gate 1',
    zone: 'Electronic City',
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
      { id: 'ZM-⚡303', battery: 93, range: '51 km', status: 'Ready' },
      { id: 'ZM-⚡755', battery: 95, range: '54 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-bellandur',
    name: 'Bellandur EcoSpace Fast-Swap Hub',
    area: 'Outer Ring Road, Bellandur',
    zone: 'Bellandur ORR',
    type: 'fast-charge',
    lat: 12.9260,
    lng: 77.6762,
    availableBikes: 13,
    chargingPorts: 6,
    avgBattery: 97,
    pricing: '₹10 / 15m',
    landmark: 'Right outside EcoSpace Main Skywalk',
    bikes: [
      { id: 'ZM-⚡261', battery: 99, range: '61 km', status: 'Ready' },
      { id: 'ZM-⚡497', battery: 96, range: '56 km', status: 'Ready' },
      { id: 'ZM-⚡815', battery: 94, range: '53 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-silkboard',
    name: 'Silk Board Junction Express Booth',
    area: 'Hosur Rd & ORR Cloverleaf',
    zone: 'Silk Board',
    type: 'fast-charge',
    lat: 12.9177,
    lng: 77.6238,
    availableBikes: 9,
    chargingPorts: 5,
    avgBattery: 94,
    pricing: '₹10 / 15m',
    landmark: 'BTM 2nd Stage Corner, 100m from Flyover',
    bikes: [
      { id: 'ZM-⚡368', battery: 96, range: '56 km', status: 'Ready' },
      { id: 'ZM-⚡711', battery: 93, range: '51 km', status: 'Ready' },
      { id: 'ZM-⚡540', battery: 92, range: '50 km', status: 'Ready' }
    ]
  },
  {
    id: 'hub-manyata',
    name: 'Manyata Tech Park Gate 2 Hub',
    area: 'Outer Ring Road, Nagawara',
    zone: 'Manyata Nagawara',
    type: 'fast-charge',
    lat: 13.0458,
    lng: 77.6203,
    availableBikes: 11,
    chargingPorts: 5,
    avgBattery: 96,
    pricing: '₹10 / 15m',
    landmark: 'Opposite Manyata Gate 2 Bus Bay',
    bikes: [
      { id: 'ZM-⚡624', battery: 98, range: '59 km', status: 'Ready' },
      { id: 'ZM-⚡159', battery: 95, range: '54 km', status: 'Ready' },
      { id: 'ZM-⚡893', battery: 93, range: '52 km', status: 'Ready' }
    ]
  }
];

let mapEngine = null; // 'maplibre' | 'leaflet'
let mapStyleMode = 'street'; // 'street' | 'satellite'
let maplibreMap = null;
let maplibreMarkers = [];
let maplibreUserMarker = null;
let leafletMap = null;
let leafletStreetLayer = null;
let leafletSatelliteLayer = null;
let mapMarkers = [];
let markerByHubId = {};
let userLocationMarker = null;
let userCoords = null;
let activeHubFilter = 'all';
let selectedHub = BLR_HUBS[0];

const OPENFREEMAP_STREET_STYLE = 'https://tiles.openfreemap.org/styles/liberty';
const SATELLITE_RASTER_STYLE = {
  version: 8,
  sources: {
    'esri-imagery': {
      type: 'raster',
      tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
      tileSize: 256,
      maxzoom: 18
    },
    'esri-labels': {
      type: 'raster',
      tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'],
      tileSize: 256,
      maxzoom: 18
    }
  },
  layers: [
    { id: 'esri-imagery-layer', type: 'raster', source: 'esri-imagery' },
    { id: 'esri-labels-layer', type: 'raster', source: 'esri-labels' }
  ]
};

// Haversine distance in km
function getDistanceKm(lat1, lng1, lat2, lng2) {
  const toRad = deg => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getFilteredAndSortedHubs(filter) {
  let list = filter === 'all'
    ? [...BLR_HUBS]
    : BLR_HUBS.filter(h => h.type === filter);

  if (userCoords) {
    list.sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity));
  }
  return list;
}

function buildHubPopupHtml(hub) {
  const distanceLine = typeof hub.distanceKm === 'number'
    ? `<div class="text-[11px] font-bold text-blue-700 mb-1">📍 ${hub.distanceKm.toFixed(1)} km from you</div>`
    : '';

  return `
    <div class="p-0.5 font-sans min-w-[205px]">
      <div class="flex items-center justify-between gap-2 border-b-2 border-slate-900 pb-1.5 mb-1.5 pr-4">
        <span class="text-xs font-black uppercase text-emerald-700 tracking-wider">ZipMini Hub</span>
        <span class="text-[10px] bg-yellow-300 font-bold px-1.5 py-0.5 rounded border border-slate-900">🟢 Active</span>
      </div>
      <h4 class="font-bold text-sm text-slate-900 leading-snug">${hub.name}</h4>
      <p class="text-xs text-slate-600 mt-0.5">${hub.landmark}</p>
      ${distanceLine}
      <div class="grid grid-cols-2 gap-1.5 my-2 bg-slate-100 p-1.5 rounded border border-slate-900">
        <div class="text-[11px] font-bold text-slate-700">⚡ ${hub.availableBikes} Bikes Ready</div>
        <div class="text-[11px] font-bold text-emerald-800">🔋 ${hub.avgBattery}% Avg</div>
      </div>
      <button onclick="openBookingModalForHub('${hub.id}')" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-1.5 px-2 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer">
        Reserve Bike @ ₹10 →
      </button>
    </div>
  `;
}

function buildHubPinElement(hub) {
  // Keep outer MapLibre marker element free of `relative` and `transition-transform`
  // so it never overrides MapLibre's `position: absolute` or `transform: translate(...)`.
  const markerRoot = document.createElement('div');
  markerRoot.className = 'zipmini-map-marker cursor-pointer select-none';
  markerRoot.innerHTML = `
    <div class="relative inline-flex flex-col items-center transition-transform duration-150 hover:scale-110">
      <div class="bg-emerald-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded-full border-2 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a] inline-flex items-center gap-1 whitespace-nowrap">
        <span class="w-2 h-2 rounded-full bg-slate-950 animate-ping"></span>
        <span>⚡ ${hub.availableBikes}</span>
      </div>
      <div class="w-2.5 h-2.5 bg-slate-900 rotate-45 -mt-1"></div>
    </div>
  `;
  return markerRoot;
}

function renderMapOfflineFallback(mapElement, reason) {
  mapElement.innerHTML = `
    <div class="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-grid-pattern">
      <div class="w-14 h-14 bg-yellow-300 border-2 border-slate-900 rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#0f172a] mb-4">
        <i data-lucide="map-pin-off" class="w-7 h-7 text-slate-950"></i>
      </div>
      <h4 class="font-display font-black text-lg text-slate-950">Interactive Map Tiles Unavailable</h4>
      <p class="text-xs text-slate-600 font-medium max-w-sm mt-1 mb-4">
        ${reason || 'Map tiles could not be loaded on this connection. You can still browse and book all 18 Bengaluru hubs from the list on the right.'}
      </p>
      <button type="button" onclick="retryInitMap()" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a] cursor-pointer">
        Retry Map Load
      </button>
    </div>
  `;
  const label = document.getElementById('map-telemetry-label');
  const dot = document.getElementById('map-telemetry-dot');
  if (label) label.textContent = 'Offline Fallback Mode • All 18 Hubs Bookable';
  if (dot) {
    dot.classList.remove('bg-emerald-500');
    dot.classList.add('bg-amber-500');
  }
  initIcons();
}

window.retryInitMap = function() {
  const mapElement = document.getElementById('blr-live-map');
  if (!mapElement) return;
  if (maplibreMap) {
    maplibreMap.remove();
    maplibreMap = null;
  }
  if (leafletMap) {
    leafletMap.remove();
    leafletMap = null;
  }
  mapEngine = null;
  mapElement.innerHTML = '';
  initMap();
};

// Primary Free Live Map API: OpenFreeMap Vector Tiles (MapLibre GL) with Esri/Leaflet fallback
function initMap() {
  const mapElement = document.getElementById('blr-live-map');
  if (!mapElement) return;

  renderHubCards(activeHubFilter);
  bindMapControls();

  if (typeof maplibregl !== 'undefined') {
    try {
      initMapLibreEngine(mapElement);
      return;
    } catch (err) {
      console.warn('MapLibre unavailable, falling back to Leaflet/Esri:', err);
    }
  }

  initLeafletFallbackMap(mapElement);
}

function initMapLibreEngine(mapElement) {
  mapEngine = 'maplibre';
  let loaded = false;

  maplibreMap = new maplibregl.Map({
    container: 'blr-live-map',
    style: mapStyleMode === 'satellite' ? SATELLITE_RASTER_STYLE : OPENFREEMAP_STREET_STYLE,
    center: [77.615, 12.955],
    zoom: 11.4,
    attributionControl: false
  });

  maplibreMap.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-left');

  maplibreMap.on('load', () => {
    loaded = true;
    maplibreMap?.resize();
    const label = document.getElementById('map-telemetry-label');
    if (label) {
      label.textContent = mapStyleMode === 'satellite'
        ? 'Live Satellite Imagery • 18 Hubs Active'
        : 'Live OpenFreeMap Vector API • 18 Hubs Active';
    }
    renderHubMarkers(activeHubFilter);
  });

  maplibreMap.on('error', (e) => {
    if (!loaded) {
      console.warn('OpenFreeMap failed to load, switching to Esri/Leaflet fallback:', e?.error || e);
      try { maplibreMap?.remove(); } catch (_) {}
      maplibreMap = null;
      mapElement.innerHTML = '';
      initLeafletFallbackMap(mapElement);
    }
  });

  setTimeout(() => maplibreMap?.resize(), 250);
  window.addEventListener('resize', () => maplibreMap?.resize());

  if ('IntersectionObserver' in window) {
    const mapSection = document.getElementById('hubs-map');
    if (mapSection) {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) {
          maplibreMap?.resize();
        }
      }, { threshold: 0.1 });
      observer.observe(mapSection);
    }
  }
}

function initLeafletFallbackMap(mapElement) {
  if (typeof L === 'undefined') {
    renderMapOfflineFallback(mapElement, 'Map libraries failed to load from CDN.');
    return;
  }

  try {
    mapEngine = 'leaflet';
    leafletMap = L.map('blr-live-map', {
      center: [12.955, 77.615],
      zoom: 12,
      zoomControl: true,
      attributionControl: false
    });

    // Esri World Street Map & Satellite Imagery layers (free, no API key required)
    leafletStreetLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      maxNativeZoom: 18
    });

    leafletSatelliteLayer = L.layerGroup([
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18,
        maxNativeZoom: 18
      }),
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18,
        maxNativeZoom: 18
      })
    ]);

    leafletStreetLayer.on('tileerror', () => {
      const label = document.getElementById('map-telemetry-label');
      if (label) label.textContent = 'Live Esri Map • Hub pins & list active';
    });

    if (mapStyleMode === 'satellite') {
      leafletSatelliteLayer.addTo(leafletMap);
    } else {
      leafletStreetLayer.addTo(leafletMap);
    }

    const label = document.getElementById('map-telemetry-label');
    if (label) {
      label.textContent = mapStyleMode === 'satellite'
        ? 'Live Satellite Imagery • 18 Hubs Active'
        : 'Live Esri Street Map • 18 Hubs Active';
    }

    renderHubMarkers(activeHubFilter);

    setTimeout(() => leafletMap?.invalidateSize(), 250);
    window.addEventListener('resize', () => leafletMap?.invalidateSize());

    if ('IntersectionObserver' in window) {
      const mapSection = document.getElementById('hubs-map');
      if (mapSection) {
        const observer = new IntersectionObserver((entries) => {
          if (entries.some(e => e.isIntersecting)) {
            leafletMap?.invalidateSize();
          }
        }, { threshold: 0.1 });
        observer.observe(mapSection);
      }
    }
  } catch (err) {
    console.error('Fallback map initialization failed:', err);
    renderMapOfflineFallback(mapElement);
  }
}

let mapControlsBound = false;
function bindMapControls() {
  if (mapControlsBound) return;
  mapControlsBound = true;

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

      activeHubFilter = btn.getAttribute('data-filter') || 'all';
      playClickSound();
      renderHubMarkers(activeHubFilter);
      renderHubCards(activeHubFilter);
      fitMapToVisibleMarkers();
    });
  });

  // GPS Locate Me Button
  const locateBtn = document.getElementById('locate-me-btn');
  if (locateBtn) {
    locateBtn.addEventListener('click', () => {
      locateNearestHub({ triggerBtn: locateBtn });
    });
  }

  // Clear GPS Sort Button
  const clearGpsBtn = document.getElementById('clear-gps-btn');
  if (clearGpsBtn) {
    clearGpsBtn.addEventListener('click', () => {
      userCoords = null;
      BLR_HUBS.forEach(h => { delete h.distanceKm; });
      if (maplibreUserMarker) {
        maplibreUserMarker.remove();
        maplibreUserMarker = null;
      }
      if (userLocationMarker && leafletMap) {
        leafletMap.removeLayer(userLocationMarker);
        userLocationMarker = null;
      }
      document.getElementById('gps-status-banner')?.classList.add('hidden');
      renderHubCards(activeHubFilter);
      renderHubMarkers(activeHubFilter);
      resetMapOverview();
      playClickSound();
    });
  }

  // Overview Reset Button
  const resetMapBtn = document.getElementById('reset-map-btn');
  if (resetMapBtn) {
    resetMapBtn.addEventListener('click', () => {
      resetMapOverview();
      playClickSound();
    });
  }

  // Street / Satellite Layer Switcher
  const streetBtn = document.getElementById('map-style-street');
  const satBtn = document.getElementById('map-style-satellite');
  if (streetBtn) {
    streetBtn.addEventListener('click', () => setMapStyleMode('street'));
  }
  if (satBtn) {
    satBtn.addEventListener('click', () => setMapStyleMode('satellite'));
  }
}

function setMapStyleMode(mode) {
  if (mapStyleMode === mode) return;
  mapStyleMode = mode;

  const streetBtn = document.getElementById('map-style-street');
  const satBtn = document.getElementById('map-style-satellite');
  const label = document.getElementById('map-telemetry-label');

  if (streetBtn && satBtn) {
    const isSat = mode === 'satellite';
    streetBtn.classList.toggle('bg-slate-900', !isSat);
    streetBtn.classList.toggle('text-white', !isSat);
    streetBtn.classList.toggle('font-black', !isSat);
    streetBtn.classList.toggle('bg-white', isSat);
    streetBtn.classList.toggle('text-slate-800', isSat);
    streetBtn.classList.toggle('font-bold', isSat);

    satBtn.classList.toggle('bg-slate-900', isSat);
    satBtn.classList.toggle('text-white', isSat);
    satBtn.classList.toggle('font-black', isSat);
    satBtn.classList.toggle('bg-white', !isSat);
    satBtn.classList.toggle('text-slate-800', !isSat);
    satBtn.classList.toggle('font-bold', !isSat);
  }

  if (mapEngine === 'maplibre' && maplibreMap) {
    maplibreMap.setStyle(mode === 'satellite' ? SATELLITE_RASTER_STYLE : OPENFREEMAP_STREET_STYLE);
    if (label) {
      label.textContent = mode === 'satellite'
        ? 'Live Satellite Imagery • 18 Hubs Active'
        : 'Live OpenFreeMap Vector API • 18 Hubs Active';
    }
  } else if (mapEngine === 'leaflet' && leafletMap) {
    if (mode === 'satellite') {
      if (leafletStreetLayer && leafletMap.hasLayer(leafletStreetLayer)) leafletMap.removeLayer(leafletStreetLayer);
      if (leafletSatelliteLayer) leafletSatelliteLayer.addTo(leafletMap);
      if (label) label.textContent = 'Live Satellite Imagery • 18 Hubs Active';
    } else {
      if (leafletSatelliteLayer && leafletMap.hasLayer(leafletSatelliteLayer)) leafletMap.removeLayer(leafletSatelliteLayer);
      if (leafletStreetLayer) leafletStreetLayer.addTo(leafletMap);
      if (label) label.textContent = 'Live Esri Street Map • 18 Hubs Active';
    }
  }

  playClickSound();
}

function closeAllMapPopups() {
  if (mapEngine === 'maplibre') {
    Object.values(markerByHubId).forEach(entry => {
      if (entry?.popup?.isOpen()) entry.popup.remove();
    });
  } else if (mapEngine === 'leaflet' && leafletMap) {
    leafletMap.closePopup();
  }
}

function resetMapOverview() {
  closeAllMapPopups();
  fitMapToVisibleMarkers();
  const resetBtn = document.getElementById('reset-map-btn');
  if (resetBtn) {
    resetBtn.classList.add('hidden');
    resetBtn.classList.remove('inline-flex');
  }
}

function fitMapToVisibleMarkers() {
  const visible = getFilteredAndSortedHubs(activeHubFilter);
  if (visible.length === 0) return;

  if (mapEngine === 'maplibre' && maplibreMap) {
    const bounds = new maplibregl.LngLatBounds();
    visible.forEach(h => bounds.extend([h.lng, h.lat]));
    maplibreMap.fitBounds(bounds, { padding: 55, maxZoom: 13, duration: 650 });
  } else if (mapEngine === 'leaflet' && leafletMap && mapMarkers.length > 0) {
    const group = L.featureGroup(mapMarkers);
    leafletMap.flyToBounds(group.getBounds().pad(0.12), { duration: 0.65, maxZoom: 13 });
  }
}

function locateNearestHub({ triggerBtn = null, onHubFound = null } = {}) {
  const banner = document.getElementById('gps-status-banner');
  const statusText = document.getElementById('gps-status-text');

  if (!navigator.geolocation) {
    if (banner && statusText) {
      banner.classList.remove('hidden');
      statusText.textContent = 'Geolocation is not supported in this browser. Showing Koramangala Hub.';
    }
    return;
  }

  const originalHtml = triggerBtn ? triggerBtn.innerHTML : null;
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.innerHTML = `<span class="animate-spin inline-block">⏳</span> <span>Locating...</span>`;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      userCoords = { lat: latitude, lng: longitude };

      BLR_HUBS.forEach(hub => {
        hub.distanceKm = getDistanceKm(latitude, longitude, hub.lat, hub.lng);
      });

      const sorted = [...BLR_HUBS].sort((a, b) => a.distanceKm - b.distanceKm);
      const nearest = sorted[0];

      // Reset filter to All so nearest hub is guaranteed visible
      activeHubFilter = 'all';
      document.querySelectorAll('.hub-filter-btn').forEach(b => {
        const isAll = b.getAttribute('data-filter') === 'all';
        b.classList.toggle('bg-emerald-600', isAll);
        b.classList.toggle('text-white', isAll);
        b.classList.toggle('shadow-[2px_2px_0px_0px_#0f172a]', isAll);
        b.classList.toggle('bg-white', !isAll);
        b.classList.toggle('text-slate-800', !isAll);
      });

      if (mapEngine === 'maplibre' && maplibreMap) {
        if (maplibreUserMarker) maplibreUserMarker.remove();
        const dotEl = document.createElement('div');
        dotEl.className = 'zipmini-map-marker';
        dotEl.innerHTML = `
          <div class="relative flex items-center justify-center w-6 h-6">
            <span class="w-6 h-6 rounded-full bg-blue-500/30 animate-ping absolute"></span>
            <span class="w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow-md relative"></span>
          </div>
        `;
        maplibreUserMarker = new maplibregl.Marker({ element: dotEl, anchor: 'center' })
          .setLngLat([longitude, latitude])
          .setPopup(new maplibregl.Popup({ offset: 12 }).setHTML('<div class="font-sans text-xs font-bold text-slate-900">📍 Your Current Location</div>'))
          .addTo(maplibreMap);
      } else if (mapEngine === 'leaflet' && leafletMap) {
        if (userLocationMarker) leafletMap.removeLayer(userLocationMarker);
        const userIcon = L.divIcon({
          className: 'user-gps-pin',
          html: `
            <div class="relative flex items-center justify-center">
              <span class="w-6 h-6 rounded-full bg-blue-500/30 animate-ping absolute"></span>
              <span class="w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow-md relative"></span>
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });
        userLocationMarker = L.marker([latitude, longitude], { icon: userIcon })
          .addTo(leafletMap)
          .bindPopup('<div class="font-sans text-xs font-bold text-slate-900">📍 Your Current Location</div>');
      }

      renderHubMarkers('all');
      renderHubCards('all');
      selectHubAndFocus(nearest.id);

      const distFromBlrCenter = getDistanceKm(latitude, longitude, 12.9716, 77.5946);
      if (banner && statusText) {
        banner.classList.remove('hidden');
        statusText.textContent = distFromBlrCenter > 35
          ? `You're outside Bengaluru (${Math.round(nearest.distanceKm)} km away) — showing closest entry hub: ${nearest.name}.`
          : `Nearest Hub: ${nearest.name} (${nearest.distanceKm.toFixed(1)} km away). All 18 hubs sorted by distance!`;
      }

      if (triggerBtn && originalHtml) {
        triggerBtn.disabled = false;
        triggerBtn.innerHTML = originalHtml;
        initIcons();
      }

      playUnlockChime();
      if (typeof onHubFound === 'function') onHubFound(nearest);
    },
    (err) => {
      if (banner && statusText) {
        banner.classList.remove('hidden');
        statusText.textContent = err.code === 1
          ? 'Location permission denied — showing default Bengaluru hub order.'
          : 'Could not detect GPS signal — showing default Bengaluru hub order.';
      }
      if (triggerBtn && originalHtml) {
        triggerBtn.disabled = false;
        triggerBtn.innerHTML = originalHtml;
        initIcons();
      }
    },
    { enableHighAccuracy: true, timeout: 7000, maximumAge: 60000 }
  );
}

function renderHubMarkers(filter) {
  const filtered = getFilteredAndSortedHubs(filter);

  if (mapEngine === 'maplibre' && maplibreMap) {
    maplibreMarkers.forEach(m => m.remove());
    maplibreMarkers = [];
    markerByHubId = {};

    filtered.forEach(hub => {
      const pinEl = buildHubPinElement(hub);
      const popup = new maplibregl.Popup({
        offset: 28,
        closeButton: true,
        maxWidth: '250px'
      }).setHTML(buildHubPopupHtml(hub));

      pinEl.addEventListener('click', () => {
        selectedHub = hub;
        highlightHubCard(hub.id);
      });

      const marker = new maplibregl.Marker({ element: pinEl, anchor: 'bottom' })
        .setLngLat([hub.lng, hub.lat])
        .setPopup(popup)
        .addTo(maplibreMap);

      markerByHubId[hub.id] = { marker, popup, hub };
      maplibreMarkers.push(marker);
    });
    return;
  }

  if (mapEngine === 'leaflet' && leafletMap) {
    mapMarkers.forEach(m => leafletMap.removeLayer(m));
    mapMarkers = [];
    markerByHubId = {};

    filtered.forEach(hub => {
      const customIcon = L.divIcon({
        className: 'custom-neo-pin',
        html: buildHubPinElement(hub).outerHTML,
        iconSize: [64, 32],
        iconAnchor: [32, 32]
      });

      const marker = L.marker([hub.lat, hub.lng], { icon: customIcon }).addTo(leafletMap);
      marker.bindPopup(buildHubPopupHtml(hub));
      marker.on('add', () => {
        const el = marker.getElement();
        if (el) {
          L.DomEvent.disableClickPropagation(el);
        }
      });
      marker.on('click', () => {
        selectedHub = hub;
        highlightHubCard(hub.id);
      });

      markerByHubId[hub.id] = marker;
      mapMarkers.push(marker);
    });
  }
}

function renderHubCards(filter) {
  const container = document.getElementById('hub-cards-container');
  if (!container) return;

  const filtered = getFilteredAndSortedHubs(filter);

  container.innerHTML = filtered.map((hub, idx) => {
    const distanceBadge = typeof hub.distanceKm === 'number'
      ? `<span class="inline-block text-[10px] font-black px-2 py-0.5 rounded-md border border-slate-900 ml-1 ${idx === 0 ? 'bg-yellow-300 text-slate-950' : 'bg-blue-100 text-blue-900'}">
          ${idx === 0 ? '★ Nearest • ' : '📍 '}${hub.distanceKm.toFixed(1)} km
        </span>`
      : '';

    return `
      <div id="card-${hub.id}" onclick="selectHubAndFocus('${hub.id}')" class="hub-list-card cursor-pointer bg-white rounded-xl p-4 border-2 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] hover:translate-x-1 transition-all">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex flex-wrap items-center mb-1">
              <span class="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded-md border border-slate-900">
                ${hub.type === 'university' ? '🎓 Campus Booth' : (hub.type === 'metro' ? '🚇 Metro Connect' : '⚡ Fast-Swap')}
              </span>
              ${distanceBadge}
            </div>
            <h4 class="font-bold text-base text-slate-900 leading-tight">${hub.name}</h4>
            <p class="text-xs text-slate-600 mt-1">${hub.landmark}</p>
          </div>
          <div class="text-right shrink-0">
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
          <button onclick="event.stopPropagation(); openBookingModalForHub('${hub.id}')" class="bg-slate-900 hover:bg-emerald-600 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors border border-slate-900 cursor-pointer">
            Book Now
          </button>
        </div>
      </div>
    `;
  }).join('');

  initIcons();
}

window.selectHubAndFocus = function(hubId) {
  const hub = BLR_HUBS.find(h => h.id === hubId);
  if (!hub) return;
  selectedHub = hub;
  highlightHubCard(hubId);

  if (mapEngine === 'maplibre' && maplibreMap) {
    closeAllMapPopups();
    const entry = markerByHubId[hubId];
    maplibreMap.flyTo({ center: [hub.lng, hub.lat], zoom: 14.5, duration: 750, essential: true });
    if (entry && entry.popup && entry.marker) {
      maplibreMap.once('moveend', () => {
        if (!entry.popup.isOpen()) entry.marker.togglePopup();
      });
    }
    const resetBtn = document.getElementById('reset-map-btn');
    if (resetBtn) {
      resetBtn.classList.remove('hidden');
      resetBtn.classList.add('inline-flex');
    }
  } else if (mapEngine === 'leaflet' && leafletMap) {
    const marker = markerByHubId[hubId];
    leafletMap.flyTo([hub.lat, hub.lng], 15, { duration: 0.75 });
    if (marker) {
      leafletMap.once('moveend', () => {
        marker.openPopup();
      });
    }
    const resetBtn = document.getElementById('reset-map-btn');
    if (resetBtn) {
      resetBtn.classList.remove('hidden');
      resetBtn.classList.add('inline-flex');
    }
  }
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
      refreshBookingModalPricing();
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
const RENTAL_PLANS = {
  quick: { id: 'quick', name: 'Quick Zip', basePrice: 10, durationLabel: '15 Mins', includedMins: 15, extraPerMin: 1.5 },
  day: { id: 'day', name: 'Day Pass', basePrice: 49, durationLabel: 'Unlimited 4h', includedMins: 240, extraPerMin: 0 },
  monthly: { id: 'monthly', name: 'Monthly Pass', basePrice: 499, durationLabel: '30 Days', includedMins: 43200, extraPerMin: 0 }
};

let rideTimerInterval = null;
let unlockTimeoutId = null;
let rideSecondsElapsed = 0;
let isBikeUnlocked = false;
let selectedBike = BLR_HUBS[0].bikes[0];
let selectedPlanKey = 'quick';
let activeRideLockedFare = 10;

function getEffectivePlanPrice(planKey) {
  const plan = RENTAL_PLANS[planKey] || RENTAL_PLANS.quick;
  return studentDiscountActive ? Math.round(plan.basePrice * 0.8) : plan.basePrice;
}

function formatRideDuration(totalSeconds) {
  if (totalSeconds < 60) {
    return `${totalSeconds} ${totalSeconds === 1 ? 'sec' : 'secs'}`;
  }
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins} ${mins === 1 ? 'min' : 'mins'}`;
}

function populateModalHubSelect(activeHubId) {
  const select = document.getElementById('modal-hub-select');
  if (!select) return;

  const sortedHubs = getFilteredAndSortedHubs('all');
  select.innerHTML = sortedHubs.map(hub => {
    const distSuffix = typeof hub.distanceKm === 'number' ? ` (${hub.distanceKm.toFixed(1)} km)` : '';
    return `<option value="${hub.id}">${hub.name}${distSuffix}</option>`;
  }).join('');
  select.value = activeHubId;
}

function updateModalHeaderAndBikes(hub) {
  selectedHub = hub;
  selectedBike = (hub.bikes && hub.bikes[0]) || { id: 'ZM-⚡808', battery: 95, range: '55 km' };

  const modalHubTitle = document.getElementById('modal-hub-title');
  const modalHubAddress = document.getElementById('modal-hub-address');
  const bikeSelectorContainer = document.getElementById('modal-bike-selector');

  if (modalHubTitle) modalHubTitle.textContent = hub.name;
  if (modalHubAddress) {
    const distPrefix = typeof hub.distanceKm === 'number' ? `${hub.distanceKm.toFixed(1)} km away • ` : '';
    modalHubAddress.textContent = `${distPrefix}${hub.landmark}`;
  }

  if (bikeSelectorContainer && hub.bikes) {
    bikeSelectorContainer.innerHTML = hub.bikes.map((bike, idx) => `
      <button type="button" data-bike-id="${bike.id}" onclick="selectBike('${bike.id}')" class="bike-chip text-left cursor-pointer ${idx === 0 ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500' : 'border-slate-900 bg-white'} border-2 rounded-xl p-3 shadow-[2px_2px_0px_0px_#0f172a] transition-all">
        <div class="flex items-center justify-between font-bold text-xs text-slate-900">
          <span>${bike.id}</span>
          <span class="text-emerald-700">🔋 ${bike.battery}%</span>
        </div>
        <div class="text-[11px] text-slate-500 mt-1 font-medium">Range: ${bike.range}</div>
      </button>
    `).join('');
  }

  populateModalHubSelect(hub.id);
  refreshBookingModalPricing();
}

function refreshBookingModalPricing() {
  const plan = RENTAL_PLANS[selectedPlanKey] || RENTAL_PLANS.quick;
  const price = getEffectivePlanPrice(selectedPlanKey);

  // Update plan cards with student discount if active
  document.querySelectorAll('.pricing-plan-option').forEach(option => {
    const key = option.getAttribute('data-plan');
    const priceEl = option.querySelector('.plan-price');
    if (key && priceEl) {
      priceEl.textContent = `₹${getEffectivePlanPrice(key)}`;
    }
    const isSelected = key === selectedPlanKey;
    option.classList.toggle('border-emerald-600', isSelected);
    option.classList.toggle('bg-emerald-50', isSelected);
    option.classList.toggle('ring-2', isSelected);
    option.classList.toggle('ring-emerald-500', isSelected);
    option.classList.toggle('border-slate-900', !isSelected);
    option.classList.toggle('bg-white', !isSelected);
  });

  const studentBadge = document.getElementById('modal-student-badge');
  if (studentBadge) {
    studentBadge.classList.toggle('hidden', !studentDiscountActive);
  }

  const summaryLabel = document.getElementById('modal-summary-label');
  if (summaryLabel && selectedBike) {
    summaryLabel.textContent = `${plan.name} • ${selectedBike.id}`;
  }

  const unlockBtn = document.getElementById('confirm-unlock-btn');
  if (unlockBtn && !unlockBtn.disabled) {
    const actionText = selectedPlanKey === 'monthly'
      ? `Activate Monthly Pass (₹${price}) & Unlock`
      : `Pay ₹${price} & Unlock Bike`;
    unlockBtn.innerHTML = `<i data-lucide="zap" class="w-5 h-5 fill-yellow-300 text-yellow-300"></i><span>${actionText}</span>`;
    initIcons();
  }
}

function initBookingModal() {
  const modal = document.getElementById('booking-modal');
  const closeBtn = document.getElementById('close-booking-modal-btn');
  const hubSelect = document.getElementById('modal-hub-select');
  const modalNearestBtn = document.getElementById('modal-nearest-hub-btn');

  document.querySelectorAll('.trigger-booking-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      openBookingModalForHub(selectedHub?.id || 'hub-koramangala');
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', closeBookingModal);
    // Close on dark backdrop click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeBookingModal();
      }
    });
  }

  // Close open modals with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && !modal.classList.contains('hidden')) {
        closeBookingModal();
      }
      const studentModal = document.getElementById('student-verify-modal');
      if (studentModal && !studentModal.classList.contains('hidden')) {
        studentModal.classList.add('hidden');
        studentModal.classList.remove('flex');
        document.body.style.overflow = '';
      }
    }
  });

  if (hubSelect) {
    hubSelect.addEventListener('change', (e) => {
      const nextHub = BLR_HUBS.find(h => h.id === e.target.value);
      if (nextHub) {
        updateModalHeaderAndBikes(nextHub);
        selectHubAndFocus(nextHub.id);
        playClickSound();
      }
    });
  }

  if (modalNearestBtn) {
    modalNearestBtn.addEventListener('click', () => {
      locateNearestHub({
        triggerBtn: modalNearestBtn,
        onHubFound: (nearestHub) => {
          updateModalHeaderAndBikes(nearestHub);
        }
      });
    });
  }

  // Handle plan selection buttons
  document.querySelectorAll('.pricing-plan-option').forEach(option => {
    option.addEventListener('click', () => {
      const planKey = option.getAttribute('data-plan');
      if (planKey && RENTAL_PLANS[planKey]) {
        selectedPlanKey = planKey;
        refreshBookingModalPricing();
        playClickSound();
      }
    });
  });

  const unlockBtn = document.getElementById('confirm-unlock-btn');
  if (unlockBtn) {
    unlockBtn.addEventListener('click', startRideSimulation);
  }

  const endTripBtn = document.getElementById('end-trip-btn');
  if (endTripBtn) {
    endTripBtn.addEventListener('click', endRideSimulation);
  }
}

window.openBookingModalForHub = function(hubId) {
  const hub = BLR_HUBS.find(h => h.id === hubId) || selectedHub || BLR_HUBS[0];
  const modal = document.getElementById('booking-modal');

  // Cancel any stale ride/unlock state before opening
  if (rideTimerInterval) {
    clearInterval(rideTimerInterval);
    rideTimerInterval = null;
  }
  if (unlockTimeoutId) {
    clearTimeout(unlockTimeoutId);
    unlockTimeoutId = null;
  }
  isBikeUnlocked = false;

  const unlockBtn = document.getElementById('confirm-unlock-btn');
  if (unlockBtn) unlockBtn.disabled = false;

  updateModalHeaderAndBikes(hub);

  document.getElementById('booking-pre-ride-state')?.classList.remove('hidden');
  document.getElementById('booking-active-ride-state')?.classList.add('hidden');
  document.getElementById('booking-completed-state')?.classList.add('hidden');

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  playClickSound();
  initIcons();
};

window.selectBike = function(bikeId) {
  const bike = selectedHub?.bikes?.find(b => b.id === bikeId);
  if (bike) {
    selectedBike = bike;
  }

  document.querySelectorAll('.bike-chip').forEach(chip => {
    const isMatch = chip.getAttribute('data-bike-id') === bikeId;
    chip.classList.toggle('border-emerald-600', isMatch);
    chip.classList.toggle('bg-emerald-50', isMatch);
    chip.classList.toggle('ring-2', isMatch);
    chip.classList.toggle('ring-emerald-500', isMatch);
    chip.classList.toggle('border-slate-900', !isMatch);
    chip.classList.toggle('bg-white', !isMatch);
  });

  refreshBookingModalPricing();
  playClickSound();
};

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  document.body.style.overflow = '';

  if (rideTimerInterval) {
    clearInterval(rideTimerInterval);
    rideTimerInterval = null;
  }
  if (unlockTimeoutId) {
    clearTimeout(unlockTimeoutId);
    unlockTimeoutId = null;
  }
  isBikeUnlocked = false;

  const unlockBtn = document.getElementById('confirm-unlock-btn');
  if (unlockBtn) {
    unlockBtn.disabled = false;
    refreshBookingModalPricing();
  }
}

function calculateCurrentRideFare(elapsedSeconds) {
  const plan = RENTAL_PLANS[selectedPlanKey] || RENTAL_PLANS.quick;
  const mins = Math.floor(elapsedSeconds / 60);
  const overtimeMins = Math.max(0, mins - plan.includedMins);
  return Math.round(activeRideLockedFare + overtimeMins * plan.extraPerMin);
}

function startRideSimulation() {
  const preState = document.getElementById('booking-pre-ride-state');
  const activeState = document.getElementById('booking-active-ride-state');
  const unlockBtn = document.getElementById('confirm-unlock-btn');
  const plan = RENTAL_PLANS[selectedPlanKey] || RENTAL_PLANS.quick;

  activeRideLockedFare = getEffectivePlanPrice(selectedPlanKey);

  if (unlockBtn) {
    unlockBtn.innerHTML = `
      <span class="animate-spin inline-block mr-2">⚙️</span>
      Unlocking Smart Latch...
    `;
    unlockBtn.disabled = true;
  }

  unlockTimeoutId = setTimeout(() => {
    unlockTimeoutId = null;
    if (preState) preState.classList.add('hidden');
    if (activeState) activeState.classList.remove('hidden');

    playUnlockChime();
    isBikeUnlocked = true;
    rideSecondsElapsed = 0;

    // Populate live HUD with actual selected Hub, Bike, and Plan
    const bikeBadge = document.getElementById('active-ride-bike-badge');
    const zoneBadge = document.getElementById('active-ride-zone-badge');
    const planBadge = document.getElementById('active-ride-plan-badge');
    const timerDisplay = document.getElementById('live-ride-timer');
    const fareDisplay = document.getElementById('live-ride-fare');
    const speedDisplay = document.getElementById('live-ride-speed');

    if (bikeBadge) bikeBadge.textContent = `RIDE IN PROGRESS • ${selectedBike.id}`;
    if (zoneBadge) zoneBadge.textContent = `🟢 Inside ${selectedHub.zone || selectedHub.area} Zone`;
    if (planBadge) {
      planBadge.innerHTML = `<i data-lucide="shield" class="w-3.5 h-3.5 text-emerald-400"></i> ${plan.name} • 🔋 <span id="live-ride-battery">${selectedBike.battery}%</span>`;
    }
    if (timerDisplay) timerDisplay.textContent = '00:00';
    if (fareDisplay) fareDisplay.textContent = `₹${activeRideLockedFare}`;
    if (speedDisplay) speedDisplay.textContent = '18 km/h';
    initIcons();

    if (rideTimerInterval) clearInterval(rideTimerInterval);
    rideTimerInterval = setInterval(() => {
      rideSecondsElapsed++;
      const mins = Math.floor(rideSecondsElapsed / 60);
      const secs = rideSecondsElapsed % 60;
      const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

      if (timerDisplay) timerDisplay.textContent = timeStr;
      if (fareDisplay) fareDisplay.textContent = `₹${calculateCurrentRideFare(rideSecondsElapsed)}`;
      if (speedDisplay) {
        const speed = Math.round(18 + Math.sin(rideSecondsElapsed * 0.45) * 3);
        speedDisplay.textContent = `${speed} km/h`;
      }
    }, 1000);

    if (unlockBtn) {
      unlockBtn.disabled = false;
      refreshBookingModalPricing();
    }
  }, 1000);
}

function endRideSimulation() {
  if (rideTimerInterval) {
    clearInterval(rideTimerInterval);
    rideTimerInterval = null;
  }
  isBikeUnlocked = false;

  playLockSound();
  const activeState = document.getElementById('booking-active-ride-state');
  const completedState = document.getElementById('booking-completed-state');
  const plan = RENTAL_PLANS[selectedPlanKey] || RENTAL_PLANS.quick;

  if (activeState) activeState.classList.add('hidden');
  if (completedState) completedState.classList.remove('hidden');

  const finalFare = calculateCurrentRideFare(rideSecondsElapsed);

  const hubLabel = document.getElementById('receipt-hub-name');
  const bikePlanLabel = document.getElementById('receipt-bike-plan');
  const tripDurationLabel = document.getElementById('receipt-trip-duration');
  const tripFareLabel = document.getElementById('receipt-trip-fare');

  if (hubLabel) hubLabel.textContent = selectedHub.name;
  if (bikePlanLabel) bikePlanLabel.textContent = `${selectedBike.id} • ${plan.name}`;
  if (tripDurationLabel) tripDurationLabel.textContent = formatRideDuration(rideSecondsElapsed);
  if (tripFareLabel) tripFareLabel.textContent = `₹${finalFare}`;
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
