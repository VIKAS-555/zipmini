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

