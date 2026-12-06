const params = new URLSearchParams(window.location.search);
const to = params.get('to');
if (to) {
  document.getElementById('namaTamu').innerText = to;
  document.getElementById('namaRSVP').value = to;
}

const targetDate = new Date('2027-03-14T08:00:00').getTime();
function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(0, targetDate - now);
  document.getElementById('d').innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById('h').innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  document.getElementById('m').innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  document.getElementById('s').innerText = Math.floor((diff % (1000 * 60)) / 1000);
}
updateCountdown();
setInterval(updateCountdown, 1000);

let isPlaying = false;
function bukaUndangan() {
  const cover = document.getElementById('cover');
  const isi = document.getElementById('isi');
  const menuNav = document.getElementById('menuNav');

  cover.style.display = 'none';
  isi.style.display = 'block';
  menuNav.style.display = 'flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!isPlaying) toggleMusik(true);
  startPetals();
}

function toggleAmplop() {
  const panel = document.getElementById('panelAmplop');
  panel.style.display = panel.style.display === 'flex' ? 'none' : 'flex';
}

let statusKehadiran = 'Hadir';
function pilihKehadiran(status) {
  statusKehadiran = status;
  const btnHadir = document.getElementById('btnHadir');
  const btnTidak = document.getElementById('btnTidakHadir');
  if (status === 'Hadir') {
    btnHadir.classList.add('active');
    btnTidak.classList.remove('active');
  } else {
    btnTidak.classList.add('active');
    btnHadir.classList.remove('active');
  }
}

function formatWaktuSekarang() {
  const d = new Date();
  const tgl = String(d.getDate()).padStart(2, '0');
  const bln = String(d.getMonth() + 1).padStart(2, '0');
  const thn = d.getFullYear();
  const jam = String(d.getHours()).padStart(2, '0');
  const mnt = String(d.getMinutes()).padStart(2, '0');
  return `${tgl}-${bln}-${thn} ${jam}:${mnt}`;
}

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function tambahUcapan() {
  const inputNama = document.getElementById('namaRSVP');
  const inputUcapan = document.getElementById('ucapanRSVP');
  const notif = document.getElementById('notifUcapan');
  const list = document.getElementById('daftarUcapan');

  const nama = inputNama.value.trim();
  const ucapan = inputUcapan.value.trim();

  if (!nama || !ucapan) {
    notif.style.display = 'block';
    return;
  }

  notif.style.display = 'none';

  const item = document.createElement('div');
  item.className = 'wish-item';
  item.innerHTML = `
    <div class="wish-avatar" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12zm0 2c-3.6 0-7.5 1.8-7.5 4.5V21h15v-2.5c0-2.7-3.9-4.5-7.5-4.5z"/></svg>
    </div>
    <div class="wish-content">
      <div class="wish-author">${escapeHTML(nama)} (${escapeHTML(statusKehadiran)})</div>
      <div class="wish-time">${formatWaktuSekarang()}</div>
      <div class="wish-text">${escapeHTML(ucapan)}</div>
    </div>
  `;

  list.prepend(item);
  inputUcapan.value = '';
}

function toggleMusik(forcePlay = false) {
  const audio = document.getElementById('musik');
  const btn = document.getElementById('btnMusik');
  if (forcePlay || !isPlaying) {
    audio.play().then(() => {
      isPlaying = true;
      btn.innerText = '❚❚';
    }).catch(() => {
      btn.innerText = '▶';
    });
  } else {
    audio.pause();
    isPlaying = false;
    btn.innerText = '▶';
  }
}

function kirimRSVP() {
  const nomorWA = '6285171630292';
  const nama = document.getElementById('namaRSVP').value.trim() || document.getElementById('namaTamu').innerText;
  const hadir = statusKehadiran === 'Hadir' ? 'InsyaAllah Hadir' : 'Mohon Maaf Berhalangan';
  const ucapan = document.getElementById('ucapanRSVP').value.trim();
  const pesan = `Assalamu'alaikum Husnul & Khoir, saya ${nama} (${hadir}). Ucapan & Doa: ${ucapan || '-'}`;
  window.open(`https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`, '_blank', 'noopener,noreferrer');
}

function salinRek() {
  const noRek = document.getElementById('noRekening').innerText.trim();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(noRek).then(() => alert('Nomor rekening tersalin!')).catch(() => fallbackCopy(noRek));
  } else {
    fallbackCopy(noRek);
  }
}

function fallbackCopy(text) {
  const temp = document.createElement('textarea');
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
  alert('Nomor rekening tersalin!');
}

const canvas = document.getElementById('petals');
const ctx = canvas.getContext('2d');
let petals = [];
let petalsOn = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function startPetals() {
  if (petalsOn) return;
  petalsOn = true;
  const colors = ['#ecd2be', '#f7e7da', '#d8b498', '#fff8f2'];
  for (let i = 0; i < 22; i++) {
    petals.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 5.5 + Math.random() * 7,
      speed: 0.6 + Math.random() * 1.1,
      angle: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
  animatePetals();
}

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  petals.forEach((p) => {
    p.y += p.speed;
    p.x += Math.sin(p.angle) * 0.8;
    p.angle += 0.02;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (p.y > canvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * canvas.width;
    }
  });
  if (petalsOn) requestAnimationFrame(animatePetals);
}
