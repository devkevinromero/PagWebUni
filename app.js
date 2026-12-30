/* =====================================================
   CONFIGURACIÓN — cambia solo estas líneas
   ===================================================== */
const SUPABASE_URL = "https://eigjqfcskkpooswrmuqz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_xL-WRiWj8xllbS-qzjJgZg_Cv_5OVPG";
const ADMIN_EMAIL = "kestebanrquevedo@gmail.com";

// Frase corta de la pantalla de inicio (pon la tuya)
const FRASE_LOGIN = "Aquí guardo lo que no quiero olvidar.";

// Cartas que NO se marcan como "nueva" para nadie (poner su fecha AAAA-MM-DD).
// La carta siguiente que se suba sí se marca como siempre.
const SIN_AVISO_NUEVA = ["2026-07-13"];

// Categorías de cartas: nombre en el menú y textos fijos de la plantilla
// (título arriba de la carta y firma abajo). Se cambian aquí.
const CATEGORIAS = {
  ella: { nombre: "Para ella", titulo: "Zoe F.", firma: "Watari R. " },
  el: { nombre: "Para él", titulo: "Watari R.", firma: "Zoe F. " },
};

// Diseño de las cartas en modo "solo texto": una hoja de papel sobre fondo crema
const CSS_CARTA = `
* { -webkit-tap-highlight-color: transparent; }
html, body { margin: 0; }
body {
  padding: 22px 14px 56px;
  background: #f4eee3;
}
.hoja {
  max-width: 640px;
  margin: 0 auto;
  padding: 26px 26px 18px;
  background: #fffdf9;
  border-radius: 10px;
  box-shadow: 0 2px 16px rgba(120, 95, 60, 0.13);
  animation: aparecer 0.8s ease both;
}
h1 {
  font-family: 'Dancing Script', cursive;
  text-align: center;
  color: #FFD700;
}
.Text {
  text-align: center;
  font-family: 'Dancing Script', cursive;
  line-height: 1.5;
  padding: 0 4px;
  overflow-wrap: anywhere;
  text-wrap: pretty;
}
.watari {
  text-align: right;
  font-family: 'Dancing Script', cursive;
  color: black;
}
h6 {
  font-family: Courier New;
}
.enlace {
  text-align: center;
  font-family: 'Courier New', Courier, monospace;
  font-size: 15px;
  line-height: 1.5;
  margin: 4px 0 14px;
}
.enlace a { color: #111; text-decoration-color: #111; }
.fila-img { display: flex; justify-content: space-between; gap: 10px; margin: 16px 0; }
.fila-img img { width: 80px; height: 80px; margin: 0; object-fit: cover; border-radius: 15px; }
img.foto { width: 150px; height: 150px; object-fit: cover; border-radius: 20px; margin: 16px auto; }
.analisis { font-family: 'Courier New', Courier, monospace; line-height: 1.55; }
.poema-pagina { font-family: 'Dancing Script', cursive; line-height: 1.55; }
.poema-pagina h4 { margin: 0 0 10px 20px; }
.sobre { display: block; width: 90px; margin: 14px auto 0; }
.sobre g { fill: #000; transition: fill 0.8s; }
.sobre g:hover { fill: purple; }
.hoja[hidden] { display: none; }
img {
  max-width: 100%;
  display: block;
  margin: 12px auto;
}
.Text img { border-radius: 14px; }
@keyframes aparecer {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .hoja { animation: none; }
}
`;

// Fuente de las cartas: se descarga igual en celular y en PC
// (la palabra "cursive" sola cambia según el sistema, por eso se veía distinta)
const FUENTE_CARTA =
  "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&display=swap";

// Pie de "me gusta" + chulitos (iconos de Material Icons, Google, licencia Apache 2.0)
const SVG_CORAZON =
  '<svg class="pw-corazon" viewBox="0 0 24 24" aria-hidden="true">' +
  '<path class="pw-lleno" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>' +
  '<path class="pw-vacio" d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/></svg>';
const SVG_CHULO_1 =
  '<svg viewBox="0 4 24 16" fill="currentColor" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/></svg>';
const SVG_CHULO_2 =
  '<svg viewBox="0 4 24 16" fill="currentColor" aria-hidden="true"><path d="M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41 6 19l1.41-1.41L1.83 12 .41 13.41z"/></svg>';

const CSS_PIE = `
.pw-pie { display: none; align-items: center; gap: 8px; font-family: 'Courier New', Courier, monospace; box-sizing: border-box; }
.pw-on .pw-pie { display: flex; animation: pw-sale 0.6s ease both; }
@keyframes pw-sale { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
.pw-pie .pw-mg { all: unset; box-sizing: border-box; display: flex; align-items: center; justify-content: center; gap: 5px; min-width: 40px; height: 38px; padding: 0 9px; border-radius: 999px; cursor: pointer; color: #b0283f; font: bold 13px 'Courier New', Courier, monospace; -webkit-tap-highlight-color: transparent; transition: background 0.25s; }
.pw-pie .pw-mg:active { background: rgba(210, 59, 82, 0.12); }
.pw-pie .pw-mg:focus-visible { outline: 2px solid #cdb7ea; outline-offset: 2px; }
.pw-corazon { width: 23px; height: 23px; display: block; overflow: visible; }
.pw-corazon path { fill: #d23b52; }
.pw-lleno { transform-origin: 12px 12px; transform: scale(0); opacity: 0; transition: transform 0.35s cubic-bezier(0.34, 1.7, 0.5, 1), opacity 0.2s ease; }
.pw-mg.pw-activa .pw-lleno { transform: scale(1); opacity: 1; }
@keyframes pw-pop { 0% { transform: scale(1); } 40% { transform: scale(1.32); } 100% { transform: scale(1); } }
.pw-mg.pw-pop .pw-corazon { animation: pw-pop 0.5s cubic-bezier(0.34, 1.6, 0.5, 1); }
.pw-pie .pw-otro { flex: 1; min-width: 0; font-size: 12px; color: #8a7f70; line-height: 1.3; }
.pw-pie .pw-chulos { display: flex; align-items: center; margin-left: auto; color: #a39a8d; transition: color 0.5s ease; }
.pw-pie .pw-chulos svg { height: 15px; width: auto; display: block; }
.pw-pie .pw-chulos[data-n="3"] { color: #9b1c31; }
@media (prefers-reduced-motion: reduce) { .pw-on .pw-pie, .pw-mg.pw-pop .pw-corazon { animation: none; } }
`;

// código del visor: pinta el pie con lo que manda la página y le avisa cuando tocan el corazón
const JS_PIE =
  `<script>(function(){var C1=${JSON.stringify(SVG_CHULO_1)},C2=${JSON.stringify(SVG_CHULO_2)},T={1:"Enviada",2:"Recibida",3:"Leída"},est={};` +
  `function pintar(){document.body.classList.add("pw-on");document.querySelectorAll(".pw-pie").forEach(function(p){var s=est[p.dataset.id];if(!s)return;` +
  `var b=p.querySelector(".pw-mg");b.classList.toggle("pw-activa",!!s.mio);b.setAttribute("aria-pressed",s.mio?"true":"false");` +
  `p.querySelector(".pw-otro").textContent=s.txt||"";p.querySelector(".pw-n").textContent=s.cnt||"";` +
  `var c=p.querySelector(".pw-chulos");c.dataset.n=s.n||0;c.innerHTML=s.n==1?C1:s.n>1?C2:"";c.title=T[s.n]||""})}` +
  `window.addEventListener("message",function(e){var m=e.data;if(!m||m.app!=="pw"||m.t!=="estado")return;est=m.items||{};pintar()});` +
  `document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".pw-mg");if(!b)return;var p=b.closest(".pw-pie");` +
  `b.classList.remove("pw-pop");if(!b.classList.contains("pw-activa")){b.offsetWidth;b.classList.add("pw-pop")}parent.postMessage({app:"pw",t:"gusto",id:p.dataset.id},"*")});` +
  `parent.postMessage({app:"pw",t:"listo"},"*")})();<\/script>`;

const htmlPie = (id) =>
  `<div class="pw-pie" data-id="${id}"><button type="button" class="pw-mg" aria-pressed="false" aria-label="Me gusta">${SVG_CORAZON}<span class="pw-n"></span></button>` +
  `<span class="pw-otro"></span><span class="pw-chulos" data-n="0"></span></div>`;

// Diseño del portafolio de Spotify: tarjetas suaves sobre fondo crema
const CSS_PORTAFOLIO = `
* { -webkit-tap-highlight-color: transparent; }
button, a { outline: none; }
button:focus-visible, a:focus-visible { outline: 2px solid #cdb7ea; outline-offset: 2px; }
html, body { margin: 0; }
body {
  background: #fbf6ec;
  padding-bottom: 60px;
}
.contenedor {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 4px 0 6px;
}
.svg-button img {
  width: 75px;
  height: auto;
  border: 2px solid #1DB954;
  border-radius: 30px;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.svg-button img:hover {
  transform: scale(1.05);
}
p {
  text-align: center;
  font-family: 'Courier New', Courier, monospace;
}
.encabezado {
  padding: 35px 0 10px;
  text-align: center;
}
.banner-spotify {
  width: 200px;
  max-width: 80%;
  height: auto;
  display: block;
  margin: 0 auto;
}
.lista {
  max-width: 640px;
  margin: 18px auto 0;
  padding: 0 14px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.tarjeta {
  background: #fffdf9;
  border: 1px solid #eadfce;
  border-radius: 18px;
  padding: 20px 22px 10px;
  box-shadow: 0 2px 12px rgba(120, 95, 60, 0.08);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  animation: aparecer 0.6s ease both;
  animation-delay: calc(var(--i) * 70ms);
}
.tarjeta:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(120, 95, 60, 0.14);
}
.titulo {
  margin: 0 0 12px;
  font-size: 1.05em;
  font-weight: bold;
}
.desc {
  line-height: 1.55;
}
.nueva {
  display: inline-block;
  padding: 2px 12px;
  border-radius: 999px;
  background: #eee8de;
  color: #6b6256;
  font-family: 'Courier New', Courier, monospace;
  font-size: 12px;
  font-weight: bold;
}
${CSS_PIE}
.tarjeta .pw-pie { margin: 6px -6px 6px; }
.tarjeta.cat-ella { border-left: 4px solid #b39ddb; }
.tarjeta.cat-el { border-left: 4px solid #90b8e3; }
.etiquetas {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.chip {
  display: inline-block;
  padding: 2px 12px;
  border-radius: 999px;
  font-family: 'Courier New', Courier, monospace;
  font-size: 12px;
  font-weight: bold;
}
.chip.cat-ella { background: #e9ddf7; color: #5a3d86; }
.chip.cat-el { background: #dcebfa; color: #35618f; }
.nueva { margin: 0 0 0 auto; }
.cabeza { display: flex; align-items: center; gap: 14px; }
.cabeza .titulo { flex: 1; min-width: 0; }
.caratula {
  width: 88px; height: 88px; flex-shrink: 0; margin: 0 0 12px; padding: 0;
  border-radius: 14px; object-fit: cover; box-shadow: 0 2px 8px rgba(80, 60, 30, 0.2);
  opacity: 0; transform: scale(0.92);
  transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.22, 0.8, 0.3, 1);
}
.caratula.cargada { opacity: 1; transform: none; }
.caratula[hidden] { display: none; }
.contenedor { gap: 10px; flex-wrap: wrap; }
.escuchar {
  padding: 9px 16px; border-radius: 999px; border: 1px solid #d6c4ee;
  background: #f4effa; color: #4a2f72; cursor: pointer;
  font-family: 'Courier New', Courier, monospace; font-size: 13px; font-weight: bold;
  transition: transform 0.2s ease, background 0.25s;
}
.escuchar:hover { transform: scale(1.04); background: #ece2f8; }
.escuchar:active { transform: scale(0.97); }
.reproductor {
  overflow: hidden; max-height: 0; opacity: 0; margin: 0;
  transition: max-height 0.45s cubic-bezier(0.22, 0.8, 0.3, 1), opacity 0.35s ease, margin 0.35s ease;
}
.reproductor.abierto { max-height: 170px; opacity: 1; margin: 4px 0 12px; }
.reproductor iframe { width: 100%; height: 152px; border: 0; border-radius: 12px; display: block; }
.filtros {
  max-width: 640px;
  margin: 14px auto 0;
  padding: 0 14px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}
.filtro {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid #eadfce;
  background: #fffdf9;
  color: #6b6256;
  font-family: 'Courier New', Courier, monospace;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.25s, color 0.25s, border-color 0.25s;
}
.filtros { position: relative; }
.filtro { position: relative; z-index: 1; }
.filtro.activa { color: #111; font-weight: bold; background: transparent; border-color: transparent; }
.filtro.activa.cat-ella { color: #4a2f72; }
.filtro.activa.cat-el { color: #2b4f78; }
.deslizador {
  position: absolute;
  z-index: 0;
  top: 0;
  left: 0;
  height: 0;
  width: 0;
  border-radius: 999px;
  background: #eee8de;
  border: 1px solid #d9cfbf;
  box-sizing: border-box;
  transition: transform 0.4s cubic-bezier(0.34, 1.4, 0.5, 1), width 0.4s cubic-bezier(0.34, 1.4, 0.5, 1), background 0.3s, border-color 0.3s;
  pointer-events: none;
}
.deslizador.cat-ella { background: #e9ddf7; border-color: #d6c4ee; }
.deslizador.cat-el { background: #dcebfa; border-color: #b9d3ee; }
.tarjeta[hidden] { display: none; }
.tarjeta.reaparece { animation: aparecer 0.45s cubic-bezier(0.22, 0.8, 0.3, 1) both; animation-delay: calc(var(--j, 0) * 60ms); }
@keyframes aparecer {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .tarjeta, .tarjeta.reaparece { animation: none; transition: none; }
  .deslizador, .reproductor, .caratula { transition: none; }
}
`;
// Diseño del contador: mismo papel crema y letra manuscrita que las cartas
const CSS_CONTADOR = `
html, body { margin: 0; min-height: 100%; }
body { background: #fbf6ec; font-family: 'Courier New', Courier, monospace; color: #111; }
.caja { max-width: 560px; margin: 0 auto; padding: 80px 18px 60px; text-align: center; animation: aparecer .8s ease both; }
.corazon { font-size: 44px; color: #c9a7e8; animation: latir 2.4s ease-in-out infinite; }
h1 { font-family: 'Dancing Script', cursive; color: #6b5d4d; font-size: 40px; margin: 6px 0 2px; }
.desde { color: #8a7f70; font-size: 13px; margin: 0 0 26px; text-wrap: balance; }
.desde .nb { white-space: nowrap; }
.rejilla { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.u { background: #fffdf9; border: 1px solid #eadfce; border-radius: 16px; padding: 16px 6px; box-shadow: 0 2px 12px rgba(120,95,60,.08); }
.u b { display: block; font-size: 30px; font-variant-numeric: tabular-nums; color: #5a3d86; }
.u span { font-size: 12px; color: #6b6256; }
.total { margin-top: 22px; color: #6b6256; font-size: 14px; }
@keyframes aparecer { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@keyframes latir { 0%,100% { transform: scale(1); } 50% { transform: scale(1.14); } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
`;
const LOGO_SPOTIFY =
  "https://upload.wikimedia.org/wikipedia/commons/9/99/Black_Spotify_logo_with_text.svg";
const BOTON_SPOTIFY =
  "https://developer-assets.spotifycdn.com/images/guidelines/design/logo.svg";

// Permisos con los que se muestran las páginas dentro del visor.
const LETTER_SANDBOX =
  "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms allow-modals allow-presentation";
const LETTER_ALLOW = "autoplay; encrypted-media; fullscreen; clipboard-write";

/* ===================================================== */

const $ = (id) => document.getElementById(id);
const iframe = $("viewer");
const sidebar = $("sidebar");

let sb = null;
let cartas = []; // [{id, fecha, etiqueta, categoria}] ordenadas por fecha
let canciones = []; // [{id, orden, titulo}] (solo para el panel), la más nueva primero
let isAdmin = false;
let miId = null; // id del usuario con sesión
let miEmail = "";

// el admin toca todo; la otra cuenta solo lo que ella misma creó
function puedeEditar(item) {
  return isAdmin || (!!item.creado_por && item.creado_por === miId);
}
let editId = null;
let editCancionId = null;
let peticion = 0; // evita que una página lenta pise a otra
const cache = new Map(); // id -> datos de la carta
let portafolioHtml = null; // portafolio ya armado

/* ---------- utilidades ---------- */

function claveActual() {
  return location.hash.slice(1) || "portafolio";
}

function claveCategoria(c) {
  return CATEGORIAS[c && c.categoria] ? c.categoria : "ella";
}

function etiquetaDe(c) {
  if (c.etiqueta) return c.etiqueta;
  const [y, m, d] = c.fecha.split("-");
  return `${d}‑${m}‑${y}`;
}

function formatoFecha(f) {
  const [y, m, d] = f.split("-");
  return `${d}-${m}-${y}`;
}

function hoyISO() {
  return new Date().toISOString().slice(0, 10);
}

const LEIDAS_KEY = "cartas_leidas";
function leidas() {
  try {
    return new Set(JSON.parse(localStorage.getItem(LEIDAS_KEY) || "[]"));
  } catch {
    return new Set();
  }
}
function marcarLeida(id) {
  const s = leidas();
  s.add(id);
  try {
    localStorage.setItem(LEIDAS_KEY, JSON.stringify([...s]));
  } catch {}
}

function leerLS(clave) {
  try {
    return JSON.parse(localStorage.getItem(clave) || "null");
  } catch {
    return null;
  }
}
function escribirLS(clave, valor) {
  try {
    if (valor == null) localStorage.removeItem(clave);
    else localStorage.setItem(clave, JSON.stringify(valor));
  } catch {}
}

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

let timerVisor = null;
let timerFallo = null;
function ponerEnVisor(html, sandbox, allow) {
  iframe.setAttribute("sandbox", sandbox);
  if (allow) iframe.setAttribute("allow", allow);
  else iframe.removeAttribute("allow");
  iframe.classList.add("cargando"); // fundido de salida
  clearTimeout(timerVisor);
  clearTimeout(timerFallo);
  timerVisor = setTimeout(() => {
    iframe.srcdoc = html;
  }, 180);
  timerFallo = setTimeout(() => iframe.classList.remove("cargando"), 3000);
}
function mostrarEnVisor(html) {
  ponerEnVisor(html, LETTER_SANDBOX, LETTER_ALLOW);
}
function visorListo() {
  clearTimeout(timerFallo);
  requestAnimationFrame(() => iframe.classList.remove("cargando"));
  enlazarProgreso();
}

// barra fina arriba que avanza mientras se lee
function enlazarProgreso() {
  const barra = document.getElementById("progreso");
  if (!barra) return;
  barra.style.transform = "scaleX(0)";
  try {
    const w = iframe.contentWindow;
    const d = w.document;
    const medir = () => {
      const alto = d.documentElement.scrollHeight - w.innerHeight;
      const p = alto > 8 ? Math.min(1, Math.max(0, w.scrollY / alto)) : 0;
      barra.style.transform = `scaleX(${p})`;
    };
    w.addEventListener("scroll", medir, { passive: true });
    medir();
  } catch {
    // páginas sin acceso (por ejemplo vistas previas): no se muestra
  }
}

/* ---------- pantallas completas con entrada / salida suave ---------- */
function mostrarOverlay(el) {
  clearTimeout(el._t);
  el.classList.remove("hidden");
  void el.offsetWidth; // fuerza el cálculo para que la transición arranque
  el.classList.add("visible");
}
function ocultarOverlay(el, inmediato = false) {
  clearTimeout(el._t);
  el.classList.remove("visible");
  if (inmediato || el.classList.contains("hidden")) {
    el.classList.add("hidden");
    return;
  }
  el._t = setTimeout(() => el.classList.add("hidden"), 420);
}

function mensajeHtml(texto) {
  return `<body style="font-family:'Courier New',monospace;color:#8a7f70;padding:24px;text-align:center">${texto}</body>`;
}

function mensajeEnVisor(texto) {
  ponerEnVisor(mensajeHtml(texto), "", "");
}

// abre / cierra el menú lateral (y el fondo tenue)
function alternarMenu(forzar) {
  const abrir = forzar === undefined ? !sidebar.classList.contains("open") : forzar;
  sidebar.classList.toggle("open", abrir);
  $("backdrop").classList.toggle("visible", abrir);
}

/* ---------- plantilla de carta (modo "solo texto") ---------- */

// Escapa el texto y convierte: ![desc](url) → imagen, [texto](url) → link, Enter → <br>
function formatear(t) {
  return esc(t || "")
    .replace(/\*\*([\s\S]+?)\*\*/g, "<b>$1</b>")
    .replace(
      /!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g,
      '<img src="$2" alt="$1">',
    )
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1</a>',
    )
    .replace(/\r?\n/g, "<br>");
}


/* ---------- sobre que se abre + carta que se escribe sola (solo modo texto) ---------- */
// true = el sobre solo sale la primera vez que se abre cada carta; después queda abierta y se puede volver a cerrar con la píldora
const ANIMAR_SOLO_LA_PRIMERA_VEZ = true;

const CSS_BTN_SOBRE = `
.pw-cs { position: fixed; top: 10px; right: 10px; z-index: 4; border: 1px solid rgba(120, 95, 60, 0.22);
  background: rgba(255, 253, 249, 0.72); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
  color: #8a7f70; font: 600 12px/1 system-ui, sans-serif; padding: 7px 12px; border-radius: 999px;
  cursor: pointer; opacity: 0.8; box-shadow: 0 2px 8px rgba(120, 95, 60, 0.12); -webkit-tap-highlight-color: transparent; }
.pw-cs:active { transform: scale(0.95); }
body:has(#sobre-previa) .pw-cs { display: none; }
`;

const CSS_ENTRADA = `
.sobre-previa { position: fixed; inset: 0; z-index: 5; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 22px; background: #f4eee3; cursor: pointer;
  transition: opacity 0.7s ease; }
.sobre-previa.fuera { opacity: 0; pointer-events: none; }
.sobre-previa p { margin: 0; font-family: 'Dancing Script', cursive; font-size: 22px; color: #8a7f70;
  transition: opacity 0.3s; animation: latir 2.4s ease-in-out infinite; }
.sobre-previa.abierto p { opacity: 0; animation: none; }
.sobre { position: relative; width: min(250px, 68vw); aspect-ratio: 1.5; border-radius: 8px;
  background: #e6dcc8; box-shadow: 0 10px 28px rgba(120, 95, 60, 0.2); }
.sobre .papel { position: absolute; left: 7%; right: 7%; top: 7%; bottom: 10%; background: #fffdf9;
  border-radius: 4px; transition: transform 0.8s cubic-bezier(0.3, 0.7, 0.3, 1) 0.4s; }
.sobre .frente { position: absolute; inset: 0; border-radius: 8px;
  background: linear-gradient(to top right, #efe6d4 49.5%, transparent 50%),
              linear-gradient(to top left, #ebe1cd 49.5%, transparent 50%); }
.sobre .solapa { position: absolute; left: 0; right: 0; top: 0; height: 58%; background: #e0d4bd;
  clip-path: polygon(0 0, 100% 0, 50% 100%); transform-origin: top; z-index: 2;
  transition: transform 0.6s ease, z-index 0s 0.3s; }
.sobre .sello { position: absolute; left: 50%; top: 52%; z-index: 3; transform: translate(-50%, -50%);
  width: 34px; height: 34px; border-radius: 50%; background: #c9a7e8; color: #fff; font-size: 18px;
  display: flex; align-items: center; justify-content: center; transition: opacity 0.3s; }
.sobre-previa.abierto .solapa { transform: rotateX(180deg); z-index: 0; }
.sobre-previa.abierto .sello { opacity: 0; }
.sobre .sello.cap { background: transparent; width: 44px; height: 44px; font-size: 20px; filter: drop-shadow(0 2px 4px rgba(80, 10, 25, 0.4)); }
.sello.cap i { position: absolute; inset: 0; border-radius: 50%; font-style: normal; color: #ffd9de;
  background: radial-gradient(circle at 35% 30%, #c4455a, #8f1d33); display: flex; align-items: center;
  justify-content: center;
  transition: transform 0.8s cubic-bezier(0.3, 0.7, 0.3, 1), opacity 0.7s ease 0.25s; }
.sello.cap .m1 { clip-path: polygon(0 0, 56% 0, 44% 36%, 58% 64%, 46% 100%, 0 100%); }
.sello.cap .m2 { clip-path: polygon(56% 0, 100% 0, 100% 100%, 46% 100%, 58% 64%, 44% 36%); }
.sobre-previa.abierto .sello.cap { opacity: 1; }
.sobre-previa.abierto .sello.cap .m1 { transform: translate(-17px, 10px) rotate(-26deg); opacity: 0; }
.sobre-previa.abierto .sello.cap .m2 { transform: translate(17px, 12px) rotate(24deg); opacity: 0; }
.sobre-previa.abierto .papel { transform: translateY(-38%); }
@keyframes latir { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
.Text .c { opacity: 0; transition: opacity 0.35s ease; }
.Text .c.v { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .sobre-previa { display: none; } .Text .c { opacity: 1; transition: none; } }
`;

const JS_ENTRADA = `(function(){
var pre=document.getElementById("sobre-previa"),t=document.querySelector(".Text"),sp=[],i=0,raf=0,listo=false;
function todo(){cancelAnimationFrame(raf);sp.forEach(function(s){s.className="c v"});i=sp.length}
function salir(){if(pre){pre.classList.add("fuera");setTimeout(function(){pre.remove()},800)}}
try{
 var w=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),ns=[],n;
 while((n=w.nextNode()))if(n.nodeValue.trim())ns.push(n);
 ns.forEach(function(nodo){var fr=document.createDocumentFragment();
  nodo.nodeValue.split(/(\\s+)/).forEach(function(p){
   if(!p)return;
   if(/^\\s+$/.test(p)){fr.appendChild(document.createTextNode(p));return}
   Array.from(p).forEach(function(ch){var s=document.createElement("span");s.className="c";s.textContent=ch;sp.push(s);fr.appendChild(s)})});
  nodo.parentNode.replaceChild(fr,nodo)});
}catch(e){todo();salir()}
function escribir(){
 listo=true;var N=sp.length,dur=Math.min(14000,Math.max(2500,N*26)),t0=performance.now();
 (function paso(ahora){var k=Math.min(N,Math.floor((ahora-t0)/dur*N));
  for(;i<k;i++)sp[i].className="c v";
  if(i<N)raf=requestAnimationFrame(paso)})(t0)}
function abrir(){if(pre.classList.contains("abierto"))return;pre.classList.add("abierto");
 try{navigator.vibrate&&navigator.vibrate(pre.classList.contains("capsula")?[25,45,45]:15)}catch(e){}
 setTimeout(function(){salir();escribir()},1500)}
if(pre){pre.addEventListener("click",abrir)}
document.addEventListener("click",function(){if(listo&&i<sp.length)todo()});
if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){todo();salir()}
})();`;

function plantillaCarta(c, animar = false) {
  const cat = CATEGORIAS[claveCategoria(c)];
  const fecha = c.fecha_mostrar || formatoFecha(c.fecha);
  const despedida = c.despedida ? "<br>" + formatear(c.despedida) : "";
  return (
    `<!doctype html><html lang="es"><head><meta charset="UTF-8">` +
    `<title>${esc(cat.titulo)}</title>` +
    `<link rel="preconnect" href="https://fonts.googleapis.com">` +
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` +
    `<link rel="stylesheet" href="${FUENTE_CARTA}">` +
    `<style>${CSS_CARTA}${CSS_BTN_SOBRE}${animar ? CSS_ENTRADA : ""}</style></head><body>` +
    (animar
      ? `<div class="sobre-previa${c.capsula ? " capsula" : ""}" id="sobre-previa"><div class="sobre"><div class="papel"></div><div class="frente"></div>` +
        `<div class="solapa"></div>` +
        (c.capsula ? `<div class="sello cap"><i class="m1">♥</i><i class="m2">♥</i></div>` : `<div class="sello">♥</div>`) +
        `</div><p>${c.capsula ? "cápsula del tiempo · toca para romper el sello" : "toca para abrir"}</p></div>`
      : "") +
    `<div class="hoja">` +
    `<h1>${esc(cat.titulo)}</h1>` +
    `<h6>${esc(fecha)}</h6>` +
    `<p class="Text">${formatear(c.texto)}${despedida}</p>` +
    `<p class="watari">${esc(cat.firma)}</p>` +
    `</div><button type="button" id="pw-cs" class="pw-cs" aria-label="Cerrar el sobre"><span>✉</span> Cerrar sobre</button>` +
    `<script>document.getElementById("pw-cs").addEventListener("click",function(){parent.postMessage({app:"pw",t:"cerrar-sobre"},"*")});<\/script>` +
    `${animar ? `<script>${JS_ENTRADA}<\/script>` : ""}</body></html>`
  );
}

/* ---------- cápsula del tiempo: la página que se ve mientras está sellada ---------- */

function htmlSellada(cap) {
  const cuando = new Date(cap.publicar_en);
  const texto = cuando.toLocaleString("es-CO", { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" });
  return (
    `<!doctype html><html lang="es"><head><meta charset="UTF-8"><title>Cápsula del tiempo</title>` +
    `<link rel="stylesheet" href="${FUENTE_CARTA}"><style>${CSS_ENTRADA}` +
    `html,body{margin:0}.sobre-previa{cursor:default;gap:16px;padding:20px;box-sizing:border-box;text-align:center}` +
    `.sobre-previa .sobre{cursor:pointer}.sobre-previa .sello.cap i{transition:none}` +
    `@keyframes no{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px) rotate(-2deg)}40%{transform:translateX(6px) rotate(2deg)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}` +
    `.sobre.no{animation:no .45s ease}` +
    `h1{margin:0;font-family:'Dancing Script',cursive;font-size:34px;color:#7a56b8;font-weight:600}` +
    `.sub{margin:0;font-family:'Courier New',monospace;font-size:13px;color:#8a7f70;max-width:300px;line-height:1.5}` +
    `.rejilla{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:min(330px,92vw)}` +
    `.u{background:#fffdf9;border:1px solid #e8dcc8;border-radius:16px;padding:10px 4px 8px;box-shadow:0 2px 10px rgba(120,95,60,.08)}` +
    `.u b{display:block;font:600 26px 'Courier New',monospace;color:#4b3a7a}` +
    `.u span{font:11px 'Courier New',monospace;color:#8a7f70;letter-spacing:.08em}` +
    `#msg{min-height:20px;margin:0;font-family:'Dancing Script',cursive;font-size:21px;color:#8a7f70}` +
    `</style></head><body>` +
    `<div class="sobre-previa capsula" id="s"><h1>Cápsula del tiempo</h1>` +
    `<div class="sobre" id="sobre"><div class="papel"></div><div class="frente"></div><div class="solapa"></div>` +
    `<div class="sello cap"><i class="m1">♥</i><i class="m2">♥</i></div></div>` +
    `<p class="sub">Esta carta ya existe, pero todavía no se puede leer. Se abre el ${esc(texto)}.</p>` +
    `<div class="rejilla" id="rej"></div><p id="msg"></p></div>` +
    `<script>(function(){var T=${JSON.stringify(cap.publicar_en)},D=${Number(desfaseReloj) || 0},hecho=0;` +
    `var U=[["días","d"],["horas","h"],["minutos","m"],["segundos","s"]],rej=document.getElementById("rej");` +
    `U.forEach(function(u){var e=document.createElement("div");e.className="u";e.innerHTML='<b id="v-'+u[1]+'">0</b><span>'+u[0]+'</span>';rej.appendChild(e)});` +
    `function tick(){var ms=Date.parse(T)-(Date.now()+D);if(ms<=0){document.getElementById("msg").textContent="se está abriendo…";` +
    `["d","h","m","s"].forEach(function(k){document.getElementById("v-"+k).textContent=0});` +
    `parent.postMessage({app:"pw",t:"abrir-ya"},"*");return}` +
    `var s=Math.floor(ms/1000);document.getElementById("v-d").textContent=Math.floor(s/86400);document.getElementById("v-h").textContent=Math.floor(s%86400/3600);` +
    `document.getElementById("v-m").textContent=Math.floor(s%3600/60);document.getElementById("v-s").textContent=s%60}` +
    `tick();setInterval(tick,1000);` +
    `var so=document.getElementById("sobre");so.addEventListener("click",function(){so.classList.remove("no");void so.offsetWidth;so.classList.add("no");` +
    `document.getElementById("msg").textContent="todavía no… ♥";try{navigator.vibrate&&navigator.vibrate([30,60,30])}catch(e){}` +
    `setTimeout(function(){var m=document.getElementById("msg");if(m.textContent.indexOf("todav")===0)m.textContent=""},2200)});` +
    `})();<\/script></body></html>`
  );
}

/* ---------- carta en modo "HTML completo" ---------- */

const MARCA_ESTILO = "<!--estilo-carta-->";
function prepararHtml({ html, base_url }) {
  html = html || "";
  // si la carta trae el marcador, se le pone el diseño de siempre (fuente + hoja)
  if (html.includes(MARCA_ESTILO))
    html = html.replace(
      MARCA_ESTILO,
      () =>
        `<meta charset="UTF-8"><link rel="stylesheet" href="${FUENTE_CARTA}"><style>${CSS_CARTA}</style>`,
    );
  if (!base_url) return html;
  const base = `<base href="${base_url.replace(/"/g, "&quot;")}">`;
  return /<head[^>]*>/i.test(html)
    ? html.replace(/<head[^>]*>/i, (m) => m + base)
    : base + html;
}

// inserta un trozo de HTML justo antes del último </body>
function alFinal(html, trozo) {
  const i = html.search(/<\/body\s*>(?![\s\S]*<\/body\s*>)/i);
  return i >= 0 ? html.slice(0, i) + trozo + html.slice(i) : html + trozo;
}

/* ---------- papel que envejece: las cartas más viejas se ven más amarillas y gastadas ---------- */

const GRANO_PAPEL =
  "url(\"data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/>' +
      '<feColorMatrix values="0 0 0 0 .42  0 0 0 0 .30  0 0 0 0 .14  0 0 0 1.1 -.25"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>',
  ) +
  "\")";

function conPapel(html, fecha) {
  const anios = (Date.now() - new Date((fecha || "") + "T12:00:00").getTime()) / (365.25 * 864e5);
  if (!isFinite(anios)) return html;
  const t = Math.max(0, Math.min(1, anios / 3.2)); // 0 = de hoy · 1 = de hace unos 3 años o más
  const tinte = (0.03 + 0.15 * t).toFixed(3);
  const borde = (0.04 + 0.26 * t).toFixed(3);
  const grano = (0.06 + 0.24 * t).toFixed(3);
  return alFinal(
    html,
    `<style>html::after{content:"";position:fixed;inset:0;z-index:3;pointer-events:none;mix-blend-mode:multiply;` +
      `background:radial-gradient(ellipse at 50% 38%,rgba(0,0,0,0) 50%,rgba(125,76,20,${borde}) 100%),` +
      `linear-gradient(rgba(224,184,106,${tinte}),rgba(224,184,106,${tinte}))}` +
      `html::before{content:"";position:fixed;inset:0;z-index:3;pointer-events:none;mix-blend-mode:multiply;opacity:${grano};background:${GRANO_PAPEL}}</style>`,
  );
}

/* ---------- frase favorita: mantén presionada una frase y se marca con un corazón ---------- */

// Este código corre DENTRO de la carta (por eso no usa nada de afuera). Usa el "resaltado" del navegador
// (CSS Highlight API) para pintar las frases sin tocar el texto; si el navegador no lo tiene, no hace nada.
function pwFrases() {
  if (!window.CSS || !CSS.highlights || typeof Highlight === "undefined") return;
  var BLOQ = "p,div,h1,h2,h3,h4,h5,h6,li,blockquote,td,section,article,center";
  var EXCL = ".pw-pie,.pw-fr,.sobre-previa,script,style,noscript";
  var est = null,
    otra = [],
    siguiente = 0;
  var fr = document.querySelector(".pw-fr");

  function mapa() {
    var txt = "",
      nodos = [],
      ult = null,
      n;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (x) {
        if (x.nodeType === 1) return x.tagName === "BR" ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        var p = x.parentNode;
        return p && p.closest && p.closest(EXCL) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      },
    });
    while ((n = w.nextNode())) {
      if (n.nodeType === 1) {
        txt += "\n";
        ult = null;
        continue;
      }
      var b = (n.parentNode.closest && n.parentNode.closest(BLOQ)) || document.body;
      if (ult && b !== ult && txt && txt.charAt(txt.length - 1) !== "\n") txt += "\n";
      ult = b;
      nodos.push({ n: n, s: txt.length });
      txt += n.nodeValue;
    }
    return { txt: txt, nodos: nodos };
  }

  function pos(m, i) {
    var lo = 0,
      hi = m.nodos.length - 1,
      r = m.nodos[0];
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (m.nodos[mid].s <= i) {
        r = m.nodos[mid];
        lo = mid + 1;
      } else hi = mid - 1;
    }
    return { n: r.n, o: Math.min(Math.max(i - r.s, 0), r.n.nodeValue.length) };
  }

  function rango(m, frase) {
    var i = m.txt.indexOf(frase);
    if (i < 0 || !m.nodos.length) return null;
    var a = pos(m, i),
      b = pos(m, i + frase.length),
      r = document.createRange();
    r.setStart(a.n, a.o);
    r.setEnd(b.n, b.o);
    return r;
  }

  function resumen(nm, no, nombre) {
    if (!fr) return;
    var f = function (k) {
      return k + (k === 1 ? " frase" : " frases");
    };
    fr.textContent = "";
    if (!nm && !no) {
      fr.textContent = "Mantén presionada una frase para marcarla ♥";
      return;
    }
    if (no) {
      var v = document.createElement("span");
      v.className = "pw-ver";
      v.textContent = "♥ " + nombre + " marcó " + f(no) + " · ver";
      fr.appendChild(v);
    }
    if (nm) {
      var t = document.createElement("div");
      t.textContent = "Marcaste " + f(nm);
      fr.appendChild(t);
    }
  }

  function pintar() {
    if (!est) return;
    var m = mapa(),
      rm = [],
      ro = [];
    est.mias.forEach(function (f) {
      var r = rango(m, f);
      if (r) rm.push(r);
    });
    est.otra.forEach(function (f) {
      var r = rango(m, f);
      if (r) ro.push(r);
    });
    CSS.highlights.set("pw-mia", new Highlight(...rm));
    CSS.highlights.set("pw-otra", new Highlight(...ro));
    otra = ro;
    resumen(rm.length, ro.length, est.nombre || "");
  }

  function enPunto(x, y) {
    var n, o;
    if (document.caretRangeFromPoint) {
      var r = document.caretRangeFromPoint(x, y);
      if (!r) return null;
      n = r.startContainer;
      o = r.startOffset;
    } else if (document.caretPositionFromPoint) {
      var p = document.caretPositionFromPoint(x, y);
      if (!p) return null;
      n = p.offsetNode;
      o = p.offset;
    } else return null;
    if (!n || n.nodeType !== 3) return null;
    var m = mapa(),
      k = -1;
    for (var j = 0; j < m.nodos.length; j++)
      if (m.nodos[j].n === n) {
        k = j;
        break;
      }
    if (k < 0) return null;
    var idx = m.nodos[k].s + o,
      t = m.txt,
      FIN = /[.!?…\n]/,
      a = idx,
      b = idx;
    while (a > 0 && !FIN.test(t.charAt(a - 1))) a--;
    while (b < t.length && !FIN.test(t.charAt(b))) b++;
    while (b < t.length && /[.!?…"”»)]/.test(t.charAt(b))) b++;
    var f = t.slice(a, b).replace(/^\s+|\s+$/g, "");
    return f.length >= 4 && f.length <= 400 ? f : null;
  }

  var tm = 0,
    x0 = 0,
    y0 = 0;
  function cancelar() {
    clearTimeout(tm);
    tm = 0;
  }
  document.addEventListener("pointerdown", function (e) {
    if (e.button > 0 || document.getElementById("sobre-previa") || !est) return;
    var t = e.target;
    if (t.closest && t.closest("a,button,img,.pw-pie,.pw-fr")) return;
    if (t.classList && t.classList.contains("c") && !t.classList.contains("v")) return; // letra que aún no se escribe
    x0 = e.clientX;
    y0 = e.clientY;
    cancelar();
    tm = setTimeout(function () {
      var f = enPunto(x0, y0);
      if (!f) return;
      try {
        navigator.vibrate && navigator.vibrate(14);
      } catch (z) {}
      parent.postMessage({ app: "pw", t: "frase", texto: f }, "*");
    }, 520);
  });
  document.addEventListener("pointermove", function (e) {
    if (tm && Math.hypot(e.clientX - x0, e.clientY - y0) > 9) cancelar();
  });
  ["pointerup", "pointercancel", "scroll"].forEach(function (ev) {
    document.addEventListener(ev, cancelar, true);
  });
  // para que el dedo mantenido no seleccione texto ni abra el menú del navegador
  document.addEventListener("selectstart", function (e) {
    if (!(e.target.closest && e.target.closest("input,textarea"))) e.preventDefault();
  });
  document.addEventListener("contextmenu", function (e) {
    if (!(e.target.closest && e.target.closest("a,img"))) e.preventDefault();
  });
  if (fr)
    fr.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".pw-ver") || !otra.length) return;
      var r = otra[siguiente++ % otra.length];
      var el = r.startContainer.parentElement;
      if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  window.addEventListener("message", function (e) {
    var m = e.data;
    if (!m || m.app !== "pw" || m.t !== "estado" || !m.items || !m.items.carta || !m.items.carta.fr) return;
    est = m.items.carta.fr;
    pintar();
  });
}

// al final de la carta: corazón de me gusta a la izquierda y chulitos a la derecha
const CSS_PIE_CARTA = `<style>${CSS_PIE}
.pw-pie.pw-carta { max-width: 560px; margin: 34px auto 0; padding: 8px 18px 40px; border-top: 1px solid rgba(138, 127, 112, 0.22); }
.pw-fr { display: none; max-width: 560px; margin: 28px auto 0; padding: 0 18px; text-align: center; box-sizing: border-box;
  font: 12px/1.6 'Courier New', Courier, monospace; color: #8a7f70; }
.pw-fr:empty { display: none !important; }
.pw-on .pw-fr { display: block; }
.pw-fr + .pw-pie.pw-carta { margin-top: 12px; }
.pw-fr .pw-ver { cursor: pointer; color: #7a56b8; text-decoration: underline; text-underline-offset: 3px; }
::highlight(pw-mia) { background-color: rgba(210, 59, 82, 0.16); text-decoration: underline; text-decoration-color: rgba(210, 59, 82, 0.6); text-decoration-thickness: 2px; text-underline-offset: 4px; }
::highlight(pw-otra) { background-color: rgba(165, 120, 230, 0.22); text-decoration: underline; text-decoration-color: rgba(140, 95, 210, 0.65); text-decoration-thickness: 2px; text-underline-offset: 4px; }
</style>`;
function conPieCarta(html) {
  const pie =
    CSS_PIE_CARTA +
    `<div class="pw-fr"></div>` +
    htmlPie("carta").replace('class="pw-pie"', 'class="pw-pie pw-carta"') +
    JS_PIE +
    `<script>(${pwFrases.toString()})()<\/script>`;
  return alFinal(html, pie);
}

function htmlDeCarta(c, animar = false) {
  return conPieCarta(conPapel(c.modo === "texto" ? plantillaCarta(c, animar) : prepararHtml(c), c.fecha));
}

/* ---------- contador "Nuestro tiempo" ---------- */

// Inicio de la cuenta: 14-feb-2024, 10:24 p. m. hora de Colombia (UTC-5, sin horario de verano)
const INICIO_CONTADOR = "2024-02-14T22:24:00-05:00";
let desfaseReloj = 0; // diferencia entre el reloj del servidor y el del dispositivo (ms)

// Se compara el reloj del dispositivo con el del servidor de la página (cabecera "Date"),
// así el contador es correcto aunque el celular tenga la hora mal puesta.
async function sincronizarReloj() {
  try {
    const t0 = Date.now();
    const r = await fetch(location.pathname, { method: "HEAD", cache: "no-store" });
    const t1 = Date.now();
    const fecha = Date.parse(r.headers.get("Date") || "");
    if (!isNaN(fecha)) desfaseReloj = fecha - (t0 + t1) / 2;
  } catch {}
}

function htmlContador() {
  return (
    `<!doctype html><html lang="es"><head><meta charset="UTF-8"><title>Nuestro tiempo</title>` +
    `<link rel="stylesheet" href="${FUENTE_CARTA}"><style>${CSS_CONTADOR}</style></head><body>` +
    `<main class="caja"><div class="corazon">♡</div>` +
    `<h1>Nuestro tiempo</h1>` +
    `<p class="desde">Desde el 14 de febrero de 2024 <span class="nb">· 10:24&nbsp;p.&nbsp;m.</span></p>` +
    `<div class="rejilla" id="rejilla"></div>` +
    `<p class="total" id="total"></p>` +
    `</main><script>` +
    `var INICIO=Date.parse(${JSON.stringify(INICIO_CONTADOR)}),DESFASE=${Number(desfaseReloj) || 0};` +
    `var U=[["años","y"],["meses","mo"],["días","d"],["horas","h"],["minutos","mi"],["segundos","s"]];` +
    `function pasos(ms){` +
    // hora de Colombia = UTC-5 fijo: se corre el reloj 5 h y se leen los campos UTC
    `var a=new Date(INICIO-5*3600000),b=new Date(ms-5*3600000);` +
    `var y=b.getUTCFullYear()-a.getUTCFullYear(),mo=b.getUTCMonth()-a.getUTCMonth(),d=b.getUTCDate()-a.getUTCDate(),` +
    `h=b.getUTCHours()-a.getUTCHours(),mi=b.getUTCMinutes()-a.getUTCMinutes(),s=b.getUTCSeconds()-a.getUTCSeconds();` +
    `if(s<0){s+=60;mi--}if(mi<0){mi+=60;h--}if(h<0){h+=24;d--}` +
    `if(d<0){d+=new Date(Date.UTC(b.getUTCFullYear(),b.getUTCMonth(),0)).getUTCDate();mo--}` +
    `if(mo<0){mo+=12;y--}return {y:y,mo:mo,d:d,h:h,mi:mi,s:s}}` +
    `var cont=document.getElementById("rejilla");` +
    `U.forEach(function(u){var e=document.createElement("div");e.className="u";e.innerHTML='<b id="v-'+u[1]+'">0</b><span>'+u[0]+'</span>';cont.appendChild(e)});` +
    `function tick(){var ahora=Date.now()+DESFASE;if(ahora<INICIO)ahora=INICIO;var p=pasos(ahora);` +
    `U.forEach(function(u){document.getElementById("v-"+u[1]).textContent=p[u[1]]});` +
    `var dias=Math.floor((ahora-INICIO)/864e5);` +
    `document.getElementById("total").textContent="= "+dias.toLocaleString("es-CO")+" días en total"}` +
    `tick();setInterval(tick,1000);` +
    `<\/script></body></html>`
  );
}

/* ---------- "Nuestro cielo": cada carta es una estrella ---------- */

function aleatorio(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CSS_CIELO = `
* { -webkit-tap-highlight-color: transparent; box-sizing: border-box; }
html, body { margin: 0; }
body { min-height: 100vh; background: linear-gradient(#0d1129 0%, #1a1d49 55%, #2a2358 100%) fixed; color: #efe6d2;
  font-family: 'Courier New', Courier, monospace; overflow-x: hidden; }
header { text-align: center; padding: 74px 20px 4px; }
h1 { margin: 0; font-family: 'Dancing Script', cursive; font-weight: 600; font-size: 40px; color: #f3e9d2; text-shadow: 0 0 18px rgba(200, 180, 255, 0.45); }
header p { margin: 6px 0 0; font-size: 12px; letter-spacing: 0.06em; color: rgba(239, 230, 210, 0.62); }
svg { display: block; width: 100%; height: auto; }
.fondo circle { fill: #fff; animation: titila 4s ease-in-out infinite; }
@keyframes titila { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.85; } }
.lineas { fill: none; stroke: rgba(220, 212, 255, 0.3); stroke-width: 1; stroke-linecap: round; }
.lineas .sel { stroke-dasharray: 2 5; stroke: rgba(220, 212, 255, 0.2); }
.est { cursor: pointer; }
.est .forma { transition: transform 0.4s cubic-bezier(0.34, 1.6, 0.5, 1); transform-box: fill-box; transform-origin: center; }
.est:active .forma, .est.activa .forma { transform: scale(1.35); }
.est.nueva .forma { animation: late 2.2s ease-in-out infinite; }
@keyframes late { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.3); } }
.est.sellada .forma { fill: rgba(255, 255, 255, 0.08); stroke: rgba(255, 255, 255, 0.8); stroke-width: 1.6; stroke-dasharray: 3 3; animation: respira 3.5s ease-in-out infinite; }
@keyframes respira { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
.etq { font-size: 9.5px; fill: rgba(239, 230, 210, 0.58); text-anchor: middle; pointer-events: none; }
.fugaz { position: fixed; top: 14%; right: -10%; width: 90px; height: 1.5px; opacity: 0; transform: rotate(-32deg);
  background: linear-gradient(90deg, rgba(255, 255, 255, 0), #fff); animation: fugaz 13s ease-in 3s infinite; pointer-events: none; }
@keyframes fugaz { 0% { opacity: 0; transform: translate(0, 0) rotate(-32deg); } 2% { opacity: 1; }
  7% { opacity: 0; transform: translate(-300px, 190px) rotate(-32deg); } 100% { opacity: 0; } }
.hoja { position: fixed; left: 12px; right: 12px; bottom: 14px; padding: 14px 16px; border-radius: 18px; text-align: center;
  background: rgba(255, 253, 249, 0.95); color: #4b3a7a; box-shadow: 0 8px 28px rgba(0, 0, 0, 0.4); max-width: 420px; margin: 0 auto;
  transform: translateY(140%); transition: transform 0.45s cubic-bezier(0.34, 1.3, 0.5, 1); }
.hoja.abierta { transform: none; }
.hoja b { display: block; font-family: 'Dancing Script', cursive; font-size: 24px; font-weight: 600; }
.hoja small { display: block; margin: 2px 0 10px; color: #8a7f70; font-size: 12px; }
.hoja button { font: bold 13px 'Courier New', monospace; padding: 9px 18px; border-radius: 999px; border: 1px solid #cdb7ea; background: #f1e9fb; color: #4b3a7a; cursor: pointer; }
@media (prefers-reduced-motion: reduce) { .fondo circle, .est .forma, .fugaz { animation: none !important; } }
`;

// formas de estrella: cada carta conserva siempre la suya (según su id)
function formaEstrella(tipo, R, rot) {
  const pt = (r, a) => `${(r * Math.cos(a + rot)).toFixed(1)} ${(r * Math.sin(a + rot)).toFixed(1)}`;
  const poli = (n, ro, ri) => {
    let d = "";
    for (let k = 0; k < n * 2; k++) d += (k ? "L" : "M") + pt(k % 2 ? ri : ro, (Math.PI * k) / n - Math.PI / 2);
    return d + "Z";
  };
  const destello = (ro, curva) => {
    let d = "";
    for (let k = 0; k < 4; k++) {
      const a = (Math.PI / 2) * k - Math.PI / 2;
      d += (k ? "" : "M" + pt(ro, a)) + `Q${pt(ro * curva, a + Math.PI / 4)} ${pt(ro, a + Math.PI / 2)}`;
    }
    return d + "Z";
  };
  switch (tipo) {
    case 0: return destello(R, 0.0); // destello clásico de 4 puntas
    case 1: return poli(5, R * 1.05, R * 0.46); // estrella de 5 puntas
    case 2: return poli(6, R * 1.1, R * 0.3); // aguja de 6 puntas, fina
    case 3: return poli(4, R * 1.15, R * 0.22); // cruz larga y delgada
    case 4: return poli(4, R, R); // rombo (4 lados, rotado)
    case 5: return poli(8, R * 1.05, R * 0.55); // destello de 8 puntas
    default: return destello(R * 0.85, 0.28); // destello gordito
  }
}

function htmlCielo() {
  const vistas = leidas();
  const W = 360;
  const sub = (id, k) => (est.ok ? est[k].has(kk("carta", id)) : false);
  // más antiguas primero, y las cápsulas selladas al final
  const lista = cartas
    .map((c) => ({ id: c.id, fecha: c.fecha, cat: claveCategoria(c), et: etiquetaDe(c), sellada: false }))
    .concat(
      capsulas.map((c) => ({ id: c.id, fecha: c.publicar_en, cat: claveCategoria(c), et: "Cápsula del tiempo", sellada: true })),
    );
  const n = lista.length;
  const PASO = 92;
  const alto = Math.max(520, 150 + n * PASO + 80);

  // posición: la más nueva arriba; cada carta conserva siempre su propia "desviación"
  const pts = lista.map((e, i) => {
    const r = aleatorio(e.id * 7919 + 13);
    const x = Math.min(314, Math.max(46, W / 2 + 104 * Math.sin(i * 1.25 + 0.6) + (r() - 0.5) * 40));
    const y = 70 + (n - 1 - i) * PASO + (r() - 0.5) * 22;
    return { ...e, x, y };
  });

  const r0 = aleatorio(20261228);
  let fondo = "";
  for (let i = 0; i < 90; i++)
    fondo += `<circle cx="${(r0() * W).toFixed(1)}" cy="${(r0() * alto).toFixed(1)}" r="${(0.35 + r0() * 0.9).toFixed(2)}" style="animation-delay:${(r0() * 4).toFixed(2)}s;animation-duration:${(3 + r0() * 3).toFixed(2)}s"/>`;

  const orden = [...pts].sort((a, b) => a.y - b.y);
  let linea = "";
  orden.forEach((p, i) => {
    if (i) linea += `<path ${p.sellada || orden[i - 1].sellada ? 'class="sel" ' : ""}d="M${orden[i - 1].x.toFixed(1)} ${orden[i - 1].y.toFixed(1)} L${p.x.toFixed(1)} ${p.y.toFixed(1)}"/>`;
  });

  const ahora = Date.now();
  let estrellas = "";
  pts.forEach((p) => {
    const mia = sub(p.id, "gMios");
    const otra = sub(p.id, "gOtra");
    const R = p.sellada ? 14 : 11 + (mia || otra ? 3 : 0) + (mia && otra ? 2 : 0);
    const tonos = p.cat === "el" ? ["#a8d4ff", "#9ec5ff", "#c2e4ff", "#8fd0f0"] : ["#d8c4ff", "#e6c8ff", "#f0c4e8", "#c9b8ff"];
    const color = p.sellada ? "#fff" : mia && otra ? "#ffe08a" : tonos[Math.floor(aleatorio(p.id * 31 + 5)() * tonos.length)];
    const rr = aleatorio(p.id * 104729 + 7);
    const tipo = p.sellada ? 0 : Math.floor(rr() * 7);
    const tam = p.sellada ? 1 : 0.8 + rr() * 0.5;
    const giro = tipo === 4 ? Math.PI / 4 : (rr() - 0.5) * 0.7;
    const forma = formaEstrella(tipo, R * tam, p.sellada ? 0 : giro);
    const halo = !p.sellada && (mia || otra) ? `<circle r="${R + 9}" fill="url(#h${mia && otra ? "o" : "r"})"/>` : "";
    const nueva = !p.sellada && !vistas.has(p.id) && !SIN_AVISO_NUEVA.includes(p.fecha);
    const cuando = p.sellada ? Math.max(1, Math.ceil((new Date(p.fecha) - ahora) / 864e5)) : 0;
    const dato = p.sellada ? `se abre en ${cuando} ${cuando === 1 ? "día" : "días"}` : p.et;
    estrellas +=
      `<g class="est${p.sellada ? " sellada" : ""}${nueva ? " nueva" : ""}" data-id="${p.id}" data-s="${p.sellada ? 1 : 0}" data-t="${esc(p.sellada ? "Cápsula del tiempo" : p.et)}" data-d="${esc(dato)}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})">` +
      `<circle r="28" fill="transparent"/>${halo}<path class="forma" d="${forma}" fill="${color}"/>` +
      (p.sellada ? "" : `<circle r="2.2" fill="#fff"/>`) +
      `<text class="etq" y="${R + 15}">${esc(p.sellada ? dato : p.et)}</text></g>`;
  });

  return (
    `<!doctype html><html lang="es"><head><meta charset="UTF-8"><title>Nuestro cielo</title>` +
    `<link rel="stylesheet" href="${FUENTE_CARTA}"><style>${CSS_CIELO}</style></head><body>` +
    `<header><h1>Nuestro cielo</h1><p>cada carta es una estrella · ${cartas.length} ${cartas.length === 1 ? "estrella" : "estrellas"}${capsulas.length ? ` · ${capsulas.length} por encenderse` : ""}</p></header>` +
    `<svg viewBox="0 0 ${W} ${alto}" role="img" aria-label="Constelación de cartas">` +
    `<defs><radialGradient id="hr"><stop offset="0" stop-color="#ffb3c1" stop-opacity=".55"/><stop offset="1" stop-color="#ffb3c1" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="ho"><stop offset="0" stop-color="#ffe08a" stop-opacity=".7"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>` +
    `<g class="fondo">${fondo}</g><g class="lineas">${linea}</g>${estrellas}</svg>` +
    `<div class="fugaz"></div>` +
    `<div class="hoja" id="hoja"><b id="h-t"></b><small id="h-d"></small><button id="h-b" type="button">Abrir carta</button></div>` +
    `<script>(function(){var hoja=document.getElementById("hoja"),sel=null;` +
    `function cerrar(){hoja.classList.remove("abierta");if(sel)sel.classList.remove("activa");sel=null}` +
    `document.addEventListener("click",function(e){var g=e.target.closest&&e.target.closest(".est");` +
    `if(!g){if(!e.target.closest||!e.target.closest(".hoja"))cerrar();return}` +
    `if(sel)sel.classList.remove("activa");sel=g;g.classList.add("activa");` +
    `document.getElementById("h-t").textContent=g.dataset.t;document.getElementById("h-d").textContent=g.dataset.d;` +
    `var b=document.getElementById("h-b");b.textContent=g.dataset.s==="1"?"Ver la cápsula":"Abrir carta";hoja.classList.add("abierta");` +
    `try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}});` +
    `document.getElementById("h-b").addEventListener("click",function(){if(sel)parent.postMessage({app:"pw",t:"abrir",id:Number(sel.dataset.id),sellada:sel.dataset.s==="1"},"*")});` +
    `})();<\/script></body></html>`
  );
}

/* ---------- portafolio de Spotify ---------- */

function formatoTitulo(t) {
  return esc(t || "").replace(/\r?\n/g, "<br>");
}

// **negrilla**, __subrayado__, Enter → salto de línea
function formatoDescripcion(t) {
  return esc(t || "")
    .replace(/\*\*([\s\S]+?)\*\*/g, "<b>$1</b>")
    .replace(/__([\s\S]+?)__/g, "<u>$1</u>")
    .replace(/\r?\n/g, "<br>");
}

function urlSegura(u) {
  return /^https?:\/\//i.test((u || "").trim()) ? esc(u.trim()) : "#";
}

// la lista llega con la canción más nueva primero
function htmlPortafolio(lista) {
  const hay = (k) => lista.some((c) => claveCategoria(c) === k);
  const filtros =
    hay("ella") && hay("el")
      ? `<div class="filtros"><span class="deslizador"></span>` +
        `<button type="button" class="filtro activa" data-filtro="todas">Todas</button>` +
        Object.keys(CATEGORIAS)
          .map(
            (k) =>
              `<button type="button" class="filtro cat-${k}" data-filtro="${k}">${esc(CATEGORIAS[k].nombre)}</button>`,
          )
          .join("") +
        `</div>`
      : "";
  const tarjetas = lista
    .map((c, i) => {
      const k = claveCategoria(c);
      const pista = ((c.url || "").match(/\/track\/([A-Za-z0-9]+)/) || [])[1] || "";
      return (
        `<article class="tarjeta cat-${k}" data-cat="${k}"${c.id ? ` data-id="${c.id}"` : ""}${pista ? ` data-track="${pista}"` : ""} style="--i:${Math.min(i, 8)}">` +
        `<div class="etiquetas"><span class="chip cat-${k}">${esc(CATEGORIAS[k].nombre)}</span>` +
        (i === 0 && lista.length > 1 ? `<span class="nueva">Nueva</span>` : "") +
        `</div>` +
        `<div class="cabeza">` +
        (pista ? `<img class="caratula" alt="" hidden>` : "") +
        `<p class="titulo">${formatoTitulo(c.titulo)}</p></div>` +
        `<div class="contenedor"><a href="${urlSegura(c.url)}" class="svg-button" target="_blank" rel="noopener">` +
        `<img src="${BOTON_SPOTIFY}" alt="Botón SVG" /></a>` +
        (pista ? `<button type="button" class="escuchar" data-play>▶ Escuchar aquí</button>` : "") +
        `</div>` +
        (pista ? `<div class="reproductor"></div>` : "") +
        (c.descripcion && c.descripcion.trim()
          ? `<p class="desc">${formatoDescripcion(c.descripcion)}</p>`
          : "") +
        (c.id ? htmlPie(c.id) : "") +
        `</article>`
      );
    })
    .join("");
  const script =
    `<script>(function(){var d=document.querySelector(".deslizador");` +
    `function mover(b,animar){if(!d)return;if(!animar)d.style.transition="none";` +
    `d.style.width=b.offsetWidth+"px";d.style.height=b.offsetHeight+"px";` +
    `d.style.transform="translate("+b.offsetLeft+"px,"+b.offsetTop+"px)";` +
    `d.className="deslizador"+(b.dataset.filtro!=="todas"?" cat-"+b.dataset.filtro:"");` +
    `if(!animar){d.offsetWidth;d.style.transition=""}}` +
    `var a=document.querySelector(".filtro.activa");if(a){mover(a,false);` +
    `window.addEventListener("load",function(){mover(document.querySelector(".filtro.activa"),false)});` +
    `if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){mover(document.querySelector(".filtro.activa"),false)})}` +
    `document.addEventListener("click",function(e){var b=e.target.closest("[data-filtro]");if(!b)return;var f=b.dataset.filtro;` +
    `document.querySelectorAll("[data-filtro]").forEach(function(x){x.classList.toggle("activa",x===b)});mover(b,true);` +
    `var j=0;document.querySelectorAll(".tarjeta").forEach(function(t){var ver=f==="todas"||t.dataset.cat===f;t.hidden=!ver;` +
    `t.classList.remove("reaparece");if(ver){t.style.setProperty("--j",Math.min(j++,6));t.offsetWidth;t.classList.add("reaparece")}})});})();` +
    // reproductor dentro de la tarjeta (se carga solo al tocar, y solo uno a la vez)
    `document.addEventListener("click",function(e){var b=e.target.closest("[data-play]");if(!b)return;` +
    `var t=b.closest(".tarjeta"),r=t.querySelector(".reproductor"),id=t.dataset.track;` +
    `function cerrar(x){x.classList.remove("abierto");var bb=x.closest(".tarjeta").querySelector("[data-play]");if(bb)bb.textContent="▶ Escuchar aquí";setTimeout(function(){if(!x.classList.contains("abierto"))x.innerHTML=""},480)}` +
    `document.querySelectorAll(".reproductor.abierto").forEach(function(x){if(x!==r)cerrar(x)});` +
    `if(r.classList.contains("abierto")){cerrar(r);return}` +
    `r.innerHTML='<iframe src="https://open.spotify.com/embed/track/'+id+'?utm_source=generator" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>';` +
    `r.offsetWidth;r.classList.add("abierto");b.textContent="■ Cerrar"});` +
    // carátulas (Spotify las entrega a partir del link); si falla, la tarjeta queda sin carátula
    `document.querySelectorAll(".tarjeta[data-track]").forEach(function(t){var id=t.dataset.track,img=t.querySelector(".caratula"),k="car_"+id,c=null;` +
    `try{c=sessionStorage.getItem(k)}catch(e){}` +
    `function poner(u){img.onload=function(){img.classList.add("cargada")};img.src=u;img.hidden=false}` +
    `if(c){poner(c);return}` +
    `fetch("https://open.spotify.com/oembed?url="+encodeURIComponent("https://open.spotify.com/track/"+id)).then(function(r){return r.json()}).then(function(j){if(j&&j.thumbnail_url){try{sessionStorage.setItem(k,j.thumbnail_url)}catch(e){}poner(j.thumbnail_url)}}).catch(function(){})});<\/script>`;
  const scriptEstados =
    JS_PIE +
    // una canción cuenta como leída cuando se queda a la vista un momento
    `<script>(function(){if(!("IntersectionObserver" in window))return;var tm={},ya={};var io=new IntersectionObserver(function(es){es.forEach(function(x){var id=x.target.dataset.id;if(!id||ya[id])return;` +
    `if(x.isIntersecting&&(x.intersectionRatio>=.5||x.intersectionRect.height>=320)){if(!tm[id])tm[id]=setTimeout(function(){ya[id]=1;parent.postMessage({app:"pw",t:"vista",id:id},"*")},1200)}` +
    `else{clearTimeout(tm[id]);tm[id]=0}})},{threshold:[.1,.5,.9]});document.querySelectorAll(".tarjeta[data-id]").forEach(function(t){io.observe(t)})})();<\/script>`;
  return (
    `<!doctype html><html lang="es"><head><meta charset="UTF-8"><title>Spotify</title>` +
    `<style>${CSS_PORTAFOLIO}</style></head><body>` +
    `<header class="encabezado"><img src="${LOGO_SPOTIFY}" alt="Logo de Spotify" class="banner-spotify"></header>` +
    filtros +
    `<div class="lista">${tarjetas}</div>${script}${scriptEstados}</body></html>`
  );
}

/* ---------- menú ---------- */

function renderMenu() {
  const cont = $("lista-cartas");
  cont.innerHTML = "";
  const vistas = leidas();

  Object.keys(CATEGORIAS).forEach((clave) => {
    const grupo = cartas.filter((c) => claveCategoria(c) === clave);
    const selladas = capsulas.filter((c) => claveCategoria(c) === clave);
    if (!grupo.length && !selladas.length) return; // no se muestra una categoría vacía

    const titulo = document.createElement("div");
    titulo.className = `cat-titulo cat-${clave}`;
    titulo.textContent = CATEGORIAS[clave].nombre;
    cont.appendChild(titulo);

    const ultimaDelGrupo = grupo[grupo.length - 1];
    grupo.forEach((c) => {
      const a = document.createElement("a");
      a.className = `menu-item cat-${clave}`;
      a.href = `#carta-${c.id}`;
      a.dataset.key = `carta-${c.id}`;
      // el ícono de "sin leer" lo lleva la última carta hasta que se abre (y late despacio)
      const nueva =
        c === ultimaDelGrupo && !vistas.has(c.id) && !SIN_AVISO_NUEVA.includes(c.fecha);
      a.innerHTML =
        `<span class="material-icons${nueva ? " latido" : ""}">${nueva ? "mark_email_unread" : "mail"}</span>` +
        `<span class="label"></span>` +
        (nueva ? `<span class="chip cat-${clave} chip-nueva">Nueva</span>` : "");
      a.querySelector(".label").textContent = etiquetaDe(c);
      cont.appendChild(a);
    });

    // cápsulas del tiempo: existen, pero todavía no se pueden leer
    selladas.forEach((c) => {
      const a = document.createElement("a");
      a.className = `menu-item sellada cat-${clave}`;
      a.href = `#sellada-${c.id}`;
      a.dataset.key = `sellada-${c.id}`;
      a.innerHTML = `<span class="material-icons">lock</span><span class="label"></span>`;
      a.querySelector(".label").textContent = "Cápsula · " + fechaCorta(c.publicar_en);
      cont.appendChild(a);
    });
  });
  marcarActivo();
}

function fechaCorta(iso) {
  const d = new Date(iso);
  const p = (n) => String(n).padStart(2, "0");
  return `${p(d.getDate())}‑${p(d.getMonth() + 1)}‑${d.getFullYear()}`;
}

function marcarActivo() {
  const key = claveActual();
  document.querySelectorAll(".menu-item[data-key]").forEach((el) => {
    el.classList.toggle("active", el.dataset.key === key);
  });
}


/* ---------- leer sin internet: copia de lo ya visto, solo en este dispositivo ---------- */
const OFF = "off_";
function guardarOff(k, v) {
  try {
    localStorage.setItem(OFF + k, JSON.stringify(v));
  } catch {}
}
function leerOff(k) {
  try {
    return JSON.parse(localStorage.getItem(OFF + k) || "null");
  } catch {
    return null;
  }
}
function borrarOff() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(OFF))
      .forEach((k) => localStorage.removeItem(k));
  } catch {}
}
function avisarSinConexion(si) {
  const el = $("sin-conexion");
  if (el) el.classList.toggle("visible", si);
}
window.addEventListener("offline", () => avisarSinConexion(true));
window.addEventListener("online", () => {
  avisarSinConexion(false);
  if (!document.body.classList.contains("bloqueado")) {
    cache.clear();
    portafolioHtml = null;
    cargarCartas();
  }
});

/* ---------- visor ---------- */

async function abrirPortafolio() {
  const token = ++peticion;

  if (!portafolioHtml) {
    const pedir = (cols) =>
      sb
        .from("canciones")
        .select(cols)
        .order("orden", { ascending: false })
        .order("id", { ascending: false });
    let { data, error } = await pedir("id, creado_por, titulo, url, descripcion, categoria, " + COLS_EXTRA);
    if (error) ({ data, error } = await pedir("id, creado_por, titulo, url, descripcion, categoria"));
    if (error) ({ data, error } = await pedir("titulo, url, descripcion, categoria"));
    // si todavía no se ejecutó canciones_categoria.sql, se carga sin la columna
    if (error) ({ data, error } = await pedir("titulo, url, descripcion"));
    if (!error) data = data.filter((c) => estadoDe(c) === "publicada");
    if (token !== peticion) return;
    if (error) {
      console.error(error);
      data = leerOff("canciones");
      if (!data) {
        mensajeEnVisor("No se pudo cargar el portafolio. Revisa tu conexión.");
        return;
      }
      avisarSinConexion(true);
    } else guardarOff("canciones", data);
    portafolioItems = (data || []).filter((c) => c.id);
    portafolioHtml = htmlPortafolio(data);
    marcarRecibidos("cancion", portafolioItems);
  }
  if (token !== peticion) return;
  mostrarEnVisor(portafolioHtml);
}

// anota que esta persona ya abrió la carta (para el resumen del admin); si no existe la tabla, no pasa nada
function registrarLectura(id) {
  try {
    Promise.resolve(
      sb.from("lecturas").upsert({ carta_id: id }, { onConflict: "carta_id,user_id", ignoreDuplicates: true }),
    ).catch(() => {});
  } catch {}
}

async function abrirCarta(id, forzarSobre = false) {
  const token = ++peticion;
  let carta = cache.get(id);

  if (!carta) {
    const cols = "modo, fecha, html, base_url, texto, despedida, fecha_mostrar";
    const pedir = (c) => sb.from("cartas").select(c).eq("id", id).single();
    let { data, error } = await pedir(cols + ", categoria, capsula");
    if (error) ({ data, error } = await pedir(cols + ", categoria"));
    if (error) ({ data, error } = await pedir(cols));
    if (token !== peticion) return;
    if (error) {
      console.error(error);
      data = leerOff("carta_" + id);
      if (!data) {
        mensajeEnVisor("No se pudo cargar la carta. Revisa tu conexión: solo se pueden leer sin internet las que ya abriste antes.");
        return;
      }
      avisarSinConexion(true);
    } else {
      guardarOff("carta_" + id, data);
      registrarLectura(id);
    }
    carta = data;
    cache.set(id, carta);
  }
  if (token !== peticion) return;

  const animar = forzarSobre || !ANIMAR_SOLO_LA_PRIMERA_VEZ || !leidas().has(id);
  carta.fecha = carta.fecha || (cartas.find((c) => c.id === id) || {}).fecha;
  mostrarEnVisor(htmlDeCarta(carta, animar));
  prepararReaccion(id);
  anotarLeido("carta", id, cartas.find((c) => c.id === id));
  marcarLeida(id);
  renderMenu();
}

async function route() {
  if (document.body.classList.contains("bloqueado")) return;
  ocultarReaccion();
  const key = claveActual();
  marcarActivo();

  if (key === "contador") {
    peticion++;
    return mostrarEnVisor(htmlContador());
  }
  if (key === "cielo") {
    peticion++;
    return mostrarEnVisor(htmlCielo());
  }
  if (key.startsWith("sellada-")) {
    const id = Number(key.slice(8));
    const cap = capsulas.find((c) => c.id === id);
    if (cap) {
      peticion++;
      return mostrarEnVisor(htmlSellada(cap));
    }
    if (cartas.some((c) => c.id === id)) return abrirCarta(id);
  }
  if (key.startsWith("carta-")) {
    const id = Number(key.slice(6));
    if (cartas.some((c) => c.id === id)) return abrirCarta(id);
  }
  abrirPortafolio();
}

/* ---------- chulitos (enviado / recibido / leído) y "me gusta" ---------- */

const TEXTO_CHULOS = { 1: "Enviada", 2: "Recibida", 3: "Leída" };

// est.otra: lo que la otra persona ya recibió/leyó; est.mios: lo mío; gMios/gOtra: corazones
const est = { ok: false, otra: new Map(), mios: new Map(), gMios: new Set(), gOtra: new Set() };
const kk = (tipo, id) => tipo + ":" + id;
const nombreOtra = () => (isAdmin ? NOMBRE_OTRA : "Watari");
// yo soy quien lo envió (lo importado sin autor es del admin)
const esMio = (x) => (x && x.creado_por ? x.creado_por === miId : isAdmin);

async function cargarEstados() {
  if (!sb || !miId) return;
  try {
    const [r, g] = await Promise.all([
      sb.from("recibos").select("tipo, item_id, user_id, leida"),
      sb.from("me_gusta").select("tipo, item_id, user_id"),
    ]);
    if (r.error || g.error) {
      est.ok = false; // todavía no se ejecutó chulitos.sql: la función queda oculta
      return;
    }
    est.otra = new Map();
    est.mios = new Map();
    est.gMios = new Set();
    est.gOtra = new Set();
    (r.data || []).forEach((f) => {
      const v = { leida: !!f.leida };
      (f.user_id === miId ? est.mios : est.otra).set(kk(f.tipo, f.item_id), v);
    });
    (g.data || []).forEach((f) => (f.user_id === miId ? est.gMios : est.gOtra).add(kk(f.tipo, f.item_id)));
    est.ok = true;
  } catch (e) {
    est.ok = false;
  }
}

// cuántos corazones tiene (0-2) y quién lo dio, dicho con claridad
function resumenGusto(tipo, id, item) {
  const k = kk(tipo, id);
  const mia = est.gMios.has(k);
  const otra = est.gOtra.has(k);
  const otro = nombreOtra();
  const cnt = (mia ? 1 : 0) + (otra ? 1 : 0);
  const txt = mia && otra ? "A los dos les gustó ♥" : otra ? `A ${otro} le gustó ♥` : esMio(item) ? `${otro} aún no le da ♥` : "";
  return { mia, otra, cnt, txt };
}

// 1 = enviado (un chulo gris) · 2 = recibido (dos grises) · 3 = leído (dos rojos oscuros)
function nivelChulos(tipo, id) {
  const r = est.otra.get(kk(tipo, id));
  return !r ? 1 : r.leida ? 3 : 2;
}

// el que recibe avisa que ya le llegó (aparece en cuanto se abre la página o llega en vivo)
async function marcarRecibidos(tipo, lista) {
  if (!est.ok || !lista || !lista.length) return;
  const filas = lista
    .filter((x) => x.id && !esMio(x) && !est.mios.has(kk(tipo, x.id)))
    .map((x) => ({ tipo, item_id: x.id }));
  if (!filas.length) return;
  filas.forEach((f) => est.mios.set(kk(tipo, f.item_id), { leida: false }));
  try {
    const { error } = await sb
      .from("recibos")
      .upsert(filas, { onConflict: "tipo,item_id,user_id", ignoreDuplicates: true });
    if (error) filas.forEach((f) => est.mios.delete(kk(tipo, f.item_id)));
  } catch {}
}

async function marcarCancionesRecibidas() {
  if (!est.ok) return;
  const pedir = (cols) => sb.from("canciones").select(cols);
  let { data, error } = await pedir("id, creado_por, " + COLS_EXTRA);
  if (error) ({ data, error } = await pedir("id, creado_por"));
  if (error || !data) return;
  marcarRecibidos("cancion", data.filter((c) => estadoDe(c) === "publicada"));
}

// el que recibe avisa que ya la leyó (carta abierta / canción vista en pantalla)
async function anotarLeido(tipo, id, item) {
  if (!est.ok || !id || esMio(item)) return;
  const k = kk(tipo, id);
  const antes = est.mios.get(k);
  if (antes && antes.leida) return;
  est.mios.set(k, { leida: true });
  const ahora = new Date().toISOString();
  try {
    const r = await sb
      .from("recibos")
      .update({ leida: ahora })
      .eq("tipo", tipo)
      .eq("item_id", id)
      .eq("user_id", miId)
      .is("leida", null)
      .select("item_id");
    if (!r.error && (!r.data || !r.data.length) && !antes) {
      await sb
        .from("recibos")
        .upsert({ tipo, item_id: id, recibida: ahora, leida: ahora }, { onConflict: "tipo,item_id,user_id" });
    }
  } catch {}
}

async function alternarGusto(tipo, id) {
  if (!est.ok || !id) return;
  const k = kk(tipo, id);
  const mia = est.gMios.has(k);
  if (mia) est.gMios.delete(k);
  else {
    est.gMios.add(k);
    if (navigator.vibrate) navigator.vibrate(15);
  }
  repintarEstados();
  const { error } = mia
    ? await sb.from("me_gusta").delete().eq("tipo", tipo).eq("item_id", id).eq("user_id", miId)
    : await sb.from("me_gusta").insert({ tipo, item_id: id });
  if (error && error.code !== "23505") {
    console.error(error);
    if (mia) est.gMios.add(k);
    else est.gMios.delete(k); // no se pudo guardar: vuelve a como estaba
    repintarEstados();
  }
}

/* --- carta: el pie vive dentro de la carta; aquí solo se le manda el estado --- */

let barra = { id: null }; // carta abierta

function estadoDeCarta() {
  const c = barra.id ? cartas.find((x) => x.id === barra.id) : null;
  if (!c) return null;
  const g = resumenGusto("carta", barra.id, c);
  const fr =
    frases.ok && frases.carta === barra.id
      ? { mias: [...frases.mias], otra: [...frases.otra], nombre: nombreOtra() }
      : null;
  return { mio: g.mia, cnt: g.cnt, txt: g.txt, n: esMio(c) ? nivelChulos("carta", barra.id) : 0, fr };
}

// frases marcadas con corazón en la carta abierta
const frases = { ok: false, carta: null, mias: new Set(), otra: new Set() };

async function cargarFrases(id) {
  try {
    const r = await sb.from("frases_gusto").select("user_id, texto").eq("carta_id", id);
    if (r.error) {
      frases.ok = false;
      return;
    }
    frases.ok = true;
    frases.carta = id;
    frases.mias = new Set();
    frases.otra = new Set();
    (r.data || []).forEach((f) => (f.user_id === miId ? frases.mias : frases.otra).add(f.texto));
  } catch {
    frases.ok = false;
  }
}

async function alternarFrase(id, texto) {
  texto = String(texto || "").trim().slice(0, 400);
  if (!frases.ok || frases.carta !== id || texto.length < 4) return;
  const tenia = frases.mias.has(texto);
  if (tenia) frases.mias.delete(texto);
  else frases.mias.add(texto);
  pintarBarra();
  const { error } = tenia
    ? await sb.from("frases_gusto").delete().eq("carta_id", id).eq("user_id", miId).eq("texto", texto)
    : await sb.from("frases_gusto").insert({ carta_id: id, texto });
  if (error && error.code !== "23505") {
    console.error(error);
    if (tenia) frases.mias.add(texto);
    else frases.mias.delete(texto);
    pintarBarra();
  }
}

function pintarBarra() {
  if (!est.ok || !iframe.contentWindow) return;
  const e = estadoDeCarta();
  if (!e) return;
  try {
    iframe.contentWindow.postMessage({ app: "pw", t: "estado", items: { carta: e } }, "*");
  } catch {}
}

function ocultarReaccion() {
  barra = { id: null };
}

async function prepararReaccion(id) {
  barra = { id };
  await Promise.all([est.ok ? null : cargarEstados(), cargarFrases(id)]);
  if (barra.id === id) pintarBarra();
}

/* --- portafolio: lo mismo dentro de cada tarjeta (el visor habla con la página por mensajes) --- */

let portafolioItems = []; // canciones que se están mostrando (id y autor)

function enviarEstadoPortafolio() {
  if (claveActual() !== "portafolio" || !iframe.contentWindow || !est.ok) return;
  const items = {};
  portafolioItems.forEach((c) => {
    const g = resumenGusto("cancion", c.id, c);
    items[c.id] = { mio: g.mia, cnt: g.cnt, txt: g.txt, n: esMio(c) ? nivelChulos("cancion", c.id) : 0 };
  });
  try {
    iframe.contentWindow.postMessage({ app: "pw", t: "estado", items }, "*");
  } catch {}
}

function repintarEstados() {
  pintarBarra();
  enviarEstadoPortafolio();
}

window.addEventListener("message", (e) => {
  if (e.source !== iframe.contentWindow) return;
  const m = e.data;
  if (!m || m.app !== "pw") return;
  const portafolio = claveActual() === "portafolio";
  const id = Number(m.id);
  if (m.t === "listo") {
    if (portafolio) enviarEstadoPortafolio();
    else pintarBarra();
  } else if (m.t === "gusto") {
    if (portafolio) alternarGusto("cancion", id);
    else if (barra.id) alternarGusto("carta", barra.id);
  } else if (m.t === "cerrar-sobre") {
    if (!portafolio && barra.id) abrirCarta(barra.id, true);
  } else if (m.t === "abrir-ya") {
    if (claveActual().startsWith("sellada-")) cargarCartas(); // llegó la hora: la carta ya debería estar publicada
  } else if (m.t === "abrir") {
    const k = m.sellada ? "sellada-" : "carta-";
    if (Number.isInteger(id) && id > 0) location.hash = "#" + k + id;
  } else if (m.t === "frase") {
    if (!portafolio && barra.id) alternarFrase(barra.id, m.texto);
  } else if (m.t === "vista" && portafolio) {
    const c = portafolioItems.find((x) => x.id === id);
    if (c) anotarLeido("cancion", id, c).then(() => {});
  }
});

let timerEstado = null;
function hayEstado() {
  clearTimeout(timerEstado);
  timerEstado = setTimeout(async () => {
    await cargarEstados();
    repintarEstados();
  }, 250);
}


/* ---------- cambios en vivo (Supabase Realtime) ---------- */
let canal = null;
let timerVivo = null;
let accionVivo = null;
function mostrarAvisoVivo(texto, accion) {
  const el = $("aviso-vivo");
  if (!el) return;
  el.textContent = texto;
  accionVivo = accion || null;
  el.classList.add("visible");
  try {
    navigator.vibrate && navigator.vibrate(12);
  } catch {}
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("visible"), 8000);
}
let timerCan = null;
function hayCambio(p) {
  cache.clear();
  const tabla = p.table;
  const propio = p.new && p.new.creado_por && p.new.creado_por === miId;
  if (tabla === "canciones") {
    portafolioHtml = null; // se vuelve a armar la próxima vez que se abra
    clearTimeout(timerCan);
    timerCan = setTimeout(marcarCancionesRecibidas, 600); // llegó/cambió una canción: avisar que ya la recibí
    if (p.eventType === "INSERT" && !propio && !(p.new && p.new.es_borrador))
      mostrarAvisoVivo("Hay una canción nueva ♡", () => (location.hash = "#portafolio") && route());
  }
  clearTimeout(timerVivo);
  timerVivo = setTimeout(async () => {
    if (tabla === "cartas") {
      if (propio && p.new.es_borrador) return; // mi borrador automático: nada que avisar
      await cargarCartas();
      if (p.eventType === "INSERT" && !propio && !(p.new && p.new.es_borrador)) mostrarAvisoVivo("Llegó una carta nueva ♡");
    }
  }, 500);
}
function escucharCambios() {
  if (canal || !sb || !sb.channel) return;
  try {
    canal = sb
      .channel("cambios")
      .on("postgres_changes", { event: "*", schema: "public", table: "cartas" }, hayCambio)
      .on("postgres_changes", { event: "*", schema: "public", table: "canciones" }, hayCambio)
      .on("postgres_changes", { event: "*", schema: "public", table: "recibos" }, hayEstado)
      .on("postgres_changes", { event: "*", schema: "public", table: "me_gusta" }, hayEstado)
      .on("postgres_changes", { event: "*", schema: "public", table: "frases_gusto" }, () => {
        if (barra.id) cargarFrases(barra.id).then(pintarBarra);
      })
      .subscribe();
  } catch (e) {
    console.warn("Sin cambios en vivo:", e);
    canal = null;
  }
}
function dejarDeEscuchar() {
  if (canal && sb) {
    try {
      sb.removeChannel(canal);
    } catch {}
  }
  canal = null;
}

/* ---------- sesión ---------- */

let timerBloqueo = null;
function mostrarLogin(mensaje = "") {
  peticion++;
  dejarDeEscuchar();
  borrarOff();
  cartas = [];
  canciones = [];
  cache.clear();
  portafolioHtml = null;
  alternarMenu(false);
  panelAbierto = false;
  recordarPanel();
  ocultarOverlay($("admin"));
  const venia = !document.body.classList.contains("bloqueado");
  clearTimeout(timerBloqueo);
  $("login-error").textContent = mensaje;
  mostrarOverlay($("login"));
  const bloquear = () => {
    document.body.classList.add("bloqueado");
    clearTimeout(timerVisor);
    clearTimeout(timerFallo);
    iframe.classList.remove("cargando");
    iframe.removeAttribute("srcdoc");
    iframe.src = "about:blank";
  };
  // al cerrar sesión, primero se funde la pantalla de inicio y luego se oculta el sitio
  if (venia) timerBloqueo = setTimeout(bloquear, 450);
  else bloquear();
}

let yaEntro = false; // solo la primera entrada de esta carga puede conservar la ventana
async function entrar(session) {
  sincronizarReloj(); // ajusta el contador con la hora del servidor
  miId = session.user.id;
  miEmail = session.user.email || "";
  isAdmin =
    (session.user.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase();
  document
    .querySelectorAll(".solo-admin")
    .forEach((el) => el.classList.toggle("hidden", !isAdmin));

  clearTimeout(timerBloqueo);
  await cargarEstados();
  await cargarCartas();
  escucharCambios();
  marcarCancionesRecibidas();
  document.body.classList.remove("bloqueado"); // el sitio aparece detrás...
  ocultarOverlay($("login")); // ...mientras la pantalla de inicio se desvanece
  // al abrir la página se empieza en el portafolio (sin añadir un paso extra
  // al historial); pero si solo se recarga, se queda en la ventana actual
  let recarga = false;
  try {
    const nav = performance.getEntriesByType("navigation")[0];
    recarga = !!nav && nav.type === "reload" && !yaEntro;
  } catch (e) {}
  yaEntro = true;
  if (!recarga || !location.hash) {
    history.replaceState(null, "", location.pathname + location.search + "#portafolio");
  }
  route();
  if (recarga) await restaurarPanel();
}

async function cerrarSesion() {
  await sb.auth.signOut();
  mostrarLogin();
}

async function cargarCartas() {
  let offlineUsado = false;
  const pedir = (cols) =>
    sb
      .from("cartas")
      .select(cols)
      .order("fecha", { ascending: true })
      .order("id", { ascending: true });
  let { data, error } = await pedir("id, fecha, etiqueta, categoria, creado_por, capsula, " + COLS_EXTRA);
  tieneCapsula = !error;
  if (error) ({ data, error } = await pedir("id, fecha, etiqueta, categoria, creado_por, " + COLS_EXTRA));
  tieneExtras = !error;
  if (error) ({ data, error } = await pedir("id, fecha, etiqueta, categoria, creado_por"));
  if (error) ({ data, error } = await pedir("id, fecha, etiqueta, categoria"));
  // si todavía no se ejecutó categorias.sql, la columna no existe: se carga sin ella
  if (error) ({ data, error } = await pedir("id, fecha, etiqueta"));
  if (error) {
    console.error(error);
    const guardadas = leerOff("cartas");
    if (guardadas) {
      data = guardadas;
      error = null;
      offlineUsado = true;
      avisarSinConexion(true);
    }
  }
  todasCartas = error ? [] : data;
  cartas = todasCartas.filter((c) => estadoDe(c) === "publicada"); // el menú solo muestra lo publicado
  if (!error && !offlineUsado) guardarOff("cartas", cartas);
  await cargarCapsulas();
  renderMenu();
  if (isAdmin || tieneExtras) renderTodoAdmin();
  marcarRecibidos("carta", cartas);
  // si estaba mirando una cápsula y ya se abrió, se abre sola la carta
  const k = claveActual();
  if (k.startsWith("sellada-") && cartas.some((c) => c.id === Number(k.slice(8)))) location.hash = "#carta-" + k.slice(8);
}

async function cargarCapsulas() {
  capsulas = [];
  if (!tieneCapsula || !sb) return;
  try {
    const { data, error } = await sb.rpc("capsulas_selladas");
    if (!error && data) capsulas = data.filter((c) => new Date(c.publicar_en) > new Date());
  } catch {}
}

/* ---------- panel de administración: general ---------- */

const COLS_EXTRA = "es_borrador, publicar_en, borrada_en";
let tieneCapsula = false; // true cuando ya se ejecutó capsula-frases.sql
let capsulas = []; // cartas selladas: { id, publicar_en, categoria }
const NOMBRE_OTRA = "Zoe"; // la otra persona (para el resumen)
let tieneExtras = false; // true cuando ya se ejecutó panel.sql (papelera, borradores, programar)
let todasCartas = []; // todas las filas que ve esta cuenta (incluye borradores y papelera)
let todasCanciones = [];
let leidasPorOtra = null; // Set con los id de cartas que ya abrió la otra persona (null = sin datos)
let leidasPorMi = new Set(); // cartas que abrí yo (el admin)
let cuandoLeyo = new Map(); // id de carta -> fecha en que la abrió la otra persona
let tabAdmin = "cartas";
let filtroCartas = "todas";

function estadoDe(x) {
  if (x.borrada_en) return "papelera";
  if (x.es_borrador) return "borrador";
  if (x.publicar_en && new Date(x.publicar_en) > new Date()) return "programada";
  return "publicada";
}

function fechaHora(iso) {
  return new Date(iso).toLocaleString("es-CO", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

function aInputLocal(iso) {
  const d = new Date(iso);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

function normalizar(t) {
  return (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function msgLista(texto, esError = false) {
  const p = $("lista-msg");
  p.className = esError ? "error" : "ok";
  p.textContent = texto;
}

function mostrarVista(nombre) {
  ["inicio", "carta", "cancion"].forEach((v) =>
    $("v-" + v).classList.toggle("hidden", v !== nombre),
  );
  const el = $("v-" + nombre);
  el.classList.remove("entra");
  void el.offsetWidth;
  el.classList.add("entra");
  pintarSeg("a-categoria");
  pintarSeg("c-categoria");
  contarPalabras();
  $("admin").scrollTop = 0;
  actualizarPreview();
  recordarPanel();
  if (nombre === "inicio" && listaSucia) {
    listaSucia = false;
    refrescarAdmin();
  }
}

/* ---------- el panel recuerda dónde estabas si recargas la página ---------- */

let panelAbierto = false;
function recordarPanel() {
  try {
    if (!panelAbierto) return sessionStorage.removeItem("panel_estado");
    const v = vistaActual();
    sessionStorage.setItem(
      "panel_estado",
      JSON.stringify({
        vista: v,
        tab: tabAdmin,
        id: v === "carta" ? editId : v === "cancion" ? editCancionId : null,
      }),
    );
  } catch (e) {}
}

async function restaurarPanel() {
  let est = null;
  try {
    est = JSON.parse(sessionStorage.getItem("panel_estado") || "null");
  } catch (e) {}
  if (!est) return;
  await abrirAdmin();
  if (["cartas", "canciones", "papelera", "mas"].includes(est.tab)) mostrarTab(est.tab);
  if (est.vista === "carta") {
    if (est.id) await editar(est.id);
    else nuevaCarta();
  } else if (est.vista === "cancion") {
    if (est.id) await editarCancion(est.id);
    else nuevaCancion();
  }
  recordarPanel();
}

function vistaActual() {
  return ["carta", "cancion"].find((v) => !$("v-" + v).classList.contains("hidden")) || "inicio";
}

function mostrarTab(nombre) {
  tabAdmin = nombre;
  recordarPanel();
  ["cartas", "canciones", "papelera", "mas"].forEach((t) => {
    $("sec-" + t).classList.toggle("hidden", t !== nombre);
    $("tab-" + t).classList.toggle("activa", t === nombre);
  });
  msgLista("");
}

function actualizarExtras() {
  document.querySelectorAll(".solo-extras").forEach((el) => el.classList.toggle("hidden", !tieneExtras));
  $("aviso-sql").classList.toggle("hidden", tieneExtras);
}

async function abrirAdmin() {
  panelAbierto = true;
  limpiarFormulario();
  limpiarCancion();
  msgAdmin("");
  msgCancion("");
  msgLista("");
  $("mas-msg").textContent = "";
  mostrarVista("inicio");
  mostrarTab("cartas");
  actualizarExtras();
  renderTodoAdmin();
  mostrarOverlay($("admin"));
  recordarPanel();
  await refrescarAdmin();
}

async function volverAlInicio() {
  await guardarYa(); // lo escrito pasa a Borradores antes de salir
  mostrarVista("inicio");
}

async function cerrarPanel() {
  await guardarYa();
  panelAbierto = false;
  recordarPanel();
  ocultarOverlay($("admin"));
}

async function refrescarAdmin() {
  await Promise.all([cargarCartas(), cargarCancionesAdmin(), cargarLecturas()]);
  if (isAdmin && tieneExtras) await vaciarVieja();
  actualizarExtras();
  renderTodoAdmin();
}

// la papelera se vacía sola a los 30 días
async function vaciarVieja() {
  const limite = new Date(Date.now() - 30 * 864e5).toISOString();
  try {
    await Promise.all([
      sb.from("cartas").delete().lt("borrada_en", limite),
      sb.from("canciones").delete().lt("borrada_en", limite),
    ]);
  } catch {}
  const viejo = (x) => x.borrada_en && x.borrada_en < limite;
  todasCartas = todasCartas.filter((x) => !viejo(x));
  todasCanciones = todasCanciones.filter((x) => !viejo(x));
  canciones = todasCanciones.filter((x) => !x.borrada_en);
}

async function cargarLecturas() {
  leidasPorOtra = null;
  leidasPorMi = new Set();
  cuandoLeyo = new Map();
  if (!isAdmin) return;
  try {
    const { data, error } = await sb.from("lecturas").select("carta_id, email, primera");
    if (error || !data) return;
    const esMia = (r) => (r.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase();
    leidasPorMi = new Set(data.filter(esMia).map((r) => r.carta_id));
    const otras = data.filter((r) => !esMia(r));
    leidasPorOtra = new Set(otras.map((r) => r.carta_id));
    otras.forEach((r) => {
      const antes = cuandoLeyo.get(r.carta_id);
      if (!antes || (r.primera && r.primera < antes)) cuandoLeyo.set(r.carta_id, r.primera);
    });
  } catch {}
}

function renderTodoAdmin() {
  renderResumen();
  renderFiltros();
  renderListaAdmin();
  renderListaCanciones();
  renderPapelera();
}

/* ---------- panel: resumen ---------- */

function sinAbrir() {
  if (!leidasPorOtra) return [];
  return todasCartas.filter(
    (c) => estadoDe(c) === "publicada" && claveCategoria(c) === "ella" && !leidasPorOtra.has(c.id),
  );
}

function renderResumen() {
  const pub = (a) => a.filter((x) => estadoDe(x) === "publicada").length;
  const cuenta = (e) =>
    todasCartas.filter((x) => estadoDe(x) === e).length + todasCanciones.filter((x) => estadoDe(x) === e).length;
  const tiles = [
    { n: pub(todasCartas), t: "cartas" },
    { n: pub(todasCanciones), t: "canciones" },
  ];
  if (leidasPorOtra) tiles.push({ n: sinAbrir().length, t: `sin abrir por ${NOMBRE_OTRA}`, f: "sinabrir" });
  if (tieneExtras) {
    if (cuenta("borrador")) tiles.push({ n: cuenta("borrador"), t: "borradores", f: "borrador" });
    if (cuenta("programada")) tiles.push({ n: cuenta("programada"), t: "programadas", f: "programada" });
  }
  $("resumen").innerHTML = tiles
    .map(
      (x) =>
        `<${x.f ? "button type=\"button\"" : "div"} class="tile${x.f ? " clic" : ""}"${x.f ? ` data-f="${x.f}"` : ""}>` +
        `<b>${x.n}</b><span>${esc(x.t)}</span></${x.f ? "button" : "div"}>`,
    )
    .join("");
  const nPap = todasCartas.filter((x) => x.borrada_en).length + todasCanciones.filter((x) => x.borrada_en).length;
  const cp = $("cuenta-papelera");
  cp.textContent = nPap;
  cp.classList.toggle("hidden", !nPap);
}

function renderFiltros() {
  const f = [
    ["todas", "Todas"],
    ["ella", "Para ella"],
    ["el", "Para él"],
  ];
  if (tieneExtras) f.push(["borrador", "Borradores"], ["programada", "Programadas"]);
  if (leidasPorOtra) f.push(["sinabrir", "Sin abrir"]);
  $("filtros-cartas").innerHTML = f
    .map(([k, t]) => `<button type="button" class="chip-f${filtroCartas === k ? " activa" : ""}" data-f="${k}">${t}</button>`)
    .join("");
}

/* ---------- panel: vista previa ---------- */

let timerPreview = null;
function programarPreview() {
  clearTimeout(timerPreview);
  timerPreview = setTimeout(actualizarPreview, 250);
}

function htmlPreviewCarta() {
  const d = camposCarta();
  if (d.modo === "html") {
    return d.html.trim()
      ? prepararHtml({ html: d.html, base_url: d.base.trim() || null })
      : mensajeHtml("Pega o sube el código de la carta para ver cómo queda.");
  }
  if (!d.texto.trim())
    return mensajeHtml("Escribe el texto de la carta para ver cómo queda.");
  return plantillaCarta({
    categoria: d.categoria,
    fecha: d.fecha || hoyISO(),
    fecha_mostrar: d.fecha_mostrar.trim() || null,
    texto: d.texto.trim(),
    despedida: d.despedida.trim() || null,
  });
}

function htmlPreviewCancion() {
  const d = camposCancion();
  if (!d.titulo.trim() && !d.descripcion.trim())
    return mensajeHtml("Escribe el título y la descripción para ver cómo queda.");
  return htmlPortafolio([
    {
      categoria: d.categoria,
      titulo: d.titulo.trim() || "Título de la canción",
      url: d.url,
      descripcion: d.descripcion,
    },
  ]);
}

function actualizarPreview() {
  if ($("prev-carta-det").open && vistaActual() === "carta")
    $("prev-carta").srcdoc = htmlPreviewCarta();
  if ($("prev-cancion-det").open && vistaActual() === "cancion")
    $("prev-cancion").srcdoc = htmlPreviewCancion();
}

/* ---------- panel: borrador automático (lo que escribes se guarda solo en este dispositivo) ---------- */

const BORRADOR_CARTA = "borrador_carta";
const BORRADOR_CANCION = "borrador_cancion";

function camposCarta() {
  return {
    categoria: $("a-categoria").value,
    modo: $("a-modo").value,
    fecha: $("a-fecha").value,
    etiqueta: $("a-etiqueta").value,
    fecha_mostrar: $("a-fecha-mostrar").value,
    texto: $("a-texto").value,
    despedida: $("a-despedida").value,
    base: $("a-base").value,
    html: $("a-html").value,
  };
}

function camposCancion() {
  return {
    categoria: $("c-categoria").value,
    titulo: $("c-titulo").value,
    url: $("c-url").value,
    descripcion: $("c-desc").value,
  };
}

function aplicarCamposCarta(d) {
  $("a-categoria").value = CATEGORIAS[d.categoria] ? d.categoria : "ella";
  $("a-modo").value = d.modo === "html" ? "html" : "texto";
  aplicarModo();
  $("a-fecha").value = d.fecha || "";
  $("a-etiqueta").value = d.etiqueta || "";
  $("a-fecha-mostrar").value = d.fecha_mostrar || "";
  $("a-texto").value = d.texto || "";
  $("a-despedida").value = d.despedida || "";
  $("a-base").value = d.base || "";
  $("a-html").value = d.html || "";
}

function aplicarCamposCancion(d) {
  $("c-categoria").value = CATEGORIAS[d.categoria] ? d.categoria : "ella";
  $("c-titulo").value = d.titulo || "";
  $("c-url").value = d.url || "";
  $("c-desc").value = d.descripcion || "";
  reiniciarHistorial();
  detectarSpotify();
}

let timerBorrador = null;
function guardarBorrador() {
  clearTimeout(timerBorrador);
  timerBorrador = setTimeout(() => {
    if (!editId && vistaActual() === "carta") {
      const d = camposCarta();
      const hay = d.texto.trim() || d.despedida.trim() || d.html.trim() ||
        d.etiqueta.trim() || d.fecha_mostrar.trim();
      escribirLS(BORRADOR_CARTA, hay ? d : null);
    }
    if (!editCancionId && vistaActual() === "cancion") {
      const d = camposCancion();
      const hay = d.titulo.trim() || d.url.trim() || d.descripcion.trim();
      escribirLS(BORRADOR_CANCION, hay ? d : null);
    }
  }, 500);
  programarAutoguardado();
}

/* ---------- panel: lo que no guardes pasa solo a Borradores (en el servidor) ---------- */

const nuevaAuto = { a: false, c: false }; // true = la fila la creó el guardado automático
const enVuelo = { a: null, c: null }; // promesa del guardado en curso
const repetir = { a: false, c: false };
let listaSucia = false;
let timerAuto = null;

function filaAutoCarta() {
  const d = camposCarta();
  const esTexto = d.modo === "texto";
  if (esTexto ? !d.texto.trim() : !d.html.trim()) return null;
  return {
    modo: d.modo,
    categoria: d.categoria,
    fecha: d.fecha || hoyISO(),
    etiqueta: d.etiqueta.trim() || null,
    fecha_mostrar: esTexto ? d.fecha_mostrar.trim() || null : null,
    texto: esTexto ? d.texto.trim() : null,
    despedida: esTexto ? d.despedida.trim() || null : null,
    base_url: esTexto ? null : d.base.trim() || null,
    html: esTexto ? null : d.html,
    es_borrador: true,
    publicar_en: null,
  };
}

function filaAutoCancion() {
  const d = camposCancion();
  if (!d.titulo.trim() && !d.url.trim() && !d.descripcion.trim()) return null;
  return {
    categoria: d.categoria,
    titulo: d.titulo.trim() || "Sin título",
    url: d.url.trim(),
    descripcion: d.descripcion.trim() || null,
    es_borrador: true,
    publicar_en: null,
  };
}

// guarda lo que hay escrito como borrador; solo toca filas nuevas o que ya sean borradores
async function autoguardar(p) {
  if (!tieneExtras || !sb) return;
  const esA = p === "a";
  if (vistaActual() !== (esA ? "carta" : "cancion")) return;
  if (enVuelo[p]) {
    repetir[p] = true;
    return enVuelo[p];
  }
  const id = esA ? editId : editCancionId;
  if (id && !nuevaAuto[p] && estadoInicial[p] !== "borrador") return; // publicada o programada: no se toca
  const fila = esA ? filaAutoCarta() : filaAutoCancion();
  if (!fila) return;
  const tabla = esA ? "cartas" : "canciones";
  enVuelo[p] = (async () => {
    try {
      let r;
      if (id) r = await sb.from(tabla).update(fila).eq("id", id).select("id");
      else {
        if (!esA) fila.orden = canciones.reduce((m, c) => Math.max(m, c.orden || 0), 0) + 1;
        r = await sb.from(tabla).insert(fila).select("id");
      }
      if (r.error || !r.data || !r.data.length) return;
      if (!id) {
        // tras el await el usuario pudo cambiar de pantalla: solo se adopta si sigue siendo el mismo formulario
        if (esA) editId = r.data[0].id;
        else editCancionId = r.data[0].id;
        nuevaAuto[p] = true;
        estadoInicial[p] = "borrador";
        escribirLS(esA ? BORRADOR_CARTA : BORRADOR_CANCION, null);
        if (esA) textoBotonCarta();
        else textoBotonCancion();
        recordarPanel(); // si recargas, vuelves a este borrador
      }
      if (esA) cache.delete(editId);
      listaSucia = true;
      (esA ? msgAdmin : msgCancion)("Guardado en Borradores ✓");
    } catch (e) {
      console.warn("Autoguardado:", e);
    }
  })();
  await enVuelo[p];
  enVuelo[p] = null;
  if (repetir[p]) {
    repetir[p] = false;
    await autoguardar(p);
  }
}

function programarAutoguardado() {
  clearTimeout(timerAuto);
  timerAuto = setTimeout(() => {
    autoguardar("a");
    autoguardar("c");
  }, 2500);
}

// guarda ya (al salir del editor o de la página)
async function guardarYa() {
  clearTimeout(timerAuto);
  await Promise.all([autoguardar("a"), autoguardar("c")]);
}

// descarta el borrador que creó el guardado automático (botón Limpiar)
function descartarAuto(p, id) {
  if (!id || !nuevaAuto[p]) return;
  sb.from(p === "a" ? "cartas" : "canciones")
    .update({ borrada_en: new Date().toISOString() })
    .eq("id", id)
    .then(() => {
      listaSucia = true;
    });
}

/* ---------- panel: estado (publicar ahora / borrador / programar) ---------- */

const estadoInicial = { a: "publicada", c: "publicada" };
const forzarBorrador = { a: false, c: false };

function alCambiarEstado(p) {
  const est = $(`${p}-estado`).value;
  $(`${p}-prog-wrap`).classList.toggle("hidden", est !== "programada");
  $(`${p}-programar`).textContent = est === "programada" ? "Quitar programación" : "Programar…";
  if (p === "a") $("a-capsula-wrap").classList.toggle("hidden", est !== "programada" || !tieneCapsula);
  if (est === "programada" && !$(`${p}-prog`).value) {
    const m = new Date();
    m.setDate(m.getDate() + 1);
    m.setHours(8, 0, 0, 0);
    $(`${p}-prog`).value = aInputLocal(m.toISOString());
  }
  if (p === "a") textoBotonCarta();
  else textoBotonCancion();
}

function textoBoton(p, est, editando, nombre) {
  if (est === "programada") return `Programar ${nombre}`;
  return editando && estadoInicial[p] === "publicada" ? "Guardar cambios" : `Publicar ${nombre}`;
}
function textoBotonCarta() {
  $("a-guardar").textContent = textoBoton("a", $("a-estado").value, !!editId, "carta");
}
function textoBotonCancion() {
  $("c-guardar").textContent = textoBoton("c", $("c-estado").value, !!editCancionId, "canción");
}

function aplicarEstado(p, item) {
  const e = item ? estadoDe(item) : "publicada";
  estadoInicial[p] = e;
  // un borrador se "publica" con el botón principal; para seguir como borrador está "Guardar borrador"
  $(`${p}-estado`).value = e === "programada" ? "programada" : "ahora";
  $(`${p}-prog`).value = e === "programada" ? aInputLocal(item.publicar_en) : "";
  if (p === "a") $("a-capsula").checked = !!(item && item.capsula);
  alCambiarEstado(p);
}

// devuelve las columnas de estado para guardar, o un error en texto
function leerEstado(p, comoBorrador = false) {
  if (!tieneExtras) return { fila: {} };
  const est = comoBorrador ? "borrador" : $(`${p}-estado`).value;
  if (est === "borrador") return { fila: { es_borrador: true, publicar_en: null } };
  if (est === "programada") {
    const v = $(`${p}-prog`).value;
    if (!v) return { error: "Elige la fecha y la hora de publicación." };
    const d = new Date(v);
    if (isNaN(d) || d <= new Date()) return { error: "La hora de publicación debe ser en el futuro." };
    return { fila: { es_borrador: false, publicar_en: d.toISOString() }, cuando: d.toISOString() };
  }
  return { fila: { es_borrador: false, publicar_en: null } };
}

/* ---------- panel: cartas ---------- */

function msgAdmin(texto, esError = false) {
  const p = $("admin-msg");
  p.className = esError ? "error" : "ok";
  p.textContent = texto;
}

function aplicarModo() {
  const modo = $("a-modo").value;
  document.querySelectorAll("#admin-form [data-modo]").forEach((el) => {
    el.classList.toggle("hidden", el.dataset.modo !== modo);
  });
  if (modo === "html") $("a-avanzado").open = true;
}

function contarPalabras() {
  const t = $("a-texto").value.trim();
  const n = t ? t.split(/\s+/).length : 0;
  $("a-contador").textContent = `${n} ${n === 1 ? "palabra" : "palabras"}`;
}

// quien escribe casi siempre le escribe a la otra persona
function categoriaPorDefecto() {
  return isAdmin ? "ella" : "el";
}

function pintarSeg(idSelect) {
  const v = $(idSelect).value;
  document.querySelectorAll(`[data-seg="${idSelect}"] button`).forEach((b) => {
    b.classList.toggle("activa", b.dataset.v === v);
    b.setAttribute("aria-pressed", b.dataset.v === v ? "true" : "false");
  });
}

function limpiarFormulario() {
  editId = null;
  nuevaAuto.a = false;
  repetir.a = false;
  $("admin-form").reset();
  $("a-categoria").value = categoriaPorDefecto();
  aplicarModo();
  contarPalabras();
  aplicarEstado("a", null);
}

function btnIco(accion, id, icono, titulo, tipo) {
  return (
    `<button type="button" class="ico" data-accion="${accion}" data-id="${id}"${tipo ? ` data-tipo="${tipo}"` : ""} ` +
    `title="${titulo}" aria-label="${titulo}"><span class="material-icons">${icono}</span></button>`
  );
}

function chipsDe(item) {
  const k = claveCategoria(item);
  let h = `<span class="chip cat-${k}">${esc(CATEGORIAS[k].nombre)}</span>`;
  const e = estadoDe(item);
  if (e === "borrador") h += `<span class="chip est est-borrador">Borrador</span>`;
  if (e === "programada") h += `<span class="chip est est-prog">${item.capsula ? "Cápsula" : "Programada"} · ${esc(fechaHora(item.publicar_en))}</span>`;
  return h;
}

// quién ya abrió la carta: la otra persona si es "para ella"; yo si es "para él"
function chipLectura(c, sin) {
  if (!leidasPorOtra || estadoDe(c) !== "publicada") return "";
  if (claveCategoria(c) === "ella") {
    if (sin.has(c.id)) return `<span class="chip est est-sin">Sin abrir por ${NOMBRE_OTRA}</span>`;
    const cuando = cuandoLeyo.get(c.id);
    return `<span class="chip est est-ok">${NOMBRE_OTRA} la abrió${cuando ? " · " + esc(fechaHora(cuando)) : ""}</span>`;
  }
  return leidasPorMi.has(c.id) ? "" : `<span class="chip est est-sin">Tú no la has abierto</span>`;
}

function renderListaAdmin() {
  const ul = $("admin-lista");
  if (!ul) return;
  const q = normalizar($("buscar-cartas").value.trim());
  const sin = new Set(sinAbrir().map((c) => c.id));
  let filas = todasCartas.filter((c) => !c.borrada_en);
  if (filtroCartas === "ella" || filtroCartas === "el") filas = filas.filter((c) => claveCategoria(c) === filtroCartas);
  if (filtroCartas === "borrador" || filtroCartas === "programada") filas = filas.filter((c) => estadoDe(c) === filtroCartas);
  if (filtroCartas === "sinabrir") filas = filas.filter((c) => sin.has(c.id));
  if (q)
    filas = filas.filter((c) =>
      normalizar(`${etiquetaDe(c)} ${formatoFecha(c.fecha)} ${CATEGORIAS[claveCategoria(c)].nombre}`).includes(q),
    );
  filas.sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "") || b.id - a.id);

  ul.innerHTML = "";
  if (!filas.length) {
    ul.innerHTML = `<li class="vacio">${todasCartas.length ? "No hay cartas con ese filtro." : "Todavía no hay cartas."}</li>`;
    return;
  }
  filas.forEach((c, i) => {
    const li = document.createElement("li");
    li.style.setProperty("--i", Math.min(i, 10));
    const txt = document.createElement("span");
    txt.className = "texto";
    const nombre = document.createElement("span");
    nombre.className = "nombre";
    nombre.textContent = etiquetaDe(c);
    const chips = document.createElement("span");
    chips.className = "chips";
    chips.innerHTML = chipsDe(c) + chipLectura(c, sin);
    txt.append(nombre, chips);
    const acciones = document.createElement("span");
    acciones.className = "acciones";
    acciones.innerHTML = puedeEditar(c)
      ? btnIco("editar", c.id, "edit", "Editar") +
        btnIco("duplicar", c.id, "content_copy", "Duplicar") +
        btnIco("borrar", c.id, "delete_outline", tieneExtras ? "Mandar a la papelera" : "Borrar")
      : "";
    li.append(txt, acciones);
    ul.appendChild(li);
  });
}

function nuevaCarta() {
  limpiarFormulario();
  $("a-fecha").value = hoyISO();
  $("t-carta").textContent = "Nueva carta";
  const bc = leerLS(BORRADOR_CARTA);
  if (bc) {
    aplicarCamposCarta(bc);
    msgAdmin("Recuperé lo que estabas escribiendo. Pulsa Limpiar si no lo quieres.");
  } else msgAdmin("");
  mostrarVista("carta");
}

function llenarFormularioCarta(data) {
  $("a-categoria").value = claveCategoria(data);
  $("a-modo").value = data.modo === "texto" ? "texto" : "html";
  aplicarModo();
  $("a-fecha").value = data.fecha;
  $("a-etiqueta").value = data.etiqueta || "";
  $("a-fecha-mostrar").value = data.fecha_mostrar || "";
  $("a-texto").value = data.texto || "";
  $("a-despedida").value = data.despedida || "";
  $("a-base").value = data.base_url || "";
  $("a-html").value = data.html || "";
}

async function traerCarta(id) {
  const { data, error } = await sb.from("cartas").select("*").eq("id", id).single();
  if (error || !data) {
    msgLista("No se pudo cargar la carta.", true);
    return null;
  }
  return data;
}

async function editar(id) {
  const c0 = todasCartas.find((x) => x.id === id);
  if (c0 && !puedeEditar(c0)) return msgLista("Solo puedes editar las cartas que tú creaste.", true);
  msgLista("Cargando…");
  const data = await traerCarta(id);
  if (!data) return;
  msgLista("");
  limpiarFormulario();
  editId = id;
  llenarFormularioCarta(data);
  aplicarEstado("a", data);
  $("t-carta").textContent = "Editar carta";
  msgAdmin("");
  mostrarVista("carta");
}

async function duplicarCarta(id) {
  const c0 = todasCartas.find((x) => x.id === id);
  if (c0 && !puedeEditar(c0)) return msgLista("Solo puedes copiar las cartas que tú creaste.", true);
  msgLista("Copiando…");
  const data = await traerCarta(id);
  if (!data) return;
  msgLista("");
  limpiarFormulario();
  llenarFormularioCarta(data);
  $("a-fecha").value = hoyISO();
  $("a-etiqueta").value = "";
  $("t-carta").textContent = "Nueva carta (copia)";
  msgAdmin(tieneExtras ? "Es una copia: cámbiala y publícala, o guárdala como borrador." : "Es una copia: cambia lo que quieras.");
  mostrarVista("carta");
}

async function borrar(id) {
  const c = todasCartas.find((x) => x.id === id);
  if (c && !puedeEditar(c)) return msgLista("Solo puedes borrar las cartas que tú creaste.", true);
  const nombre = c ? etiquetaDe(c) : "";
  let q = sb.from("cartas");
  if (tieneExtras) {
    if (!confirm(`¿Mandar la carta ${nombre} a la papelera? La puedes recuperar durante 30 días.`)) return;
    q = q.update({ borrada_en: new Date().toISOString() });
  } else {
    if (!confirm(`¿Borrar la carta ${nombre}? No se puede deshacer.`)) return;
    q = q.delete();
  }
  const { data, error } = await q.eq("id", id).select("id");
  if (error || !data || !data.length) return msgLista("No se pudo borrar (¿tienes permisos?).", true);
  cache.delete(id);
  await refrescarAdmin();
  msgLista(tieneExtras ? "Carta en la papelera ✓" : "Carta borrada.");
  route();
}

async function guardar(e) {
  e.preventDefault();
  const comoBorrador = forzarBorrador.a;
  forzarBorrador.a = false;
  const modo = $("a-modo").value;
  const esTexto = modo === "texto";
  clearTimeout(timerAuto);
  if (enVuelo.a) await enVuelo.a;
  const eraNueva = !editId || nuevaAuto.a;

  const fila = {
    modo,
    categoria: $("a-categoria").value,
    fecha: $("a-fecha").value,
    etiqueta: $("a-etiqueta").value.trim() || null,
    fecha_mostrar: esTexto ? $("a-fecha-mostrar").value.trim() || null : null,
    texto: esTexto ? $("a-texto").value.trim() : null,
    despedida: esTexto ? $("a-despedida").value.trim() || null : null,
    base_url: esTexto ? null : $("a-base").value.trim() || null,
    html: esTexto ? null : $("a-html").value,
  };

  if (!fila.fecha) return msgAdmin("Falta la fecha.", true);
  if (esTexto && !fila.texto) return msgAdmin("Falta el texto de la carta.", true);
  if (!esTexto && !(fila.html || "").trim())
    return msgAdmin("Falta el código de la carta.", true);
  const est = leerEstado("a", comoBorrador);
  if (est.error) return msgAdmin(est.error, true);
  Object.assign(fila, est.fila);
  if (tieneCapsula) {
    if (fila.publicar_en) fila.capsula = $("a-capsula").checked; // programada: ¿se ve sellada en el menú?
    else if (!fila.es_borrador && estadoInicial.a !== "publicada") fila.capsula = false; // se publicó antes de tiempo
  }

  $("a-guardar").disabled = true;
  let fallo = false;

  if (editId) {
    const { data, error } = await sb
      .from("cartas")
      .update(fila)
      .eq("id", editId)
      .select("id");
    fallo = !!error || !data || !data.length;
    cache.delete(editId);
  } else {
    const { error } = await sb.from("cartas").insert(fila);
    fallo = !!error;
  }
  $("a-guardar").disabled = false;

  if (fallo)
    return msgAdmin("No se pudo guardar (¿ya ejecutaste panel.sql?).", true);

  if (eraNueva) escribirLS(BORRADOR_CARTA, null);
  const como = fila.es_borrador
    ? "Borrador guardado ✓"
    : est.cuando
      ? `Carta programada para ${fechaHora(est.cuando)} ✓`
      : eraNueva
        ? "Carta publicada ✓"
        : "Cambios guardados ✓";
  limpiarFormulario();
  mostrarVista("inicio");
  mostrarTab("cartas");
  msgLista(como);
  await refrescarAdmin();
  route();
}

/* ---------- panel: canciones ---------- */

function msgCancion(texto, esError = false) {
  const p = $("cancion-msg");
  p.className = esError ? "error" : "ok";
  p.textContent = texto;
}

function limpiarCancion() {
  editCancionId = null;
  nuevaAuto.c = false;
  repetir.c = false;
  $("cancion-form").reset();
  $("c-categoria").value = categoriaPorDefecto();
  $("c-spotify").classList.add("hidden");
  ultimoSpotify = "";
  tituloAuto = "";
  reiniciarHistorial();
  aplicarEstado("c", null);
}

function refrescarPortafolio() {
  portafolioHtml = null;
  if (claveActual() === "portafolio") route();
}

function tituloEnUnaLinea(t) {
  return (t || "").replace(/\s*\n\s*/g, " ");
}

async function cargarCancionesAdmin() {
  const pedir = (cols) =>
    sb
      .from("canciones")
      .select(cols)
      .order("orden", { ascending: false })
      .order("id", { ascending: false });
  const base = "id, orden, titulo, categoria, creado_por";
  let { data, error } = await pedir(base + ", " + COLS_EXTRA);
  if (error) ({ data, error } = await pedir(base));
  if (error) ({ data, error } = await pedir("id, orden, titulo, categoria"));
  if (error) ({ data, error } = await pedir("id, orden, titulo"));
  if (error) {
    console.error(error);
    msgLista("No se pudieron cargar las canciones.", true);
  }
  todasCanciones = error ? [] : data;
  canciones = todasCanciones.filter((x) => !x.borrada_en);
  renderListaCanciones();
}

function renderListaCanciones() {
  const ul = $("canciones-lista");
  ul.innerHTML = "";
  if (!canciones.length) {
    ul.innerHTML = `<li class="vacio">Todavía no hay canciones.</li>`;
    return;
  }
  canciones.forEach((c) => {
    const li = document.createElement("li");
    li.dataset.id = c.id;
    const asa = document.createElement("span");
    asa.className = "asa";
    asa.title = "Arrastra para cambiar el orden";
    asa.setAttribute("aria-label", "Arrastrar para cambiar el orden");
    asa.textContent = "⋮⋮";
    const txt = document.createElement("span");
    txt.className = "texto";
    const nombre = document.createElement("span");
    nombre.className = "nombre";
    nombre.textContent = tituloEnUnaLinea(c.titulo);
    const chips = document.createElement("span");
    chips.className = "chips";
    chips.innerHTML = chipsDe(c);
    txt.append(nombre, chips);
    const acciones = document.createElement("span");
    acciones.className = "acciones";
    acciones.innerHTML = puedeEditar(c)
      ? btnIco("editar", c.id, "edit", "Editar") +
        btnIco("duplicar", c.id, "content_copy", "Duplicar") +
        btnIco("borrar", c.id, "delete_outline", tieneExtras ? "Mandar a la papelera" : "Borrar")
      : "";
    // solo el admin reordena el portafolio (cambia el orden de todas)
    if (isAdmin) li.append(asa, txt, acciones);
    else li.append(txt, acciones);
    ul.appendChild(li);
  });
}

function nuevaCancion() {
  limpiarCancion();
  $("t-cancion").textContent = "Nueva canción";
  const bs = leerLS(BORRADOR_CANCION);
  if (bs) {
    aplicarCamposCancion(bs);
    msgCancion("Recuperé lo que estabas escribiendo. Pulsa Limpiar si no lo quieres.");
  } else msgCancion("");
  mostrarVista("cancion");
}

async function traerCancion(id) {
  const { data, error } = await sb.from("canciones").select("*").eq("id", id).single();
  if (error || !data) {
    msgLista("No se pudo cargar la canción.", true);
    return null;
  }
  return data;
}

async function editarCancion(id) {
  const c0 = canciones.find((x) => x.id === id);
  if (c0 && !puedeEditar(c0)) return msgLista("Solo puedes editar las canciones que tú creaste.", true);
  msgLista("Cargando…");
  const data = await traerCancion(id);
  if (!data) return;
  msgLista("");
  limpiarCancion();
  editCancionId = id;
  $("c-categoria").value = claveCategoria(data);
  $("c-titulo").value = data.titulo || "";
  $("c-url").value = data.url || "";
  $("c-desc").value = data.descripcion || "";
  reiniciarHistorial();
  aplicarEstado("c", data);
  $("t-cancion").textContent = "Editar canción";
  msgCancion("");
  mostrarVista("cancion");
  detectarSpotify(true);
}

async function duplicarCancion(id) {
  const c0 = canciones.find((x) => x.id === id);
  if (c0 && !puedeEditar(c0)) return msgLista("Solo puedes copiar las canciones que tú creaste.", true);
  msgLista("Copiando…");
  const data = await traerCancion(id);
  if (!data) return;
  msgLista("");
  limpiarCancion();
  $("c-categoria").value = claveCategoria(data);
  $("c-titulo").value = data.titulo || "";
  $("c-url").value = data.url || "";
  $("c-desc").value = data.descripcion || "";
  reiniciarHistorial();
  $("t-cancion").textContent = "Nueva canción (copia)";
  msgCancion(tieneExtras ? "Es una copia: cámbiala y publícala, o guárdala como borrador." : "Es una copia: cambia lo que quieras.");
  mostrarVista("cancion");
  detectarSpotify(true);
}

async function borrarCancion(id) {
  const c = canciones.find((x) => x.id === id);
  if (c && !puedeEditar(c)) return msgLista("Solo puedes borrar las canciones que tú creaste.", true);
  const nombre = c ? tituloEnUnaLinea(c.titulo) : "";
  let q = sb.from("canciones");
  if (tieneExtras) {
    if (!confirm(`¿Mandar la canción "${nombre}" a la papelera? La puedes recuperar durante 30 días.`)) return;
    q = q.update({ borrada_en: new Date().toISOString() });
  } else {
    if (!confirm(`¿Borrar la canción "${nombre}"? No se puede deshacer.`)) return;
    q = q.delete();
  }
  const { data, error } = await q.eq("id", id).select("id");
  if (error || !data || !data.length) return msgLista("No se pudo borrar (¿tienes permisos?).", true);
  await refrescarAdmin();
  msgLista(tieneExtras ? "Canción en la papelera ✓" : "Canción borrada.");
  refrescarPortafolio();
}

// guarda el orden que quedó en pantalla (arriba = más reciente = número más alto)
async function guardarOrden(ids) {
  const actuales = new Map(canciones.map((c) => [c.id, c.orden]));
  const cambios = ids
    .map((id, k) => ({ id, orden: ids.length - k }))
    .filter((x) => actuales.get(x.id) !== x.orden);
  if (!cambios.length) return;

  msgLista("Guardando el orden…");
  const resultados = await Promise.all(
    cambios.map((x) =>
      sb.from("canciones").update({ orden: x.orden }).eq("id", x.id).select("id"),
    ),
  );
  const fallo = resultados.some((r) => r.error || !r.data || !r.data.length);
  await cargarCancionesAdmin();
  if (fallo) return msgLista("No se pudo guardar el orden (¿eres el admin?).", true);
  msgLista("Orden guardado ✓");
  refrescarPortafolio();
}

async function guardarCancion(e) {
  e.preventDefault();
  const comoBorrador = forzarBorrador.c;
  forzarBorrador.c = false;
  clearTimeout(timerAuto);
  if (enVuelo.c) await enVuelo.c;
  const eraNueva = !editCancionId || nuevaAuto.c;
  const fila = {
    categoria: $("c-categoria").value,
    titulo: $("c-titulo").value.trim(),
    url: $("c-url").value.trim(),
    descripcion: $("c-desc").value.trim() || null,
  };
  if (!fila.titulo) return msgCancion("Falta el título.", true);
  if (!/^https?:\/\//i.test(fila.url))
    return msgCancion("El link debe empezar por https://", true);
  const est = leerEstado("c", comoBorrador);
  if (est.error) return msgCancion(est.error, true);
  Object.assign(fila, est.fila);

  $("c-guardar").disabled = true;
  let fallo = false;

  if (editCancionId) {
    if (nuevaAuto.c) fila.orden = canciones.reduce((m, c) => Math.max(m, c.orden || 0), 0) + 1;
    const { data, error } = await sb
      .from("canciones")
      .update(fila)
      .eq("id", editCancionId)
      .select("id");
    fallo = !!error || !data || !data.length;
  } else {
    // número más alto = más reciente = arriba del portafolio
    fila.orden = canciones.reduce((m, c) => Math.max(m, c.orden || 0), 0) + 1;
    const { error } = await sb.from("canciones").insert(fila);
    fallo = !!error;
  }
  $("c-guardar").disabled = false;

  if (fallo)
    return msgCancion("No se pudo guardar (¿eres el admin? ¿ya ejecutaste panel.sql?).", true);

  if (eraNueva) escribirLS(BORRADOR_CANCION, null);
  const como = fila.es_borrador
    ? "Borrador guardado ✓"
    : est.cuando
      ? `Canción programada para ${fechaHora(est.cuando)} ✓`
      : eraNueva
        ? "Canción publicada ✓"
        : "Cambios guardados ✓";
  limpiarCancion();
  mostrarVista("inicio");
  mostrarTab("canciones");
  msgLista(como);
  await refrescarAdmin();
  refrescarPortafolio();
}

/* ---------- panel: prompt para que una IA escriba el significado de la canción ---------- */

const PROMPT_CANCION = `Actúa como redactor de fichas musicales. Escribe el significado de la canción "[NOMBRE DE LA CANCIÓN]" de [ARTISTA / BANDA] en un solo párrafo claro, fluido y natural, en español neutro.

Reglas de estilo (mantén esta base en todos los mensajes siguientes de este chat, salvo que te pida cambiar algo):
- Comienza presentando la canción, el artista, el tono o género y su idea central.
- Haz una lectura interpretativa y ligeramente poética, pero fácil de entender a la primera; evita palabras rebuscadas, difíciles o demasiado académicas (usa términos expresivos puntuales como "desasosiego", "oda", "ancla emocional" o "refugio" solo si ayudan a entender).
- Apóyate en 1 o 2 frases o versos cortos reales de la canción entre comillas para explicar qué simbolizan en la vida real (obstáculos, escape, nostalgia, confianza, familia, etc.).
- Cierra con el mensaje de fondo o la esencia final de la canción, sin cursilería ni tono solemne exagerado.
- Si el enfoque no encaja con lo que busco, espera mis correcciones y reescribe el párrafo conservando estas reglas.
- Máximo 150 palabras`;

// arma el prompt con el nombre y el artista que ya están en el título ("Fix you - Coldplay")
function promptDeCancion() {
  const linea = ($("c-titulo").value.split("\n")[0] || "").trim();
  let nombre = "";
  let artista = "";
  const m = linea.match(/^(.*?)\s+[-–—]\s+(.+)$/);
  if (m) {
    nombre = m[1].trim();
    artista = m[2].trim();
  } else nombre = linea;
  return PROMPT_CANCION.replace("[NOMBRE DE LA CANCIÓN]", nombre || "[NOMBRE DE LA CANCIÓN]").replace(
    "[ARTISTA / BANDA]",
    artista || "[ARTISTA / BANDA]",
  );
}

async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const t = document.createElement("textarea");
    t.value = texto;
    t.setAttribute("readonly", "");
    t.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(t);
    t.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {}
    t.remove();
    return ok;
  }
}

async function copiarPrompt() {
  const btn = $("c-prompt");
  const ok = await copiarTexto(promptDeCancion());
  if (!ok) return msgCancion("No se pudo copiar. Prueba de nuevo.", true);
  const sinTitulo = !$("c-titulo").value.trim();
  msgCancion(
    sinTitulo
      ? "Prompt copiado ✓ Cambia [NOMBRE DE LA CANCIÓN] y [ARTISTA / BANDA] antes de usarlo."
      : "Prompt copiado ✓ Pégalo en tu IA y luego pega aquí la descripción.",
  );
  const txt = btn.querySelector(".t");
  txt.textContent = "¡Copiado!";
  btn.classList.add("copiado");
  setTimeout(() => {
    txt.textContent = "Copiar prompt";
    btn.classList.remove("copiado");
  }, 2500);
}

/* ---------- panel: autocompletar desde el link de Spotify ---------- */

let timerSpotify = null;
let ultimoSpotify = "";
let tituloAuto = ""; // el último título que se puso solo: si lo cambias a mano, ya no se toca

// nombre y artista desde una función de tu Supabase (Spotify no deja leerlos desde el navegador)
async function infoSpotify(id) {
  try {
    const { data, error } = await sb.functions.invoke("spotify-info", { body: { id } });
    if (error || !data || !data.titulo) return null;
    return data;
  } catch {
    return null;
  }
}

function detectarSpotify(sinRellenar = false) {
  clearTimeout(timerSpotify);
  const url = $("c-url").value.trim();
  const caja = $("c-spotify");
  const m = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?track\/([A-Za-z0-9]+)/);
  if (!m) {
    caja.classList.add("hidden");
    ultimoSpotify = "";
    return;
  }
  if (m[1] === ultimoSpotify && !sinRellenar) return;
  timerSpotify = setTimeout(async () => {
    const [oembed, info] = await Promise.all([
      fetch("https://open.spotify.com/oembed?url=" + encodeURIComponent(`https://open.spotify.com/track/${m[1]}`))
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      infoSpotify(m[1]),
    ]);
    if ($("c-url").value.trim() !== url) return; // cambió mientras cargaba
    const nombre = (info && info.titulo) || (oembed && oembed.title) || "";
    if (!nombre) {
      caja.classList.add("hidden");
      return;
    }
    ultimoSpotify = m[1];
    const portada = (oembed && oembed.thumbnail_url) || (info && info.imagen) || "";
    const artista = (info && info.artista) || "";
    $("c-portada").src = portada;
    $("c-portada").classList.toggle("hidden", !portada);
    $("c-spotify-txt").textContent = `Spotify: «${nombre}»${artista ? " · " + artista : ""}`;
    caja.classList.remove("hidden");

    if (sinRellenar) return;
    const t = $("c-titulo");
    // solo se escribe si el título está vacío o es el que se puso solo antes
    if (t.value.trim() && t.value !== tituloAuto) return;
    tituloAuto = artista ? `${nombre} - ${artista}` : `${nombre} - `;
    t.value = tituloAuto;
    t.dispatchEvent(new Event("input", { bubbles: true }));
    msgCancion(
      artista
        ? "Puse el nombre y el artista ✓ Ya puedes copiar el prompt."
        : "Puse el nombre de la canción. Falta escribir el artista después del guion.",
    );
  }, 450);
}

/* ---------- panel: papelera ---------- */

function renderPapelera() {
  const ul = $("papelera-lista");
  const items = [
    ...todasCartas.filter((x) => x.borrada_en).map((x) => ({ ...x, tipo: "carta" })),
    ...todasCanciones.filter((x) => x.borrada_en).map((x) => ({ ...x, tipo: "cancion" })),
  ].sort((a, b) => b.borrada_en.localeCompare(a.borrada_en));
  ul.innerHTML = "";
  if (!items.length) {
    ul.innerHTML = `<li class="vacio">La papelera está vacía.</li>`;
    return;
  }
  items.forEach((x) => {
    const dias = Math.floor((Date.now() - new Date(x.borrada_en)) / 864e5);
    const quedan = Math.max(0, 30 - dias);
    const li = document.createElement("li");
    const txt = document.createElement("span");
    txt.className = "texto";
    const nombre = document.createElement("span");
    nombre.className = "nombre";
    nombre.textContent = (x.tipo === "carta" ? "Carta " + etiquetaDe(x) : tituloEnUnaLinea(x.titulo));
    const chips = document.createElement("span");
    chips.className = "chips";
    chips.innerHTML =
      `<span class="chip est">${x.tipo === "carta" ? "Carta" : "Canción"}</span>` +
      `<span class="chip est">${dias ? `hace ${dias} d` : "hoy"} · se elimina en ${quedan} d</span>`;
    txt.append(nombre, chips);
    const acciones = document.createElement("span");
    acciones.className = "acciones";
    acciones.innerHTML = puedeEditar(x)
      ? btnIco("restaurar", x.id, "restore_from_trash", "Recuperar", x.tipo) +
        btnIco("eliminar", x.id, "delete_forever", "Eliminar para siempre", x.tipo)
      : "";
    li.append(txt, acciones);
    ul.appendChild(li);
  });
}

async function accionPapelera(accion, tipo, id) {
  const tabla = tipo === "carta" ? "cartas" : "canciones";
  if (accion === "eliminar" && !confirm("¿Eliminar para siempre? No se puede deshacer.")) return;
  const q = sb.from(tabla);
  const { data, error } =
    accion === "restaurar"
      ? await q.update({ borrada_en: null }).eq("id", id).select("id")
      : await q.delete().eq("id", id).select("id");
  if (error || !data || !data.length) return msgLista("No se pudo completar (¿tienes permisos?).", true);
  cache.delete(id);
  await refrescarAdmin();
  msgLista(accion === "restaurar" ? "Recuperado ✓" : "Eliminado.");
  if (tipo === "carta") route();
  else refrescarPortafolio();
}

async function vaciarPapelera() {
  const n = $("papelera-lista").querySelectorAll("button[data-accion=eliminar]").length;
  if (!n) return msgLista("La papelera ya está vacía.");
  if (!confirm("¿Eliminar para siempre todo lo que hay en la papelera?")) return;
  const r = await Promise.all([
    sb.from("cartas").delete().not("borrada_en", "is", null),
    sb.from("canciones").delete().not("borrada_en", "is", null),
  ]);
  await refrescarAdmin();
  msgLista(r.some((x) => x.error) ? "No se pudo vaciar todo (¿tienes permisos?)." : "Papelera vaciada.", r.some((x) => x.error));
}

/* ---------- panel: copia de seguridad ---------- */

async function descargarCopia() {
  const m = $("mas-msg");
  m.className = "ok";
  m.textContent = "Preparando la copia…";
  const [c, s] = await Promise.all([
    sb.from("cartas").select("*").order("fecha", { ascending: true }).order("id", { ascending: true }),
    sb.from("canciones").select("*").order("orden", { ascending: true }).order("id", { ascending: true }),
  ]);
  if (c.error || s.error) {
    m.className = "error";
    m.textContent = "No se pudo preparar la copia. Revisa tu conexión.";
    return;
  }
  const copia = { version: 1, generada: new Date().toISOString(), cartas: c.data, canciones: s.data };
  const blob = new Blob([JSON.stringify(copia, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `copia-pagina-${hoyISO()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  m.textContent = `Copia descargada: ${c.data.length} cartas y ${s.data.length} canciones. Guárdala en un lugar privado.`;
}

/* --- historial para el botón "Deshacer" de la descripción --- */
let historial = [""];
let timerHistorial = null;

function reiniciarHistorial() {
  clearTimeout(timerHistorial);
  historial = [$("c-desc").value];
}

// guarda el estado actual del texto (si cambió desde el último guardado)
function guardarEstado() {
  clearTimeout(timerHistorial);
  const v = $("c-desc").value;
  if (historial[historial.length - 1] !== v) historial.push(v);
  if (historial.length > 200) historial.shift();
}

function avisarCambioDescripcion() {
  $("c-desc").dispatchEvent(new Event("input", { bubbles: true }));
}

function deshacerDescripcion() {
  const t = $("c-desc");
  clearTimeout(timerHistorial);
  const actual = t.value;
  if (historial.length && historial[historial.length - 1] === actual)
    historial.pop();
  if (!historial.length) {
    historial = [actual];
    msgCancion("No hay nada que deshacer.", true);
    return;
  }
  t.value = historial[historial.length - 1];
  t.focus();
  avisarCambioDescripcion();
  msgCancion("Deshecho ✓");
}

// Envuelve el texto seleccionado con una marca (** o __)
// reduce la foto (máx. 1600 px, JPG) para ahorrar espacio y que cargue rápido
async function reducirImagen(file, max = 1600) {
  let origen, ancho, alto;
  try {
    origen = await createImageBitmap(file, { imageOrientation: "from-image" });
    ancho = origen.width;
    alto = origen.height;
  } catch {
    origen = await new Promise((ok, no) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = no;
      i.src = URL.createObjectURL(file);
    });
    ancho = origen.naturalWidth;
    alto = origen.naturalHeight;
  }
  const k = Math.min(1, max / Math.max(ancho, alto));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(ancho * k));
  c.height = Math.max(1, Math.round(alto * k));
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(origen, 0, 0, c.width, c.height);
  return new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.85));
}

async function subirFoto(file) {
  if (!file) return;
  const btn = $("a-foto");
  btn.disabled = true;
  msgAdmin("Subiendo foto…");
  try {
    const blob = await reducirImagen(file);
    if (!blob) throw new Error("imagen");
    const ruta = `${miId}/${crypto.randomUUID()}.jpg`;
    const { error } = await sb.storage.from("fotos").upload(ruta, blob, { contentType: "image/jpeg" });
    if (error) throw error;
    const { data } = sb.storage.from("fotos").getPublicUrl(ruta);
    const t = $("a-texto");
    const pos = t.selectionStart ?? t.value.length;
    const antes = t.value.slice(0, pos);
    const despues = t.value.slice(pos);
    const ins = `${antes && !antes.endsWith("\n") ? "\n" : ""}![](${data.publicUrl})\n`;
    t.value = antes + ins + despues;
    t.setSelectionRange(antes.length + ins.length, antes.length + ins.length);
    t.dispatchEvent(new Event("input", { bubbles: true }));
    msgAdmin("Foto agregada ✓ Mírala en la vista previa.");
  } catch (e) {
    console.error(e);
    msgAdmin("No se pudo subir la foto. ¿Ya ejecutaste fotos.sql? (máx. 5 MB, JPG/PNG/WebP)", true);
  } finally {
    btn.disabled = false;
    $("a-foto-archivo").value = "";
  }
}

function envolverEnCarta(marca) {
  const t = $("a-texto");
  const { selectionStart: s, selectionEnd: e, value: v } = t;
  if (s === e) {
    msgAdmin("Selecciona primero la frase que quieres resaltar.", true);
    return;
  }
  t.value = v.slice(0, s) + marca + v.slice(s, e) + marca + v.slice(e);
  t.focus();
  t.setSelectionRange(s + marca.length, e + marca.length);
  t.dispatchEvent(new Event("input", { bubbles: true }));
  msgAdmin("");
}

function envolverSeleccion(marca) {
  const t = $("c-desc");
  const { selectionStart: s, selectionEnd: e, value: v } = t;
  if (s === e) {
    msgCancion("Selecciona primero la frase que quieres resaltar.", true);
    return;
  }
  guardarEstado(); // para poder volver a como estaba antes
  t.value = v.slice(0, s) + marca + v.slice(s, e) + marca + v.slice(e);
  guardarEstado();
  t.focus();
  t.setSelectionRange(s + marca.length, e + marca.length);
  avisarCambioDescripcion();
  msgCancion("");
}

/* --- arrastrar canciones para cambiar el orden (mouse y dedo) --- */
let arrastre = null;
let rafArrastre = null;

function reubicarArrastre() {
  if (!arrastre) return;
  const { li, ul, y } = arrastre;
  const hermanos = [...ul.children].filter((x) => x !== li);
  let destino = null;
  for (const h of hermanos) {
    const r = h.getBoundingClientRect();
    if (y < r.top + r.height / 2) {
      destino = h;
      break;
    }
  }
  if (destino) {
    if (li.nextElementSibling !== destino) ul.insertBefore(li, destino);
  } else if (ul.lastElementChild !== li) {
    ul.appendChild(li);
  }
}

function bucleArrastre() {
  if (!arrastre) return;
  const margen = 70;
  let v = 0;
  if (arrastre.y < margen) v = -10;
  else if (arrastre.y > window.innerHeight - margen) v = 10;
  if (v) {
    $("admin").scrollTop += v;
    reubicarArrastre();
  }
  rafArrastre = requestAnimationFrame(bucleArrastre);
}

function iniciarArrastre(e) {
  const asa = e.target.closest(".asa");
  if (!asa) return;
  e.preventDefault();
  const li = asa.closest("li");
  try {
    asa.setPointerCapture(e.pointerId);
  } catch {}
  li.classList.add("arrastrando");
  arrastre = { li, ul: $("canciones-lista"), pointerId: e.pointerId, y: e.clientY };
  rafArrastre = requestAnimationFrame(bucleArrastre);
}

function moverArrastre(e) {
  if (!arrastre || e.pointerId !== arrastre.pointerId) return;
  arrastre.y = e.clientY;
  reubicarArrastre();
}

async function terminarArrastre(e) {
  if (!arrastre || e.pointerId !== arrastre.pointerId) return;
  const { li, ul } = arrastre;
  arrastre = null;
  cancelAnimationFrame(rafArrastre);
  li.classList.remove("arrastrando");
  const ids = [...ul.children].map((x) => Number(x.dataset.id));
  await guardarOrden(ids);
}

/* ---------- eventos ---------- */

function conectarEventos() {
  $("menu-toggle").addEventListener("click", () => alternarMenu());
  $("backdrop").addEventListener("click", () => alternarMenu(false));

  sidebar.addEventListener("click", (e) => {
    const item = e.target.closest(".menu-item");
    if (!item) return;
    alternarMenu(false);
    if (item.dataset.accion === "admin") abrirAdmin();
    if (item.dataset.accion === "salir") cerrarSesion();
  });

  window.addEventListener("hashchange", route);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") guardarYa();
    else if (est.ok) hayEstado();
  });
  window.addEventListener("pagehide", guardarYa);

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    alternarMenu(false);
    // dentro de un editor, Escape vuelve a la lista; en la lista, cierra el panel
    if (!$("admin").classList.contains("hidden") && vistaActual() !== "inicio") volverAlInicio();
    else cerrarPanel();
  });

  $("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    $("login-error").textContent = "";
    const boton = $("login-form").querySelector("button[type=submit]");
    boton.disabled = true;
    const { data, error } = await sb.auth.signInWithPassword({
      email: $("email").value.trim(),
      password: $("password").value,
    });
    boton.disabled = false;
    if (error) {
      $("login-error").textContent = "Correo o contraseña incorrectos.";
      const f = $("login-form");
      f.classList.remove("sacudir");
      void f.offsetWidth;
      f.classList.add("sacudir");
      return;
    }
    $("password").value = "";
    await entrar(data.session);
  });

  // pestañas y cierre del panel
  ["cartas", "canciones", "papelera", "mas"].forEach((t) =>
    $("tab-" + t).addEventListener("click", () => mostrarTab(t)),
  );
  $("a-cerrar").addEventListener("click", cerrarPanel);
  document.querySelectorAll("[data-volver]").forEach((b) =>
    b.addEventListener("click", volverAlInicio),
  );
  $("nueva-carta").addEventListener("click", nuevaCarta);
  $("nueva-cancion").addEventListener("click", nuevaCancion);
  $("buscar-cartas").addEventListener("input", renderListaAdmin);
  $("filtros-cartas").addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    filtroCartas = b.dataset.f;
    renderFiltros();
    renderListaAdmin();
  });
  $("resumen").addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    filtroCartas = b.dataset.f;
    mostrarTab("cartas");
    renderFiltros();
    renderListaAdmin();
  });
  $("papelera-lista").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-accion]");
    if (b) accionPapelera(b.dataset.accion, b.dataset.tipo, Number(b.dataset.id));
  });
  $("vaciar-papelera").addEventListener("click", vaciarPapelera);
  $("descargar-copia").addEventListener("click", descargarCopia);
  ["a", "c"].forEach((p) => {
    $(`${p}-programar`).addEventListener("click", () => {
      $(`${p}-estado`).value = $(`${p}-estado`).value === "programada" ? "ahora" : "programada";
      alCambiarEstado(p);
    });
    $(`${p}-borrador`).addEventListener("click", () => {
      forzarBorrador[p] = true;
      $(p === "a" ? "admin-form" : "cancion-form").requestSubmit();
    });
  });
  document.querySelectorAll("[data-seg] button").forEach((b) =>
    b.addEventListener("click", () => {
      const sel = $(b.parentElement.dataset.seg);
      sel.value = b.dataset.v;
      pintarSeg(sel.id);
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    }),
  );
  $("a-negrilla").addEventListener("click", () => envolverEnCarta("**"));
  $("a-foto").addEventListener("click", () => $("a-foto-archivo").click());
  $("a-foto-archivo").addEventListener("change", (e) => subirFoto(e.target.files[0]));
  $("a-texto").addEventListener("input", contarPalabras);
  $("c-prompt").addEventListener("click", copiarPrompt);
  $("c-url").addEventListener("input", () => detectarSpotify());
  $("c-url").addEventListener("change", () => detectarSpotify());
  iframe.addEventListener("load", visorListo);
  
  $("aviso-vivo").addEventListener("click", () => {
    $("aviso-vivo").classList.remove("visible");
    if (accionVivo) accionVivo();
  });

  // vista previa y borrador: se actualizan al escribir en cualquiera de los dos formularios
  ["admin-form", "cancion-form"].forEach((id) => {
    const alCambiar = () => {
      programarPreview();
      guardarBorrador();
    };
    $(id).addEventListener("input", alCambiar);
    $(id).addEventListener("change", alCambiar);
  });
  $("prev-carta-det").addEventListener("toggle", actualizarPreview);
  $("prev-cancion-det").addEventListener("toggle", actualizarPreview);

  // cartas
  $("a-modo").addEventListener("change", aplicarModo);
  $("admin-form").addEventListener("submit", guardar);
  $("a-limpiar").addEventListener("click", () => {
    clearTimeout(timerAuto);
    descartarAuto("a", editId);
    limpiarFormulario();
    $("a-fecha").value = hoyISO();
    pintarSeg("a-categoria");
    escribirLS(BORRADOR_CARTA, null);
    msgAdmin("");
    actualizarPreview();
  });
  $("a-archivo").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    $("a-html").value = await f.text();
    $("a-html").dispatchEvent(new Event("input", { bubbles: true }));
  });
  $("admin-lista").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-accion]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (btn.dataset.accion === "editar") editar(id);
    if (btn.dataset.accion === "duplicar") duplicarCarta(id);
    if (btn.dataset.accion === "borrar") borrar(id);
  });

  // canciones
  $("cancion-form").addEventListener("submit", guardarCancion);
  $("c-limpiar").addEventListener("click", () => {
    clearTimeout(timerAuto);
    descartarAuto("c", editCancionId);
    limpiarCancion();
    pintarSeg("c-categoria");
    escribirLS(BORRADOR_CANCION, null);
    msgCancion("");
    actualizarPreview();
  });
  $("c-negrilla").addEventListener("click", () => envolverSeleccion("**"));
  $("c-subrayado").addEventListener("click", () => envolverSeleccion("__"));
  $("c-deshacer").addEventListener("click", deshacerDescripcion);
  // mientras escribes, se guarda un estado cuando haces una pausa
  $("c-desc").addEventListener("input", () => {
    clearTimeout(timerHistorial);
    timerHistorial = setTimeout(guardarEstado, 600);
  });
  $("canciones-lista").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-accion]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (btn.dataset.accion === "editar") editarCancion(id);
    if (btn.dataset.accion === "duplicar") duplicarCancion(id);
    if (btn.dataset.accion === "borrar") borrarCancion(id);
  });
  $("canciones-lista").addEventListener("pointerdown", iniciarArrastre);
  document.addEventListener("pointermove", moverArrastre);
  document.addEventListener("pointerup", terminarArrastre);
  document.addEventListener("pointercancel", terminarArrastre);
}

/* ---------- arranque ---------- */

async function iniciar() {
  $("frase-login").textContent = FRASE_LOGIN;
  conectarEventos();

  if (!window.supabase) {
    mostrarLogin("No se pudo cargar el sistema de sesión. Recarga la página.");
    return;
  }
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const {
    data: { session },
  } = await sb.auth.getSession();
  if (session) await entrar(session);
  else mostrarLogin();

  sb.auth.onAuthStateChange((evento) => {
    if (evento === "SIGNED_OUT") mostrarLogin();
  });
  try {
    if ("serviceWorker" in navigator)
      navigator.serviceWorker.register("sw.js").catch(() => {});
  } catch {}
  if (!navigator.onLine) avisarSinConexion(true);
}

iniciar();
