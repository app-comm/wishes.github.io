const $ = id => document.getElementById(id);
const sender = (new URLSearchParams(location.search).get('n') || '').trim().slice(0, 30);
$('name').textContent = sender || 'Someone special';

$('door').onclick = () => {
  $('door').classList.add('open');
  setTimeout(() => $('door').remove(), 1500);
};

function tick() {
  const now = new Date();
  if (now.getMonth() === 11 && now.getDate() >= 25) {
    $('count').textContent = "It's Christmas time! 🎉";
    return;
  }
  let s = Math.floor((new Date(now.getFullYear(), 11, 25) - now) / 1000);
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
  $('count').textContent = `${d} day${d === 1 ? '' : 's'}, ${h} hr, ${m} min, ${s % 60} sec to go`;
}
tick(); setInterval(tick, 1000);

let link = '';
const shown = sender || 'Someone special';
$('input').oninput = () => { $('name').textContent = $('input').value.trim() || shown; };
$('input').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); makeWish(); } };
const makeWish = () => {
  const name = $('input').value.trim();
  if (!name) return;
  const url = new URL(location.href);
  url.searchParams.set('n', name);
  link = url.href;
  $('name').textContent = name;
  $('form').hidden = true;
  $('share').hidden = false;
  scrollTo({ top: 0, behavior: 'smooth' });
};
$('make').onclick = makeWish;

const text = () => 'I have a Christmas surprise for you 🎄 Open your wish here: ' + link;
$('wa').onclick = () => location.href = 'https://wa.me/?text=' + encodeURIComponent(text());
$('more').onclick = async () => {
  try {
    if (navigator.share) await navigator.share({ text: text() });
    else { await navigator.clipboard.writeText(link); $('more').textContent = 'Link copied'; }
  } catch (err) {
    if (err.name !== 'AbortError') $('more').textContent = 'Could not share';
  }
};

const colours = ['#ff5a6e', '#ffd45c', '#5ee08c', '#63c7ff', '#ff9d4d'];
let n = 0;
document.querySelector('h2').innerHTML = ['Merry', 'Christmas'].map(word =>
  [...word].map(ch => `<span style="--c:${colours[n % 5]};--d:${-(n++) * 0.15}s">${ch}</span>`).join('')
).join('<br>');


const pics = ['images/edge-1.svg', 'images/edge-2.svg', 'images/edge-3.svg'];
const tilesPerSide = Math.ceil(innerHeight / 56 / pics.length) * pics.length;
for (const side of ['left', 'right']) {
  const bar = document.createElement('div');
  bar.className = 'edge ' + side;
  const run = document.createElement('div');
  for (let i = 0; i < tilesPerSide * 2; i++) {
    const im = new Image();
    im.src = pics[i % 3];
    im.alt = '';
    im.loading = 'lazy';
    im.decoding = 'async';
    run.append(im);
  }
  bar.append(run);
  document.body.append(bar);
}
