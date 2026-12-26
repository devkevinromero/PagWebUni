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
.desde { color: #8a7f70; font-size: 13px; margin: 0 0 26px; }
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
// true = solo la primera vez que se abre cada carta en este dispositivo; false = siempre (para probar)
const ANIMAR_SOLO_LA_PRIMERA_VEZ = false;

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
 try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}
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
    `<style>${CSS_CARTA}${animar ? CSS_ENTRADA : ""}</style></head><body>` +
    (animar
      ? `<div class="sobre-previa" id="sobre-previa"><div class="sobre"><div class="papel"></div><div class="frente"></div>` +
        `<div class="solapa"></div><div class="sello">♥</div></div><p>toca para abrir</p></div>`
      : "") +
    `<div class="hoja">` +
    `<h1>${esc(cat.titulo)}</h1>` +
    `<h6>${esc(fecha)}</h6>` +
    `<p class="Text">${formatear(c.texto)}${despedida}</p>` +
    `<p class="watari">${esc(cat.firma)}</p>` +
    `</div>${animar ? `<script>${JS_ENTRADA}<\/script>` : ""}</body></html>`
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

function htmlDeCarta(c, animar = false) {
  return c.modo === "texto" ? plantillaCarta(c, animar) : prepararHtml(c);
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
    `<p class="desde">Desde el 14 de febrero de 2024 · 10:24 p. m.</p>` +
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
        `<article class="tarjeta cat-${k}" data-cat="${k}"${pista ? ` data-track="${pista}"` : ""} style="--i:${Math.min(i, 8)}">` +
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
  return (
    `<!doctype html><html lang="es"><head><meta charset="UTF-8"><title>Spotify</title>` +
    `<style>${CSS_PORTAFOLIO}</style></head><body>` +
    `<header class="encabezado"><img src="${LOGO_SPOTIFY}" alt="Logo de Spotify" class="banner-spotify"></header>` +
    filtros +
    `<div class="lista">${tarjetas}</div>${script}</body></html>`
  );
}

/* ---------- menú ---------- */

function renderMenu() {
  const cont = $("lista-cartas");
  cont.innerHTML = "";
  const vistas = leidas();

  Object.keys(CATEGORIAS).forEach((clave) => {
    const grupo = cartas.filter((c) => claveCategoria(c) === clave);
    if (!grupo.length) return; // no se muestra una categoría vacía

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
  });
  marcarActivo();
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
    let { data, error } = await pedir("titulo, url, descripcion, categoria");
    // si todavía no se ejecutó canciones_categoria.sql, se carga sin la columna
    if (error) ({ data, error } = await pedir("titulo, url, descripcion"));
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
    portafolioHtml = htmlPortafolio(data);
  }
  if (token !== peticion) return;
  mostrarEnVisor(portafolioHtml);
}

async function abrirCarta(id) {
  const token = ++peticion;
  let carta = cache.get(id);

  if (!carta) {
    const cols = "modo, fecha, html, base_url, texto, despedida, fecha_mostrar";
    const pedir = (c) => sb.from("cartas").select(c).eq("id", id).single();
    let { data, error } = await pedir(cols + ", categoria");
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
    } else guardarOff("carta_" + id, data);
    carta = data;
    cache.set(id, carta);
  }
  if (token !== peticion) return;

  const animar = !ANIMAR_SOLO_LA_PRIMERA_VEZ || !leidas().has(id);
  mostrarEnVisor(htmlDeCarta(carta, animar));
  prepararReaccion(id);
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
  if (key.startsWith("carta-")) {
    const id = Number(key.slice(6));
    if (cartas.some((c) => c.id === id)) return abrirCarta(id);
  }
  abrirPortafolio();
}

/* ---------- reacción con corazón en las cartas ---------- */

let reaccion = { id: null, filas: [], ok: false };
const nombreDe = (email) =>
  (email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase() ? "Watari" : "Zoe";

function pintarReaccion() {
  const caja = $("reaccion");
  const mia = reaccion.filas.some((f) => f.user_id === miId);
  const otras = reaccion.filas.filter((f) => f.user_id !== miId);
  $("reaccion-corazon").textContent = mia ? "♥" : "♡";
  $("reaccion-txt").textContent = mia ? "Te encantó" : "Me encantó";
  $("reaccion-btn").classList.toggle("activa", mia);
  $("reaccion-btn").setAttribute("aria-pressed", String(mia));
  const otro = $("reaccion-otro");
  otro.textContent = otras.length
    ? `A ${nombreDe(otras[0].email)} le encantó ♥`
    : "";
  otro.classList.toggle("hay", otras.length > 0);
  caja.classList.toggle("visible", reaccion.ok);
}

function ocultarReaccion() {
  reaccion = { id: null, filas: [], ok: false };
  const caja = $("reaccion");
  if (caja) caja.classList.remove("visible");
}

async function prepararReaccion(id) {
  reaccion = { id, filas: [], ok: false };
  const { data, error } = await sb
    .from("reacciones")
    .select("user_id, email")
    .eq("carta_id", id);
  if (reaccion.id !== id) return; // ya se cambió de carta
  if (error) {
    console.warn("Reacciones no disponibles:", error.message); // falta reacciones.sql
    return;
  }
  reaccion.filas = data || [];
  reaccion.ok = true;
  pintarReaccion();
}

async function alternarReaccion() {
  const id = reaccion.id;
  if (!id || !reaccion.ok) return;
  const antes = reaccion.filas;
  const mia = antes.some((f) => f.user_id === miId);
  const btn = $("reaccion-btn");
  btn.classList.remove("pop");
  if (mia) {
    reaccion.filas = antes.filter((f) => f.user_id !== miId);
  } else {
    reaccion.filas = [...antes, { user_id: miId, email: miEmail }];
    void btn.offsetWidth;
    btn.classList.add("pop");
    if (navigator.vibrate) navigator.vibrate(15);
  }
  pintarReaccion();
  const { error } = mia
    ? await sb.from("reacciones").delete().eq("carta_id", id).eq("user_id", miId)
    : await sb.from("reacciones").insert({ carta_id: id });
  if (error && reaccion.id === id) {
    console.error(error);
    reaccion.filas = antes; // no se pudo guardar: vuelve a como estaba
    pintarReaccion();
  }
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
function hayCambio(p) {
  cache.clear();
  const tabla = p.table;
  const propio = p.new && p.new.creado_por && p.new.creado_por === miId;
  if (tabla === "canciones") {
    portafolioHtml = null; // se vuelve a armar la próxima vez que se abra
    if (p.eventType === "INSERT" && !propio)
      mostrarAvisoVivo("Hay una canción nueva ♡", () => (location.hash = "#portafolio") && route());
  }
  clearTimeout(timerVivo);
  timerVivo = setTimeout(async () => {
    if (tabla === "cartas") {
      await cargarCartas();
      if (p.eventType === "INSERT" && !propio) mostrarAvisoVivo("Llegó una carta nueva ♡");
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
  await cargarCartas();
  escucharCambios();
  document.body.classList.remove("bloqueado"); // el sitio aparece detrás...
  ocultarOverlay($("login")); // ...mientras la pantalla de inicio se desvanece
  // siempre se empieza en el portafolio (sin añadir un paso extra al historial)
  history.replaceState(null, "", location.pathname + location.search + "#portafolio");
  route();
}

async function cerrarSesion() {
  await sb.auth.signOut();
  mostrarLogin();
}

async function cargarCartas() {
  const pedir = (cols) =>
    sb
      .from("cartas")
      .select(cols)
      .order("fecha", { ascending: true })
      .order("id", { ascending: true });
  let { data, error } = await pedir("id, fecha, etiqueta, categoria, creado_por");
  if (error) ({ data, error } = await pedir("id, fecha, etiqueta, categoria"));
  // si todavía no se ejecutó categorias.sql, la columna no existe: se carga sin ella
  if (error) ({ data, error } = await pedir("id, fecha, etiqueta"));
  if (error) {
    console.error(error);
    const guardadas = leerOff("cartas");
    if (guardadas) {
      data = guardadas;
      error = null;
      avisarSinConexion(true);
    }
  } else guardarOff("cartas", data);
  cartas = error ? [] : data;
  renderMenu();
  if (isAdmin) renderListaAdmin();
}

/* ---------- panel de administración: general ---------- */

function mostrarTab(nombre) {
  const cartasTab = nombre === "cartas";
  $("sec-cartas").classList.toggle("hidden", !cartasTab);
  $("sec-canciones").classList.toggle("hidden", cartasTab);
  $("tab-cartas").classList.toggle("activa", cartasTab);
  $("tab-canciones").classList.toggle("activa", !cartasTab);
  if (!cartasTab) cargarCancionesAdmin();
  actualizarPreview();
}

function abrirAdmin() {
  limpiarFormulario();
  limpiarCancion();
  msgAdmin("");
  msgCancion("");
  renderListaAdmin();
  mostrarTab("cartas");
  restaurarBorradores();
  $("admin").scrollTop = 0;
  mostrarOverlay($("admin"));
  actualizarPreview();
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
  if ($("prev-carta-det").open && !$("sec-cartas").classList.contains("hidden"))
    $("prev-carta").srcdoc = htmlPreviewCarta();
  if ($("prev-cancion-det").open && !$("sec-canciones").classList.contains("hidden"))
    $("prev-cancion").srcdoc = htmlPreviewCancion();
}

/* ---------- panel: borrador automático ---------- */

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
}

let timerBorrador = null;
function guardarBorrador() {
  clearTimeout(timerBorrador);
  timerBorrador = setTimeout(() => {
    if (!editId) {
      const d = camposCarta();
      const hay = d.texto.trim() || d.despedida.trim() || d.html.trim() ||
        d.etiqueta.trim() || d.fecha_mostrar.trim();
      escribirLS(BORRADOR_CARTA, hay ? d : null);
    }
    if (!editCancionId) {
      const d = camposCancion();
      const hay = d.titulo.trim() || d.url.trim() || d.descripcion.trim();
      escribirLS(BORRADOR_CANCION, hay ? d : null);
    }
  }, 500);
}

function restaurarBorradores() {
  const bc = leerLS(BORRADOR_CARTA);
  if (bc) {
    aplicarCamposCarta(bc);
    msgAdmin("Recuperé tu borrador. Pulsa Limpiar si no lo quieres.");
  }
  const bs = leerLS(BORRADOR_CANCION);
  if (bs) {
    aplicarCamposCancion(bs);
    msgCancion("Recuperé tu borrador. Pulsa Limpiar si no lo quieres.");
  }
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
}

function limpiarFormulario() {
  editId = null;
  $("admin-form").reset();
  $("a-guardar").textContent = "Guardar carta";
  aplicarModo();
}

function renderListaAdmin() {
  const ul = $("admin-lista");
  ul.innerHTML = "";
  [...cartas].reverse().forEach((c) => {
    const li = document.createElement("li");
    li.style.setProperty("--i", Math.min(ul.children.length, 10));
    const txt = document.createElement("span");
    txt.className = "texto";
    txt.textContent = etiquetaDe(c) + " ";
    const clave = claveCategoria(c);
    const chip = document.createElement("span");
    chip.className = `chip cat-${clave}`;
    chip.textContent = CATEGORIAS[clave].nombre;
    txt.appendChild(chip);
    const acciones = document.createElement("span");
    acciones.className = "acciones";
    acciones.innerHTML = puedeEditar(c)
      ? `<button type="button" class="btn mini secundario" data-accion="editar" data-id="${c.id}">Editar</button>` +
        `<button type="button" class="btn mini secundario" data-accion="borrar" data-id="${c.id}">Borrar</button>`
      : "";
    li.append(txt, acciones);
    ul.appendChild(li);
  });
}

async function editar(id) {
  const c0 = cartas.find((x) => x.id === id);
  if (c0 && !puedeEditar(c0))
    return msgAdmin("Solo puedes editar las cartas que tú creaste.", true);
  msgAdmin("Cargando…");
  const { data, error } = await sb
    .from("cartas")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return msgAdmin("No se pudo cargar la carta.", true);

  editId = id;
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
  $("a-guardar").textContent = "Guardar cambios";
  msgAdmin("Editando carta. Cambia lo que necesites y guarda.");
  actualizarPreview();
  $("admin").scrollTo({ top: 0, behavior: "smooth" });
}

async function borrar(id) {
  const c = cartas.find((x) => x.id === id);
  if (c && !puedeEditar(c))
    return msgAdmin("Solo puedes borrar las cartas que tú creaste.", true);
  if (!confirm(`¿Borrar la carta ${c ? etiquetaDe(c) : ""}? No se puede deshacer.`))
    return;
  const { data, error } = await sb
    .from("cartas")
    .delete()
    .eq("id", id)
    .select("id");
  if (error || !data || !data.length)
    return msgAdmin("No se pudo borrar (¿tienes permisos de admin?).", true);
  cache.delete(id);
  if (editId === id) limpiarFormulario();
  await cargarCartas();
  msgAdmin("Carta borrada.");
  route();
}

async function guardar(e) {
  e.preventDefault();
  const modo = $("a-modo").value;
  const esTexto = modo === "texto";
  const eraNueva = !editId;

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
    return msgAdmin("No se pudo guardar (¿ya ejecutaste categorias.sql y cuenta_secundaria.sql?).", true);

  if (eraNueva) escribirLS(BORRADOR_CARTA, null);
  const categoriaUsada = fila.categoria;
  limpiarFormulario();
  $("a-categoria").value = categoriaUsada; // para subir varias seguidas de la misma categoría
  await cargarCartas();
  msgAdmin("Carta guardada ✓");
  actualizarPreview();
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
  $("cancion-form").reset();
  $("c-guardar").textContent = "Guardar canción";
  reiniciarHistorial();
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
  let { data, error } = await pedir("id, orden, titulo, categoria, creado_por");
  if (error) ({ data, error } = await pedir("id, orden, titulo, categoria"));
  if (error) ({ data, error } = await pedir("id, orden, titulo"));
  if (error) {
    console.error(error);
    msgCancion("No se pudieron cargar las canciones.", true);
  }
  canciones = error ? [] : data;
  renderListaCanciones();
}

function renderListaCanciones() {
  const ul = $("canciones-lista");
  ul.innerHTML = "";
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
    txt.textContent = tituloEnUnaLinea(c.titulo) + " ";
    const k = claveCategoria(c);
    const chip = document.createElement("span");
    chip.className = `chip cat-${k}`;
    chip.textContent = CATEGORIAS[k].nombre;
    txt.appendChild(chip);
    const acciones = document.createElement("span");
    acciones.className = "acciones";
    acciones.innerHTML = puedeEditar(c)
      ? `<button type="button" class="btn mini secundario" data-accion="editar" data-id="${c.id}">Editar</button>` +
        `<button type="button" class="btn mini secundario" data-accion="borrar" data-id="${c.id}">Borrar</button>`
      : "";
    // solo el admin reordena el portafolio (cambia el orden de todas)
    if (isAdmin) li.append(asa, txt, acciones);
    else li.append(txt, acciones);
    ul.appendChild(li);
  });
}

async function editarCancion(id) {
  const c0 = canciones.find((x) => x.id === id);
  if (c0 && !puedeEditar(c0))
    return msgCancion("Solo puedes editar las canciones que tú creaste.", true);
  msgCancion("Cargando…");
  const { data, error } = await sb
    .from("canciones")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return msgCancion("No se pudo cargar la canción.", true);

  editCancionId = id;
  $("c-categoria").value = claveCategoria(data);
  $("c-titulo").value = data.titulo || "";
  $("c-url").value = data.url || "";
  $("c-desc").value = data.descripcion || "";
  reiniciarHistorial();
  $("c-guardar").textContent = "Guardar cambios";
  msgCancion("Editando canción. Cambia lo que necesites y guarda.");
  actualizarPreview();
  $("admin").scrollTo({ top: 0, behavior: "smooth" });
}

async function borrarCancion(id) {
  const c = canciones.find((x) => x.id === id);
  if (c && !puedeEditar(c))
    return msgCancion("Solo puedes borrar las canciones que tú creaste.", true);
  const nombre = c ? tituloEnUnaLinea(c.titulo) : "";
  if (!confirm(`¿Borrar la canción "${nombre}"? No se puede deshacer.`)) return;
  const { data, error } = await sb
    .from("canciones")
    .delete()
    .eq("id", id)
    .select("id");
  if (error || !data || !data.length)
    return msgCancion("No se pudo borrar (¿tienes permisos de admin?).", true);
  if (editCancionId === id) limpiarCancion();
  await cargarCancionesAdmin();
  msgCancion("Canción borrada.");
  refrescarPortafolio();
}

// guarda el orden que quedó en pantalla (arriba = más reciente = número más alto)
async function guardarOrden(ids) {
  const actuales = new Map(canciones.map((c) => [c.id, c.orden]));
  const cambios = ids
    .map((id, k) => ({ id, orden: ids.length - k }))
    .filter((x) => actuales.get(x.id) !== x.orden);
  if (!cambios.length) return;

  msgCancion("Guardando el orden…");
  const resultados = await Promise.all(
    cambios.map((x) =>
      sb.from("canciones").update({ orden: x.orden }).eq("id", x.id).select("id"),
    ),
  );
  const fallo = resultados.some((r) => r.error || !r.data || !r.data.length);
  await cargarCancionesAdmin();
  if (fallo) return msgCancion("No se pudo guardar el orden (¿eres el admin?).", true);
  msgCancion("Orden guardado ✓");
  refrescarPortafolio();
}

async function guardarCancion(e) {
  e.preventDefault();
  const eraNueva = !editCancionId;
  const fila = {
    categoria: $("c-categoria").value,
    titulo: $("c-titulo").value.trim(),
    url: $("c-url").value.trim(),
    descripcion: $("c-desc").value.trim() || null,
  };
  if (!fila.titulo) return msgCancion("Falta el título.", true);
  if (!/^https?:\/\//i.test(fila.url))
    return msgCancion("El link debe empezar por https://", true);

  $("c-guardar").disabled = true;
  let fallo = false;

  if (editCancionId) {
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
    return msgCancion("No se pudo guardar (¿eres el admin? ¿ya ejecutaste canciones_categoria.sql?).", true);

  if (eraNueva) escribirLS(BORRADOR_CANCION, null);
  const categoriaUsada = fila.categoria;
  limpiarCancion();
  $("c-categoria").value = categoriaUsada;
  await cargarCancionesAdmin();
  msgCancion("Canción guardada ✓");
  actualizarPreview();
  refrescarPortafolio();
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

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    alternarMenu(false);
    ocultarOverlay($("admin"));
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
  $("tab-cartas").addEventListener("click", () => mostrarTab("cartas"));
  $("tab-canciones").addEventListener("click", () => mostrarTab("canciones"));
  $("a-cerrar").addEventListener("click", () => ocultarOverlay($("admin")));
  iframe.addEventListener("load", visorListo);
  $("reaccion-btn").addEventListener("click", alternarReaccion);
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
    limpiarFormulario();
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
    if (btn.dataset.accion === "borrar") borrar(id);
  });

  // canciones
  $("cancion-form").addEventListener("submit", guardarCancion);
  $("c-limpiar").addEventListener("click", () => {
    limpiarCancion();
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
