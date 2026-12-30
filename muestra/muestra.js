/* Modo "muestra": la página de siempre, sin inicio de sesión y SIN contenido privado.
 *
 * - Se carga ANTES de ../app.js y reemplaza al cliente de Supabase por uno falso.
 * - Solo habla con dos funciones públicas (muestra_cartas / muestra_canciones, ver muestra.sql)
 *   que devuelven fechas, etiquetas y títulos, nunca el texto de las cartas ni las descripciones.
 * - El texto que se ve difuminado es relleno inventado aquí mismo, del mismo largo que el real.
 * - Nada se guarda: cualquier intento de escribir devuelve error.
 */
(function () {
  "use strict";

  // Los ids de la muestra se desplazan para no mezclarse con "cartas leídas" de la página real
  // (comparten localStorage porque están en el mismo dominio).
  var DESFASE_ID = 1000000;
  var EJEMPLO = {
    cartas: [
      { id: 1, fecha: "2024-02-14", etiqueta: null, categoria: "ella", largo: 900 },
      { id: 2, fecha: "2024-08-16", etiqueta: null, categoria: "el", largo: 1400 },
      { id: 3, fecha: "2025-02-14", etiqueta: null, categoria: "ella", largo: 1100 },
    ],
    canciones: [
      { titulo: "Canción de ejemplo", url: "#", categoria: "ella", largo: 120 },
      { titulo: "Otra canción de ejemplo", url: "#", categoria: "el", largo: 0 },
    ],
  };

  var usaEjemplo = false;
  var datos = null; // promesa con {cartas, canciones}

  function rpc(url, key, nombre) {
    return fetch(url + "/rest/v1/rpc/" + nombre, {
      method: "POST",
      headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: "{}",
    }).then(function (r) {
      if (!r.ok) throw new Error(nombre + " " + r.status);
      return r.json();
    });
  }

  function cargarDatos(url, key) {
    if (!datos)
      datos = Promise.all([rpc(url, key, "muestra_cartas"), rpc(url, key, "muestra_canciones")])
        .then(function (r) {
          return { cartas: r[0], canciones: r[1] };
        })
        .catch(function (e) {
          console.warn("Muestra: se usan datos de ejemplo.", e);
          usaEjemplo = true;
          ponerAviso();
          return EJEMPLO;
        });
    return datos;
  }

  // relleno del mismo tamaño aproximado que el texto real (sin ninguna palabra real)
  var PALABRAS = (
    "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut " +
    "labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris " +
    "nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse"
  ).split(" ");
  function relleno(largo) {
    var n = Math.max(150, Math.min(Number(largo) || 0, 2500));
    var s = "", i = 0, p = 0;
    while (s.length < n) {
      s += PALABRAS[(i * 7 + 3) % PALABRAS.length] + " ";
      i++;
      if (++p >= 28) {
        s = s.trim() + "\n\n";
        p = 0;
      }
    }
    return s.trim();
  }

  function filaCarta(c) {
    return { id: c.id + (usaEjemplo ? 0 : DESFASE_ID), fecha: c.fecha, etiqueta: c.etiqueta || null,
             categoria: c.categoria, creado_por: null };
  }

  function resolver(q) {
    if (q.escritura) return Promise.resolve({ data: null, error: { message: "Modo muestra: solo lectura." } });
    return cargarDatos(q.url, q.key).then(function (d) {
      if (q.tabla === "cartas") {
        if (q.single) {
          var c = d.cartas.filter(function (x) {
            return filaCarta(x).id === Number(q.filtros.id);
          })[0];
          if (!c) return { data: null, error: { message: "No existe" } };
          return {
            data: { modo: "texto", fecha: c.fecha, html: null, base_url: null, texto: relleno(c.largo),
                    despedida: null, fecha_mostrar: null, categoria: c.categoria },
            error: null,
          };
        }
        return { data: d.cartas.map(filaCarta), error: null };
      }
      if (q.tabla === "canciones") {
        return {
          data: d.canciones.map(function (s) {
            return { titulo: s.titulo, url: s.url, categoria: s.categoria,
                     descripcion: s.largo > 0 ? relleno(s.largo) : "" };
          }),
          error: null,
        };
      }
      return { data: null, error: { message: "Modo muestra" } };
    });
  }

  function consulta(tabla, url, key) {
    var q = { tabla: tabla, url: url, key: key, filtros: {}, single: false, escritura: false };
    var api = {
      select: function () { return api; },
      order: function () { return api; },
      eq: function (c, v) { q.filtros[c] = v; return api; },
      single: function () { q.single = true; return api; },
      insert: function () { q.escritura = true; return api; },
      update: function () { q.escritura = true; return api; },
      upsert: function () { q.escritura = true; return api; },
      delete: function () { q.escritura = true; return api; },
      then: function (ok, no) { return resolver(q).then(ok, no); },
    };
    return api;
  }

  window.supabase = {
    createClient: function (url, key) {
      var sesion = { user: { id: "muestra", email: "muestra@invitado.local" } };
      return {
        from: function (t) { return consulta(t, url, key); },
        rpc: function () { return Promise.resolve({ data: [], error: { message: "Modo muestra" } }); },
        auth: {
          getSession: function () { return Promise.resolve({ data: { session: sesion } }); },
          onAuthStateChange: function () { return { data: { subscription: { unsubscribe: function () {} } } }; },
          signOut: function () { return Promise.resolve({}); },
          signInWithPassword: function () { return Promise.resolve({ data: null, error: { message: "Modo muestra" } }); },
        },
      };
    },
  };

  /* ---------- aspecto: aviso, menú sin admin, difuminado dentro del visor ---------- */

  var css = document.createElement("style");
  css.textContent =
    '[data-accion="admin"],[data-accion="salir"],#lista-cartas ~ .separador{display:none!important}' +
    "#aviso-muestra{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:9999;" +
    "background:rgba(255,255,255,.92);color:#5a3d86;border:1px solid #e9ddf7;border-radius:999px;" +
    "padding:7px 14px;font:600 12px/1.2 system-ui,sans-serif;box-shadow:0 4px 14px rgba(90,61,134,.15);" +
    "pointer-events:none;white-space:nowrap;max-width:94vw;overflow:hidden;text-overflow:ellipsis}";
  document.head.appendChild(css);

  function ponerAviso() {
    var a = document.getElementById("aviso-muestra");
    if (!a) {
      a = document.createElement("div");
      a.id = "aviso-muestra";
      document.body.appendChild(a);
    }
    a.textContent = usaEjemplo
      ? "Muestra · datos de ejemplo ♡"
      : "Muestra · lo privado está difuminado ♡";
  }
  document.addEventListener("DOMContentLoaded", function () {
    ponerAviso();
    var visor = document.getElementById("viewer");
    visor.addEventListener("load", function () {
      try {
        var d = visor.contentDocument;
        if (!d || !d.head) return;
        var s = d.createElement("style");
        s.textContent =
          ".Text,.desc{filter:blur(7px);-webkit-filter:blur(7px);user-select:none;" +
          "-webkit-user-select:none;pointer-events:none}";
        d.head.appendChild(s);
      } catch (e) {}
    });
  });
})();
