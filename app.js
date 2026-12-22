/* La Biblia del Teacher 2027 · Primaria — «Tu ciclo lectivo listo»
 * App estática: datos en datos/contenido.js (generado), dibujos en iconos.js.
 * Rutas con # para que ande igual en cualquier hosting y sin internet.
 */
(function () {
  'use strict';
  var B = window.BIBLIA;
  var CONFIG = {
    linkSecundaria: '#COMPRAR-SECUNDARIA',     // PLACEHOLDER: link de compra de Secundaria
    precioSecundaria: 'AR$ 12.990',
    mailAyuda: 'plataformacreativa11@gmail.com'
  };
  var COLORES = ['azul', 'rojo', 'amarillo'];
  var NIVEL_CORTO = ['Nivel 1', 'Nivel 2', 'Nivel 3'];
  var $app = document.getElementById('app');
  var $imp = document.getElementById('imprimir');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function huecos(s) { // ____ -> línea para escribir
    return esc(s).replace(/_{2,}/g, function (m) { return '<span class="hueco" style="min-width:' + Math.max(2.2, m.length * 0.55) + 'em"></span>'; });
  }
  function grado(n) { return B.grados[n - 1]; }
  // solo las unidades que existen de verdad (las demás son plan, sin botón)
  function unidad(g, k) {
    for (var i = 0; i < g.disponibles.length; i++) if (g.disponibles[i].u === k) return g.disponibles[i];
    return null;
  }
  function hojasDe(g) { return g.disponibles.reduce(function (a, u) { return a.concat(u.hojas); }, []); }
  function buscarHoja(id) {
    for (var i = 0; i < B.grados.length; i++) for (var k = 0; k < B.grados[i].disponibles.length; k++) {
      var u = B.grados[i].disponibles[k];
      for (var j = 0; j < u.hojas.length; j++) if (u.hojas[j].id === id) return { g: B.grados[i], u: u, h: u.hojas[j], n: j + 1 };
    }
    return null;
  }
  function urlAudio(id) { return new URL('audio/' + id + '.mp3', location.href.split('#')[0]).href; }
  function qrSVG(texto) {
    var q = window.qrcode(0, 'M'); q.addData(texto); q.make();
    return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  }
  var ICO = {
    atras: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    flecha: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    imprimir: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>',
    audio: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/></svg>',
    candado: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    bajar: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>'
  };

  /* ------------------------------------------------ bloques de la hoja */
  function lineasEscribir(n) { var s = ''; for (var i = 0; i < n; i++) s += '<div class="renglon"></div>'; return s; }

  function bloque(b) {
    var h = '', i;
    switch (b.t) {
      case 'dibujo':
        if (b.etiquetas) return '<div class="dibujos-par">' + b.etiquetas.map(function (e) { return '<div class="b-dibujo"><span>' + esc(e) + '</span></div>'; }).join('') + '</div>';
        return '<div class="b-dibujo"><span>' + esc(b.etiqueta || '') + '</span></div>';
      case 'trazar':
        b.palabras.concat(b.palabras.length < 2 ? b.palabras : []).forEach(function (p) {
          var w = Math.max(120, p.length * 36);
          h += '<div class="b-trazar"><svg viewBox="0 0 ' + w + ' 64" preserveAspectRatio="xMinYMid meet"><line x1="0" y1="52" x2="' + w + '" y2="52" class="guia"/><line x1="0" y1="14" x2="' + w + '" y2="14" class="guia fina"/>' +
            '<text x="4" y="51" class="punteado">' + esc(p) + '</text></svg><div class="renglon"></div></div>';
        });
        return h;
      case 'colorear':
        h = '<div class="grilla g' + Math.min(b.items.length, 4) + '">';
        b.items.forEach(function (it) {
          h += '<div class="carta">' + (it.num ? '<b class="num">' + it.num + '</b>' : '') + window.icono(it.ic, 'grande') +
            (it.txt ? '<div class="pal">' + esc(it.txt) + '</div>' : '') + (b.linea ? '<div class="renglon"></div>' : '') + '</div>';
        });
        return h + '</div>';
      case 'rodear':
        b.filas.forEach(function (f, k) {
          h += '<div class="fila-rodear"><b class="num">' + (k + 1) + '</b>';
          f.forEach(function (op) { h += '<div class="op">' + (b.texto ? '<span class="letra">' + esc(op) + '</span>' : window.icono(op)) + '</div>'; });
          h += '</div>';
        });
        return '<div class="b-rodear">' + h + '</div>';
      case 'unir':
        h = '<div class="b-unir"><div class="col">';
        b.izq.forEach(function (it) { h += '<div class="u-item izq">' + (it.ic ? window.icono(it.ic) : '<span>' + esc(it.txt) + '</span>') + '<i class="punto"></i></div>'; });
        h += '</div><div class="col">';
        b.der.forEach(function (t) { h += '<div class="u-item der"><i class="punto"></i><span>' + esc(t) + '</span></div>'; });
        return h + '</div></div>';
      case 'completar':
        h = '<div class="b-completar">';
        b.items.forEach(function (it) {
          h += '<div class="c-item">' + (it.ic ? window.icono(it.ic) : '') + '<div class="cajitas">';
          for (i = 0; i < it.txt.length; i++) { var c = it.txt[i]; h += '<span class="caja' + (c === '_' ? ' vacia' : '') + '">' + (c === '_' ? '' : esc(c)) + '</span>'; }
          h += '</div></div>';
        });
        return h + '</div>';
      case 'copiar':
        h = '<div class="b-copiar">';
        b.items.forEach(function (it) { h += '<div class="cp-item">' + window.icono(it.ic) + '<span class="modelo">' + esc(it.txt) + '</span><div class="renglon"></div></div>'; });
        return h + '</div>';
      case 'contar':
        h = '<div class="b-contar">';
        b.items.forEach(function (it, k) {
          var dib = ''; for (i = 0; i < it.n; i++) dib += window.icono(it.ic, 'chico');
          var resp = it.op ? '<div class="opciones">' + it.op.map(function (o) { return '<span class="circ">' + o + '</span>'; }).join('') + '</div>'
            : (b.palabra ? '<div class="renglon corto"></div>' : '<span class="caja grande vacia"></span>');
          h += '<div class="ct-item"><b class="num">' + (k + 1) + '</b><div class="dibus">' + dib + '</div>' + resp + '</div>';
        });
        return h + '</div>';
      case 'frases':
        h = '<ol class="b-frases">';
        b.items.forEach(function (it) { h += '<li>' + (it.ic ? window.icono(it.ic) : '') + '<span>' + huecos(it.txt) + '</span></li>'; });
        return h + '</ol>';
      case 'lineas':
        return '<div class="b-lineas">' + (b.prompt ? '<p class="prompt">' + huecos(b.prompt) + '</p>' : '') + lineasEscribir(b.n || 1) + '</div>';
      case 'texto':
        return '<div class="b-texto">' + esc(b.txt) + '</div>';
      case 'banco':
        return '<div class="b-banco">' + b.palabras.map(function (p) { return '<span>' + esc(p) + '</span>'; }).join('') + '</div>';
      case 'vf':
        h = '<ol class="b-vf">';
        b.items.forEach(function (t) { h += '<li><span>' + esc(t) + '</span><span class="tf"><i>T</i><i>F</i></span>' + (b.corregir ? '<div class="renglon"></div>' : '') + '</li>'; });
        return h + '</ol>';
      case 'tabla':
        h = '<table class="b-tabla"><thead><tr>' + b.cab.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
        b.filas.forEach(function (f) { h += '<tr>' + f.map(function (c, k) { return k === 0 && b.cab[0] === '' ? '<th>' + esc(c) + '</th>' : '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; });
        return h + '</tbody></table>';
      case 'ordenar':
        h = '<div class="b-ordenar">';
        b.items.forEach(function (t) { h += '<div class="or-item"><span class="caja vacia"></span><span>' + esc(t) + '</span></div>'; });
        return h + '</div>';
      case 'tick':
        h = '<div class="grilla g4">';
        b.items.forEach(function (it) { h += '<div class="carta">' + window.icono(it.ic, 'grande') + (it.txt ? '<div class="pal chica">' + esc(it.txt) + '</div>' : '') + '<span class="caja vacia tilde"></span></div>'; });
        return h + '</div>';
      case 'caritas':
        h = '<div class="b-caritas">';
        b.items.forEach(function (it) { h += '<div class="cr-item">' + window.icono(it.ic) + '<span>' + esc(it.txt) + '</span>' + window.icono('happy') + window.icono('sad') + '</div>'; });
        return h + '</div>';
    }
    return '';
  }

  function hojaHTML(g, u, hoja, nh, k) {
    var niv = hoja.niveles[k];
    return '<article class="hoja-papel">' +
      '<header class="hp-cab"><div class="hp-datos"><span>Name: <i></i></span><span>Date: <i></i></span></div>' +
      '<div class="hp-qr">' + qrSVG(urlAudio(hoja.id)) + '<small>Listen<br>Escuchá</small></div></header>' +
      '<div class="hp-titulo"><h2>' + esc(hoja.titulo_en) + '</h2><span class="hp-nivel">' + esc(NIVEL_CORTO[k]) + '</span></div>' +
      '<p class="hp-consigna"><b>' + esc(niv.consigna_en) + '</b> <span>' + esc(niv.consigna_es) + '</span></p>' +
      niv.bloques.map(bloque).join('') +
      '<footer class="hp-pie">La Biblia del Teacher 2027 · ' + esc(g.titulo) + ' · Unit ' + u.u + ' · Hoja ' + nh + '</footer></article>';
  }

  /* ------------------------------------------------ pantallas */
  function barra(titulo, volver, sub) {
    return '<header class="barra">' + (volver ? '<a class="volver" href="' + volver + '" aria-label="Volver">' + ICO.atras + '</a>' : '') +
      '<div><h1>' + titulo + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></header>';
  }

  function inicio() {
    var h = '<header class="portada"><div class="marca"><span class="sello">2027</span><h1>La Biblia del<br>Teacher</h1></div>' +
      '<p>Tu ciclo lectivo listo · Inglés de 1.º a 7.º grado</p>' +
      '<button class="instalar" id="btnInstalar" hidden>' + ICO.bajar + ' Instalar en el celular</button></header>' +
      '<main class="contenido"><h2 class="titulo-sec">¿Qué grado das?</h2><div class="grados">';
    B.grados.forEach(function (g, i) {
      h += '<a class="tile ' + COLORES[i % 3] + '" href="#/g/' + g.grado + '"><span class="tile-n">' + g.grado + '.º</span><span class="tile-t">grado</span>' + ICO.flecha + '</a>';
    });
    h += '<a class="tile plan" href="#/plan"><span class="tile-t">Planificación<br>anual</span>' + ICO.bajar + '</a></div>' +
      '<a class="aviso-mes" href="#/g/1/u1"><b>Marzo · Unidad 1 · Hello, school!</b><span>El mismo tema en todos los grados: con un solo tema por mes, tus flashcards y afiches sirven para todas tus escuelas.</span></a>' +
      '<a class="card-secundaria" href="#/secundaria">' + ICO.candado + '<div><b>Secundaria (1.º a 6.º año)</b><span>Sumala a tu Biblia</span></div>' + ICO.flecha + '</a>' +
      '</main>';
    $app.innerHTML = h;
    prepararInstalar();
  }

  function pantallaGrado(n) {
    var g = grado(n); if (!g) return inicio();
    var h = barra(g.titulo, '#/', esc(g.nivel)) + '<main class="contenido">';
    g.disponibles.forEach(function (u, i) {
      h += '<a class="unidad-abierta ' + COLORES[(n - 1 + i) % 3] + '" href="#/g/' + n + '/u' + u.u + '"><small>Unidad ' + u.u + ' · ' + esc(u.mes) + '</small><b>' + esc(u.tema_en) + '</b><span>' + u.hojas.length + ' hojas · 3 niveles · audios · clase paso a paso</span>' + ICO.flecha + '</a>';
    });
    h += '<h2 class="titulo-sec">El plan del año</h2><p class="nota">«Un tema por mes»: el mismo tema en todos los grados.</p><ol class="plan-anio">';
    g.plan.forEach(function (u) {
      if (u.u === 5) h += '<li class="comodin"><span class="mes">Julio</span><div><b>2 semanas comodín</b><span>Receso de invierno, repaso y actos.</span></div></li>';
      var fila = '<span class="mes">' + esc(u.mes) + '</span><div><b>U' + u.u + ' · ' + esc(u.tema_en) + '</b><span>' + esc(u.tema_es) + ' · ' + esc(u.frases) + '</span></div>';
      h += unidad(g, u.u) ? '<li class="actual disponible"><a href="#/g/' + n + '/u' + u.u + '">' + fila + ICO.flecha + '</a></li>' : '<li>' + fila + '</li>';
    });
    h += '</ol><button class="boton secundario" id="btnOffline">' + ICO.bajar + ' Guardar los audios de ' + esc(g.titulo) + ' en el celular</button><p class="nota" id="estadoOffline"></p></main>';
    $app.innerHTML = h;
    document.getElementById('btnOffline').onclick = function () { guardarOffline(g); };
  }

  function pantallaUnidad(n, k) {
    var g = grado(n); if (!g) return inicio();
    var u = unidad(g, k); if (!u) return pantallaGrado(n);
    var h = barra('Unidad ' + u.u + ' · ' + esc(u.tema_en), '#/g/' + n, esc(g.titulo) + ' · ' + esc(u.mes)) + '<main class="contenido">' +
      '<section class="caja-info"><h3>Frases de la unidad</h3><ul>' + u.frases.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '<h3>Vocabulario</h3><p>' + esc(u.vocabulario) + '</p></section><h2 class="titulo-sec">Las ' + u.hojas.length + ' hojas (una por clase)</h2>';
    u.hojas.forEach(function (hj, i) {
      h += '<a class="hoja-card" href="#/g/' + n + '/h/' + hj.id + '"><span class="hn ' + COLORES[i] + '">' + (i + 1) + '</span><div><b>' + esc(hj.titulo_en) + '</b><span>' + esc(hj.titulo_es) + ' · ' + esc(hj.clase.objetivo) + '</span></div>' + ICO.flecha + '</a>';
    });
    $app.innerHTML = h + '<p class="nota">Cada hoja trae: la clase paso a paso, la hoja para imprimir en 3 niveles, su audio con QR y la guía con respuestas.</p></main>';
  }

  var TABS = [['clase', 'Clase'], ['hoja', 'Hoja'], ['audio', 'Audio'], ['respuestas', 'Respuestas']];
  var nivelElegido = 0;

  function pantallaHoja(n, id, tab) {
    var r = buscarHoja(id); if (!r) return inicio();
    tab = tab || 'clase';
    var g = r.g, u = r.u, hoja = r.h, base = '#/g/' + n + '/h/' + id;
    var h = barra('Hoja ' + r.n + ' · ' + esc(hoja.titulo_en), '#/g/' + n + '/u' + u.u, esc(g.titulo) + ' · Unidad ' + u.u + ' · ' + esc(hoja.titulo_es)) +
      '<nav class="tabs">' + TABS.map(function (t) { return '<a href="' + base + '/' + t[0] + '"' + (t[0] === tab ? ' class="on"' : '') + '>' + t[1] + '</a>'; }).join('') + '</nav><main class="contenido">';
    if (tab === 'clase') h += vistaClase(hoja);
    else if (tab === 'hoja') h += vistaHoja(g, u, hoja, r.n);
    else if (tab === 'audio') h += vistaAudio(hoja);
    else h += vistaRespuestas(hoja);
    $app.innerHTML = h + '</main>';
    if (tab === 'hoja') conectarHoja(g, u, hoja, r.n);
  }

  function pasos(lista) {
    return lista.map(function (p) { return '<div class="paso"><p class="en">' + esc(p.en) + '</p><p class="es">' + esc(p.es) + '</p></div>'; }).join('');
  }
  function reproductor(hoja, chico) {
    return '<div class="reproductor' + (chico ? ' chico' : '') + '">' + ICO.audio + '<audio controls preload="none" src="audio/' + hoja.id + '.mp3"></audio></div>';
  }
  function vistaClase(hoja) {
    var c = hoja.clase;
    return '<section class="caja-info"><p><b>Objetivo:</b> ' + esc(c.objetivo) + '</p><p><b>Necesitás:</b> ' + esc(c.material) + '</p></section>' +
      '<ol class="momentos">' +
      '<li><h3><span class="t">5\'</span> Arranque: que escuchen</h3>' + reproductor(hoja, true) + pasos(c.arranque) + '</li>' +
      '<li><h3>Mostrar</h3>' + pasos(c.mostrar) + '</li>' +
      '<li><h3>Practicar</h3>' + pasos(c.practicar) + '<a class="boton chico" href="#/g/' + hoja.id.split('-')[0].slice(1) + '/h/' + hoja.id + '/hoja">' + ICO.imprimir + ' Ir a la hoja para imprimir</a></li>' +
      '<li><h3><span class="t">1\'</span> Control</h3><div class="paso"><p class="en">' + esc(c.control.en) + '</p><p class="es">' + esc(c.control.es) + '</p><p class="ok">Sabés que entendieron si: ' + esc(c.control.ok) + '</p></div></li>' +
      '</ol><section class="error-tipico"><h3>Error típico</h3><p><b>' + esc(c.error.que) + '</b></p><p>' + esc(c.error.como) + '</p></section>';
  }
  function vistaHoja(g, u, hoja, nh) {
    var h = '<div class="niveles" role="group" aria-label="Nivel">';
    hoja.niveles.forEach(function (nv, k) { h += '<button data-k="' + k + '"' + (k === nivelElegido ? ' class="on"' : '') + '>' + esc(nv.nombre) + '</button>'; });
    h += '</div><p class="nota">Mismo ejercicio en 3 niveles: el que no llega y el que se aburre trabajan a la vez. Blanco y negro, para fotocopiar.</p>' +
      '<div class="acciones"><button class="boton" id="btnImprimir">' + ICO.imprimir + ' Imprimir este nivel</button><button class="boton secundario" id="btnImprimir3">Imprimir los 3</button></div>' +
      '<div class="vista-previa" id="vistaPrevia">' + hojaHTML(g, u, hoja, nh, nivelElegido) + '</div>';
    return h;
  }
  function conectarHoja(g, u, hoja, nh) {
    [].forEach.call(document.querySelectorAll('.niveles button'), function (b) {
      b.onclick = function () {
        nivelElegido = +b.dataset.k;
        [].forEach.call(document.querySelectorAll('.niveles button'), function (x) { x.classList.toggle('on', x === b); });
        document.getElementById('vistaPrevia').innerHTML = hojaHTML(g, u, hoja, nh, nivelElegido);
      };
    });
    document.getElementById('btnImprimir').onclick = function () { imprimir([hojaHTML(g, u, hoja, nh, nivelElegido)]); };
    document.getElementById('btnImprimir3').onclick = function () { imprimir([0, 1, 2].map(function (k) { return hojaHTML(g, u, hoja, nh, k); })); };
  }
  function imprimir(hojas) {
    $imp.innerHTML = hojas.join('');
    setTimeout(function () { window.print(); }, 60);
  }
  window.addEventListener('afterprint', function () { $imp.innerHTML = ''; });

  function vistaAudio(hoja) {
    return reproductor(hoja) +
      '<section class="qr-grande">' + qrSVG(urlAudio(hoja.id)) + '<p>Este QR también sale impreso en la hoja: los chicos o la familia lo escanean y escuchan el audio en el celular.</p>' +
      '<a class="boton secundario" href="audio/' + hoja.id + '.mp3" download>' + ICO.bajar + ' Bajar el audio</a></section>' +
      '<section class="caja-info guion"><h3>¿Sin parlante? Leelo vos</h3><div class="dos-col"><div><h4>English</h4><p>' + esc(hoja.audio.en).replace(/\n/g, '<br>') + '</p></div>' +
      '<div><h4>Castellano</h4><p>' + esc(hoja.audio.es).replace(/\n/g, '<br>') + '</p></div></div></section>';
  }
  function vistaRespuestas(hoja) {
    return hoja.niveles.map(function (nv) {
      return '<section class="caja-info"><h3>' + esc(nv.nombre) + '</h3><p class="cons"><b>' + esc(nv.consigna_en) + '</b> · ' + esc(nv.consigna_es) + '</p><ul>' +
        nv.respuestas.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></section>';
    }).join('') + '<section class="error-tipico"><h3>Al corregir</h3><p>' + esc(hoja.clase.error.que) + ' ' + esc(hoja.clase.error.como) + '</p></section>';
  }

  function pantallaPlan() {
    var h = barra('Planificación anual 2027', '#/', 'Los 7 grados · 8 unidades · lista para presentar') + '<main class="contenido">' +
      '<a class="boton grande" href="descargas/planificacion-anual-2027-ingles-primaria.docx" download>' + ICO.bajar + ' Bajar en Word (editable)</a>' +
      '<p class="nota">Fundamentación, ejes NAP, evaluación y el cuadro de cada grado: mes, tema, frases y vocabulario. Completá escuela y docente, y presentala.</p>';
    B.grados.forEach(function (g) {
      h += '<details class="plan-grado"><summary>' + esc(g.titulo) + '</summary><table><thead><tr><th>Mes</th><th>Tema</th><th>Frases</th><th>Vocabulario</th></tr></thead><tbody>';
      g.plan.forEach(function (u) { h += '<tr><td>' + esc(u.mes) + '</td><td><b>' + esc(u.tema_en) + '</b></td><td>' + esc(u.frases) + '</td><td>' + esc(u.vocabulario) + '</td></tr>'; });
      h += '</tbody></table></details>';
    });
    $app.innerHTML = h + '</main>';
  }

  function pantallaSecundaria() {
    $app.innerHTML = barra('Secundaria', '#/', '1.º a 6.º año') + '<main class="contenido">' +
      '<section class="candado">' + ICO.candado + '<h2>Inglés de 1.º a 6.º año</h2>' +
      '<p>El mismo orden que ya usás en primaria, contado para adolescentes: el mismo tema por mes, hojas en 3 niveles, audios con QR y la clase paso a paso.</p>' +
      '<a class="boton grande rojo" href="' + CONFIG.linkSecundaria + '">Sumar secundaria · ' + CONFIG.precioSecundaria + '</a>' +
      '<p class="nota">Pago único. Se abre en esta misma App.</p></section></main>';
  }

  function pantallaAyuda() {
    $app.innerHTML = barra('Ayuda', '#/') + '<main class="contenido">' +
      '<details class="faq" open><summary>¿Cómo la instalo en el celular?</summary><p><b>Android:</b> tocá «Instalar en el celular» en el inicio (o el menú ⋮ del navegador → «Instalar app»). <b>iPhone:</b> abrila en Safari → botón Compartir → «Agregar a inicio».</p></details>' +
      '<details class="faq"><summary>¿Funciona sin internet?</summary><p>Lo que ya abriste queda guardado en el celular. Para los audios, entrá a tu grado y tocá «Guardar los audios en el celular» con wifi.</p></details>' +
      '<details class="faq"><summary>¿Cómo imprimo una hoja?</summary><p>Entrá a la hoja → pestaña «Hoja» → elegí el nivel → «Imprimir». Sale en blanco y negro, lista para fotocopiar. Desde el celu podés «Guardar como PDF» y mandarla a la fotocopiadora.</p></details>' +
      '<details class="faq"><summary>¿Y si no tengo parlante?</summary><p>En la pestaña «Audio» está el texto para leerlo vos en voz alta, en inglés y en castellano.</p></details>' +
      '<details class="faq"><summary>¿Tiene suscripción?</summary><p>No. Pagás una vez y es tuya para siempre.</p></details>' +
      '<section class="caja-info"><h3>¿Necesitás una mano?</h3><p>Escribinos a <a href="mailto:' + CONFIG.mailAyuda + '">' + CONFIG.mailAyuda + '</a> y te respondemos.</p></section></main>';
  }

  /* ------------------------------------------------ sin internet */
  function guardarOffline(g) {
    var est = document.getElementById('estadoOffline');
    if (!('caches' in window)) { est.textContent = 'Este navegador no permite guardar. Probá con Chrome.'; return; }
    est.textContent = 'Guardando…';
    caches.open('biblia-audios').then(function (c) {
      return Promise.all(hojasDe(g).map(function (h) { return c.add('audio/' + h.id + '.mp3'); }));
    }).then(function () { est.textContent = 'Listo: los audios de ' + g.titulo + ' ya andan sin internet.'; })
      .catch(function () { est.textContent = 'No se pudo guardar. Probá de nuevo con wifi.'; });
  }

  /* ------------------------------------------------ instalar */
  var eventoInstalar = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); eventoInstalar = e; prepararInstalar(); });
  function prepararInstalar() {
    var b = document.getElementById('btnInstalar'); if (!b) return;
    var instalada = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (instalada) { b.hidden = true; return; }
    if (eventoInstalar || ios) {
      b.hidden = false;
      b.onclick = function () {
        if (eventoInstalar) { eventoInstalar.prompt(); eventoInstalar = null; b.hidden = true; }
        else location.hash = '#/ayuda';
      };
    }
  }

  /* ------------------------------------------------ rutas */
  function ruta() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    window.scrollTo(0, 0);
    document.querySelectorAll('.nav-abajo a').forEach(function (a) { a.classList.toggle('on', a.dataset.s === (p[0] || 'inicio') || (p[0] === 'g' && a.dataset.s === 'inicio')); });
    if (p[0] === 'g' && p[2] === 'h') return pantallaHoja(+p[1], p[3], p[4]);
    if (p[0] === 'g' && /^u\d+$/.test(p[2] || '')) return pantallaUnidad(+p[1], +p[2].slice(1));
    if (p[0] === 'g') return pantallaGrado(+p[1]);
    if (p[0] === 'plan') return pantallaPlan();
    if (p[0] === 'secundaria') return pantallaSecundaria();
    if (p[0] === 'ayuda') return pantallaAyuda();
    return inicio();
  }

  window.ACCESO.verificar().then(function (a) {
    if (a && a.secundaria) CONFIG.linkSecundaria = '#/secundaria'; // a futuro: abrir el contenido comprado
    window.addEventListener('hashchange', ruta);
    ruta();
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
