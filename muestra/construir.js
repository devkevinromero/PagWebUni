// Genera muestra/index.html a partir del index.html de la página real.
// Lo ejecuta GitHub Actions en cada cambio (ver .github/workflows/muestra.yml):
//   node muestra/construir.js
// app.js y style.css NO se copian: la muestra usa los mismos de la página real, por eso siempre está al día.
const fs = require("fs");
const path = require("path");

const raiz = path.join(__dirname, "..");
let html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");

const antes = html;
// archivos de la raíz: se leen desde ../
html = html.replace(/(href|src)="(style\.css|favicon-32\.png|icon-192\.png|apple-touch-icon\.png)((?:\?[^"]*)?)"/g, '$1="../$2$3"');
// la muestra no es instalable ni usa el sistema de sesión real
html = html.replace(/\s*<link rel="manifest"[^>]*>/g, "");
html = html.replace(/\s*<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2"><\/script>/, "");
html = html.replace(/<script src="app\.js((?:\?[^"]*)?)"><\/script>/, '<script src="muestra.js"></script>\n    <script src="../app.js$1"></script>');
// no aparecer en buscadores, y título distinto
html = html.replace("<head>", '<head>\n    <meta name="robots" content="noindex, nofollow" />');
html = html.replace(/<title>([^<]*)<\/title>/, (_, t) => `<title>${t} · muestra</title>`);

if (!html.includes("../app.js") || !html.includes("muestra.js") || !html.includes("../style.css")) {
  console.error("No se pudo transformar index.html: revisa construir.js");
  process.exit(1);
}
if (/supabase-js/.test(html)) {
  console.error("La muestra no debe cargar el cliente real de Supabase");
  process.exit(1);
}
fs.writeFileSync(path.join(__dirname, "index.html"), html);
console.log("muestra/index.html generado", antes === html ? "(sin cambios)" : "");
