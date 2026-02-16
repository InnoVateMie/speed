// Speed Test Simulation
const speedNumber = document.getElementById('speedNumber');
const statusText = document.getElementById('statusText');
const latencyValue = document.getElementById('latencyValue');
const uploadValue = document.getElementById('uploadValue');
const startBtn = document.getElementById('startBtn');
const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const detailedResults = document.getElementById('detailedResults');
const detailedInfo = document.getElementById('detailedInfo');
const expandBtn = document.getElementById('expandBtn');
const expandedSection = document.getElementById('expandedSection');

// Initialize
function init() {
  speedNumber.textContent = '0';
  statusText.textContent = 'Your internet speed is being measured...';
  startBtn.addEventListener('click', startTest);
  settingsBtn.addEventListener('click', toggleSettings);
  expandBtn.addEventListener('click', toggleExpandedInfo);
}

// Start Speed Test
function startTest() {
  startBtn.disabled = true;
  startBtn.textContent = 'Testing...';
  speedNumber.textContent = '0';
  statusText.textContent = 'Measuring your speed...';
  latencyValue.textContent = '-';
  uploadValue.textContent = '-';

  // Simulate speed test with progressive updates
  let currentSpeed = 0;
  const targetSpeed = Math.random() * 500 + 10; // Random speed between 10-510 Mbps
  const duration = 3000; // 3 seconds
  const startTime = Date.now();

  const interval = setInterval(() => {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out animation
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    currentSpeed = targetSpeed * easeProgress;

    speedNumber.textContent = currentSpeed.toFixed(1);

    if (progress >= 1) {
      clearInterval(interval);
      speedNumber.textContent = currentSpeed.toFixed(1);
      completeTest(currentSpeed);
    }
  }, 50);
}

function completeTest(speed) {
  statusText.textContent = 'Your internet speed is ' + speed.toFixed(1) + ' Mbps';

  // Set metrics
  const latency = Math.random() * 50 + 5; // 5-55ms
  latencyValue.textContent = latency.toFixed(0);

  const uploadSpeed = speed * (0.3 + Math.random() * 0.4); // 30-70% of download
  uploadValue.textContent = uploadSpeed.toFixed(1);

  // Update detailed info
  if (detailedResults.checked) {
    document.getElementById('serverValue').textContent = 'New York, USA';
    document.getElementById('ispValue').textContent = 'Your ISP Name';
    document.getElementById('ipValue').textContent = '192.168.1.1';
    document.getElementById('locationValue').textContent = 'United States';
  }

  startBtn.disabled = false;
  startBtn.textContent = 'Start Speed Test';
}

// Toggle Settings
function toggleSettings() {
  const isHidden = settingsPanel.style.display === 'none';
  settingsPanel.style.display = isHidden ? 'block' : 'none';
}

// Toggle Detailed Info Display
function toggleDetailedInfo() {
  if (detailedResults.checked) {
    detailedInfo.style.display = 'block';
  } else {
    detailedInfo.style.display = 'none';
    expandedSection.style.display = 'none';
    expandBtn.classList.remove('expanded');
  }
}

// Toggle Expanded Info Section
function toggleExpandedInfo() {
  const isExpanded = expandedSection.style.display === 'block';
  expandedSection.style.display = isExpanded ? 'none' : 'block';
  expandBtn.classList.toggle('expanded', !isExpanded);
}

// Language Selection
function changeLanguage() {
  const lang = document.getElementById('language').value;
  // Simple language switching (can be extended)
  const translations = {
    en: {
      'statusText': 'Your internet speed is being measured...',
      'startBtn': 'Start Speed Test',
      'settingsBtn': 'Settings',
      'latency': 'Latency',
      'upload': 'Upload Speed'
    },
    es: {
      'statusText': 'Se está midiendo tu velocidad de internet...',
      'startBtn': 'Iniciar prueba de velocidad',
      'settingsBtn': 'Configuración',
      'latency': 'Latencia',
      'upload': 'Velocidad de carga'
    },
    fr: {
      'statusText': 'Votre vitesse Internet est mesurée...',
      'startBtn': 'Démarrer le test de vitesse',
      'settingsBtn': 'Paramètres',
      'latency': 'Latence',
      'upload': 'Vitesse de téléchargement'
    },
    de: {
      'statusText': 'Ihre Internetgeschwindigkeit wird gemessen...',
      'startBtn': 'Geschwindigkeitstest starten',
      'settingsBtn': 'Einstellungen',
      'latency': 'Latenz',
      'upload': 'Upload-Geschwindigkeit'
    }
  };

  if (translations[lang]) {
    const t = translations[lang];
    // Apply translations (simplified)
    console.log('Language changed to:', lang);
  }
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', init);
