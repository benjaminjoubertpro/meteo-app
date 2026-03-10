const API_KEY = 'clé_API';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const inputVille = document.getElementById('inputVille');
const btnRecherche = document.getElementById('btnRecherche');
const carteMeteo = document.getElementById('carteMeteo');
const msgErreur = document.getElementById('msgErreur');
const texteErreur = document.getElementById('texteErreur');
const chargement = document.getElementById('chargement');

const nomVille = document.getElementById('nomVille');
const dateMeteo = document.getElementById('dateMeteo');
const temp = document.getElementById('temp');
const description = document.getElementById('description');
const iconeMeteo = document.getElementById('iconeMeteo');
const humidite = document.getElementById('humidite');
const vitesseVent = document.getElementById('vitesseVent');
const ressenti = document.getElementById('ressenti');

btnRecherche.addEventListener('click', lancerRecherche);
inputVille.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        lancerRecherche();
    }
});

window.addEventListener('load', () => {
    const derniereVille = localStorage.getItem('derniereVille');
    if (derniereVille) {
        inputVille.value = derniereVille;
        recupererMeteo(derniereVille);
    }
});

function lancerRecherche() {
    const ville = inputVille.value.trim();
    
    if (ville === '') {
        afficherErreur('Veuillez entrer le nom d\'une ville');
        return;
    }
    
    recupererMeteo(ville);
}

async function recupererMeteo(ville) {
    try {
        afficherChargement();
        cacherErreur();
        cacherCarte();
        
        const reponse = await fetch(
            `${API_URL}?q=${encodeURIComponent(ville)}&appid=${API_KEY}&units=metric&lang=fr`
        );
        
        if (!reponse.ok) {
            if (reponse.status === 404) {
                throw new Error('Ville non trouvée. Vérifiez l\'orthographe et réessayez.');
            } else if (reponse.status === 401) {
                throw new Error('Clé API invalide. Veuillez configurer votre clé API OpenWeatherMap.');
            } else {
                throw new Error('Erreur lors de la récupération des données météo.');
            }
        }
        
        const donnees = await reponse.json();
        afficherMeteo(donnees);
        localStorage.setItem('derniereVille', ville);
        changerFond(donnees.weather[0].main.toLowerCase());
        
    } catch (erreur) {
        afficherErreur(erreur.message);
    } finally {
        cacherChargement();
    }
}

function afficherMeteo(donnees) {
    nomVille.textContent = `${donnees.name}, ${donnees.sys.country}`;
    
    const maintenant = new Date();
    dateMeteo.textContent = formaterDate(maintenant);
    
    temp.textContent = `${Math.round(donnees.main.temp)}°C`;
    description.textContent = donnees.weather[0].description;
    
    const conditionMeteo = donnees.weather[0].main.toLowerCase();
    iconeMeteo.textContent = obtenirEmoji(conditionMeteo);
    
    humidite.textContent = `${donnees.main.humidity}%`;
    vitesseVent.textContent = `${Math.round(donnees.wind.speed * 3.6)} km/h`;
    ressenti.textContent = `${Math.round(donnees.main.feels_like)}°C`;
    
    afficherCarte();
}

function obtenirEmoji(condition) {
    const emojis = {
        'clear': '☀️',
        'clouds': '☁️',
        'rain': '🌧️',
        'drizzle': '🌦️',
        'thunderstorm': '⛈️',
        'snow': '❄️',
        'mist': '🌫️',
        'fog': '🌫️',
        'haze': '🌫️',
        'smoke': '💨',
        'dust': '💨',
        'sand': '💨',
        'ash': '🌋',
        'squall': '💨',
        'tornado': '🌪️'
    };
    
    return emojis[condition] || '🌤️';
}

function formaterDate(date) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('fr-FR', options);
}

function changerFond(meteo) {
    document.body.className = '';
    
    const classes = {
        'clear': 'clear-sky',
        'clouds': 'clouds',
        'rain': 'rain',
        'drizzle': 'drizzle',
        'thunderstorm': 'thunderstorm',
        'snow': 'snow',
        'mist': 'mist',
        'fog': 'fog',
        'haze': 'haze'
    };
    
    const classe = classes[meteo];
    if (classe) {
        document.body.classList.add(classe);
    }
}

function afficherCarte() {
    carteMeteo.classList.remove('hidden');
}

function cacherCarte() {
    carteMeteo.classList.add('hidden');
}

function afficherErreur(message) {
    texteErreur.textContent = message;
    msgErreur.classList.remove('hidden');
}

function cacherErreur() {
    msgErreur.classList.add('hidden');
}

function afficherChargement() {
    chargement.classList.remove('hidden');
}

function cacherChargement() {
    chargement.classList.add('hidden');
}
