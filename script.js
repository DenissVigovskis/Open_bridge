// --- TRANSLATIONS (i18n) ---
let currentLang = 'lv';

const translations = {
  lv: {
    appTitle: 'Open Bridge',
    tagline: 'Savieno vietējās sirdis un globālo prātu.',
    language: 'Valoda',
    yourSession: 'Jūsu Sesija',
    yourUserId: 'Jūsu lietotāja ID:',
    authenticating: 'Gaida autentifikāciju...',
    mapDiscoveryTitle: 'Kartē balstīta kopienu atklāšana',
    mapDiscoveryDesc: 'Karte rāda aktīvās kopienas un pievienotos lietotājus.',
    clickMarkerDefault: 'Noklikšķiniet uz atzīmes kartē, lai redzētu informāciju.',
    activeEventsTitle: 'Aktīvie Pasākumi',
    eventRigaTitle: 'Digitālo Nomadu Tikšanās (Rīga)',
    eventRigaDate: '2025. g. 5. novembris',
    eventPalermoTitle: 'Jaunuzņēmumu Prezentāciju Vakars (Palermo)',
    eventPalermoDate: '2025. g. 12. novembris',
    viewDetailsBtn: 'Skatīt Sīkāk',
    joinCommunityTitle: 'Pievienoties Kopienai',
    formNameLabel: 'Vārds',
    formProfessionLabel: 'Profesija/Interese',
    formCityLabel: 'Tava pilsēta',
    selectCityDefault: 'Izvēlieties pilsētu',
    otherCityOption: 'Cita vieta',
    submitButton: 'Iesniegt',

    communityIT: 'IT un Jaunuzņēmumi',
    eventsRiga: 'Digitālo Nomadu Tikšanās',
    descRiga: 'Aktīva kopiena, kas apvieno IT profesionāļus un jaunuzņēmumu entuziastus. Regulāras apmācības un tīklošanās pasākumi.',
    communityCreative: 'Radošais Centrs',
    eventsPalermo: 'Kultūras un Dizaina Darbnīcas',
    descPalermo: 'Kopiena māksliniekiem, dizaineriem un radošajiem profesionāļiem. Fokusā uz Eiropas sadarbības projektiem.',

    popupNextEvent: 'Nākamais pasākums:',
    popupViewDetails: 'Skatīt Sīkāk Kartē',
    popupCity: 'Pilsēta:',
    popupSendDM: 'Sūtīt ziņu (DM)',
    sidebarProf: 'Profesija:',
    sidebarArea: 'Galvenā joma:',
    welcomeMsg: 'Sveicināti Open Bridge!',
    profilesCount: (count) => `Pašlaik kopienai pievienojušies ${count} lietotāji (publiski profili). Redzami kā sarkanas atzīmes kartē.`,

    messageSelectCity: 'Lūdzu, izvēlieties Rīgu vai Palermo (šobrīd atbalstām tikai tās) vai atzīmējiet pilsētu!',
    messageSuccess: 'Paldies! Jūsu profils ir pievienots "Open Bridge" kopienai! Karte pārvietota, lai parādītu jūsu pilsētu.',
    messageError: 'Kļūda saglabāšanā. Mēģiniet vēlreiz.',
    messageMock: 'Paldies! Dati simulēti (nav saglabāti).'
  },
  en: {
    appTitle: 'Open Bridge',
    tagline: 'Connecting local hearts and global minds.',
    language: 'Language',
    yourSession: 'Your Session',
    yourUserId: 'Your User ID:',
    authenticating: 'Awaiting authentication...',
    mapDiscoveryTitle: 'Map-based Community Discovery',
    mapDiscoveryDesc: 'The map shows active communities and connected users.',
    clickMarkerDefault: 'Click on a marker on the map to see information.',
    activeEventsTitle: 'Active Events',
    eventRigaTitle: 'Digital Nomad Meetup (Riga)',
    eventRigaDate: 'November 5, 2025',
    eventPalermoTitle: 'Startup Pitch Night (Palermo)',
    eventPalermoDate: 'November 12, 2025',
    viewDetailsBtn: 'View Details',
    joinCommunityTitle: 'Join Community',
    formNameLabel: 'Name',
    formProfessionLabel: 'Profession/Interest',
    formCityLabel: 'Your City',
    selectCityDefault: 'Select City',
    otherCityOption: 'Other location',
    submitButton: 'Submit',

    communityIT: 'IT and Startups',
    eventsRiga: 'Digital Nomad Meetup',
    descRiga: 'An active community uniting IT professionals and startup enthusiasts. Regular training and networking events.',
    communityCreative: 'Creative Hub',
    eventsPalermo: 'Culture and Design Workshops',
    descPalermo: 'A community for artists, designers, and creative professionals. Focus on European collaboration projects.',

    popupNextEvent: 'Next event:',
    popupViewDetails: 'View Details on Map',
    popupCity: 'City:',
    popupSendDM: 'Send Message (DM)',
    sidebarProf: 'Profession:',
    sidebarArea: 'Main Area:',
    welcomeMsg: 'Welcome to Open Bridge!',
    profilesCount: (count) => `Currently, ${count} users have joined the community (public profiles). Visible as red markers on the map.`,

    messageSelectCity: 'Please select Riga or Palermo (currently only supported) or mark a city!',
    messageSuccess: 'Thank you! Your profile has been added to the "Open Bridge" community! Map moved to show your city.',
    messageError: 'Error saving data. Please try again.',
    messageMock: 'Thank you! Data simulated (not saved).'
  }
};

// Language setter
function setLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];

  // 1) Update all static HTML elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      if (!(el.tagName === 'INPUT' && el.type === 'text')) {
        el.textContent = t[key];
      }
    }
  });

  // 2) Button styles
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    if (btn.id === `lang-${lang}`) {
      btn.classList.remove('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
      btn.classList.add('bg-indigo-600', 'text-white');
    } else {
      btn.classList.remove('bg-indigo-600', 'text-white');
      btn.classList.add('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
    }
  });

  // 3) Reset info box
  resetCityInfoBox();
}
// expose for HTML buttons
window.setLanguage = setLanguage;

// Initialize language after DOM load
window.onload = () => {
  setLanguage(currentLang);
  // Ensure Leaflet map sizes correctly if already created
  if (typeof map !== 'undefined') {
    map.invalidateSize();
  }
};

// --- FIREBASE (optional/persistent mode) ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  onSnapshot,
  serverTimestamp,
  setLogLevel
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

setLogLevel('debug');

let db, auth, userId;
const appId = typeof window.__app_id !== 'undefined' ? window.__app_id : 'default-app-id';
const firebaseConfig = typeof window.__firebase_config !== 'undefined' ? JSON.parse(window.__firebase_config) : null;
const initialAuthToken = typeof window.__initial_auth_token !== 'undefined' ? window.__initial_auth_token : null;

if (firebaseConfig) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);

  async function authenticate() {
    try {
      if (initialAuthToken) {
        await signInWithCustomToken(auth, initialAuthToken);
      } else {
        await signInAnonymously(auth);
      }
      userId = auth.currentUser?.uid || crypto.randomUUID();

      const uidEl = document.getElementById('user-id-display');
      if (uidEl) uidEl.textContent = userId;

      setupFirestoreListener();
    } catch (error) {
      console.error("Firebase authentication failed:", error);
      userId = crypto.randomUUID();
    }
  }
  authenticate();
} else {
  console.error("Firebase config not available. App will run in non-persistent mode.");
  userId = crypto.randomUUID();
}

// --- MAP INITIALIZATION ---
const map = L.map('map').setView([47.0, 15.0], 4);
const userMarkersLayer = L.layerGroup().addTo(map);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap'
}).addTo(map);

map.invalidateSize();

// Geocoding data for selected cities
const cityCoordinates = {
  riga: [56.9496, 24.1052],
  palermo: [38.1157, 13.3615]
};

// Static city data
const cities = [
  {
    name: 'Rīga, Latvija',
    coords: [56.9496, 24.1052],
    communityKey: 'communityIT',
    eventsKey: 'eventsRiga',
    descriptionKey: 'descRiga',
    color: 'blue'
  },
  {
    name: 'Palermo, Itālija',
    coords: [38.1157, 13.3615],
    communityKey: 'communityCreative',
    eventsKey: 'eventsPalermo',
    descriptionKey: 'descPalermo',
    color: 'purple'
  }
];

// Create static community markers
cities.forEach(createCityMarker);

// Community marker
function createCityMarker(city) {
  const colorClass = city.color === 'blue' ? 'bg-indigo-600' : 'bg-purple-600';

  const customIcon = L.divIcon({
    className: 'city-marker-icon',
    html: `<div class="city-marker-dot ${colorClass}"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  const marker = L.marker(city.coords, { icon: customIcon });

  marker.on('popupopen', () => {
    const t = translations[currentLang];
    const popupContent = `
      <div class="font-bold text-lg">${city.name}</div>
      <div class="text-sm text-gray-700">${t[city.communityKey]}</div>
      <div class="text-xs text-gray-500 mt-2">${t.popupNextEvent} ${t[city.eventsKey]}</div>
      <button onclick="zoomToCity(${city.coords[0]}, ${city.coords[1]}, '${city.name}', '${city.descriptionKey}')"
              class="mt-3 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition duration-150">
        ${t.popupViewDetails}
      </button>
    `;
    marker.getPopup().setContent(popupContent);
  });

  marker.bindPopup('');
  marker.on('click', () => updateSidebar(city, true));
  marker.addTo(map);
}

// User marker (dynamic)
function createUserMarker(profile) {
  const coords = cityCoordinates[profile.city];
  if (!coords) return;

  const customIcon = L.divIcon({
    className: 'user-marker-container',
    html: '<div class="user-marker"></div>',
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });

  const offsetLat = (Math.random() - 0.5) * 0.05;
  const offsetLng = (Math.random() - 0.5) * 0.05;

  const marker = L.marker([coords[0] + offsetLat, coords[1] + offsetLng], { icon: customIcon });

  marker.on('popupopen', () => {
    const t = translations[currentLang];
    const popupContent = `
      <div class="font-bold text-base">${profile.name}</div>
      <div class="text-sm text-gray-700">${profile.profession}</div>
      <div class="text-xs text-gray-500 mt-2">${t.popupCity} ${profile.city.charAt(0).toUpperCase() + profile.city.slice(1)}</div>
      <button class="mt-3 text-xs font-semibold text-red-600 hover:text-red-800 transition duration-150">
        ${t.popupSendDM}
      </button>
    `;
    marker.getPopup().setContent(popupContent);
  });

  marker.bindPopup('');
  return marker;
}

// Expose for popup button
window.zoomToCity = (lat, lng, name, descriptionKey) => {
  map.setView([lat, lng], 10);
  const cityData = cities.find((c) => c.name === name) || { name, descriptionKey, communityKey: '', eventsKey: '' };
  updateSidebar(cityData, true);
};

function resetCityInfoBox() {
  const infoDiv = document.getElementById('city-info');
  infoDiv.classList.remove('border-green-500', 'bg-green-50');
  infoDiv.classList.add('border-indigo-500', 'bg-indigo-50');
  infoDiv.innerHTML = `<span data-i18n="clickMarkerDefault">${translations[currentLang].clickMarkerDefault}</span>`;
}

// Sidebar updater
function updateSidebar(data, isCity) {
  const t = translations[currentLang];
  const infoDiv = document.getElementById('city-info');

  infoDiv.classList.remove('border-indigo-500', 'bg-indigo-50');
  infoDiv.classList.add('border-green-500', 'bg-green-50');

  let name, description, community;

  if (isCity) {
    name = data.name;
    description = t[data.descriptionKey];
    community = t[data.communityKey];
  } else {
    name = data.name;
    description = `${t.sidebarProf} ${data.profession}. ${t.popupCity} ${data.city.charAt(0).toUpperCase() + data.city.slice(1)}`;
    community = '';
  }

  infoDiv.innerHTML = `
    <p class="font-semibold">${name}</p>
    <p class="text-xs mt-1">${description}</p>
    ${community ? `<p class="text-xs mt-1">${t.sidebarArea} ${community}</p>` : ''}
  `;
}

// --- FORM + FIRESTORE ---
const form = document.getElementById('join-form');
const formMessage = document.getElementById('form-message');
const PUBLIC_COLLECTION_PATH = `artifacts/${appId}/public/data/community_profiles`;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  formMessage.classList.add('hidden');
  const t = translations[currentLang];

  const name = document.getElementById('name').value;
  const profession = document.getElementById('profession').value;
  const city = document.getElementById('city-select').value;

  if (city === '' || city === 'other') {
    showMessage(t.messageSelectCity, 'text-red-600');
    return;
  }

  const userData = {
    name,
    profession,
    city,
    joinedAt: serverTimestamp(),
    userId
  };

  if (db) {
    try {
      await addDoc(collection(db, PUBLIC_COLLECTION_PATH), userData);
      const coordsToZoom = cityCoordinates[city];
      if (coordsToZoom) map.setView(coordsToZoom, 12);
      showMessage(t.messageSuccess, 'text-green-600');
      form.reset();
    } catch (error) {
      console.error('Kļūda, saglabājot datus Firestore:', error);
      showMessage(t.messageError, 'text-red-600');
    }
  } else {
    console.log('Mock data submitted:', userData);
    showMessage(t.messageMock, 'text-orange-600');
    form.reset();
  }
});

function showMessage(message, colorClass) {
  formMessage.textContent = message;
  formMessage.className = `mt-3 text-center font-medium ${colorClass}`;
  formMessage.classList.remove('hidden');
  setTimeout(() => formMessage.classList.add('hidden'), 7000);
}

// Real-time profiles
function setupFirestoreListener() {
  if (!db || !userId) return;

  const q = query(collection(db, PUBLIC_COLLECTION_PATH));

  onSnapshot(
    q,
    (snapshot) => {
      const profiles = [];
      userMarkersLayer.clearLayers();

      snapshot.forEach((doc) => {
        const profile = doc.data();
        profiles.push(profile);

        if (cityCoordinates[profile.city]) {
          const marker = createUserMarker(profile);
          if (marker) userMarkersLayer.addLayer(marker);
        }
      });

      const t = translations[currentLang];
      document.getElementById('city-info').innerHTML = `
        <p class="font-semibold">${t.welcomeMsg}</p>
        <p class="text-xs mt-1">${t.profilesCount(profiles.length)}</p>
      `;
    },
    (error) => {
      console.error('Kļūda, klausoties datus:', error);
    }
  );
}
