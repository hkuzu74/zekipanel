import { Network } from '@capacitor/network';

const networkBox = document.getElementById('network');
const networkText = document.getElementById('networkText');

function showNetwork(status) {
  const connected = !!status.connected;
  networkBox.classList.toggle('online', connected);
  networkBox.classList.toggle('offline', !connected);
  const type = status.connectionType || 'unknown';
  const labels = { wifi: 'Wi-Fi bağlı', cellular: 'Hücresel veri bağlı', none: 'İnternet bağlantısı yok', unknown: 'Bağlantı türü bilinmiyor' };
  networkText.textContent = connected ? (labels[type] || 'İnternet bağlı') : labels.none;
}

async function initNetwork() {
  try {
    showNetwork(await Network.getStatus());
    Network.addListener('networkStatusChange', showNetwork);
  } catch (error) {
    networkText.textContent = 'Ağ bilgisi alınamadı';
    console.warn('Network plugin:', error);
  }
}
initNetwork();

const digital = document.getElementById('digitalClock');
const analog = document.getElementById('analogClock');
const toggle = document.getElementById('clockToggle');
const dateLine = document.getElementById('dateLine');
let analogMode = false;

function setClockMode() {
  analogMode = !analogMode;
  digital.hidden = analogMode;
  analog.hidden = !analogMode;
  toggle.textContent = analogMode ? 'Dijital saate geç' : 'Analog saate geç';
}
toggle.addEventListener('click', setClockMode);
digital.addEventListener('click', setClockMode);
analog.addEventListener('click', setClockMode);

function tick() {
  const now = new Date();
  digital.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()].map(n => String(n).padStart(2,'0')).join(':');
  dateLine.textContent = new Intl.DateTimeFormat('tr-TR', { weekday:'long', year:'numeric', month:'long', day:'numeric' }).format(now);
  document.getElementById('hourHand').style.transform = `translateX(-50%) rotate(${(now.getHours()%12)*30 + now.getMinutes()*.5}deg)`;
  document.getElementById('minuteHand').style.transform = `translateX(-50%) rotate(${now.getMinutes()*6 + now.getSeconds()*.1}deg)`;
  document.getElementById('secondHand').style.transform = `translateX(-50%) rotate(${now.getSeconds()*6}deg)`;
}
tick();
setInterval(tick, 1000);