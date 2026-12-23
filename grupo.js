/* Sesiones en grupo: el alumnado del mismo curso y la misma área trabaja lo mismo cada día.
   El plan sale de juntar los saberes de sus programas: los repetidos se trabajan una vez,
   primero lo que comparte la mayoría y siempre en el mismo orden, de lo básico a lo difícil.
   Si alguien falta, el grupo sigue; solo se retrasa si ese día no hubo sesión con nadie.
   Nube: config/grupo/<curso>/<aaaa-mm-dd>/<LCL|MAT> = { s, o, a, rep } (cambios de la maestra) */
'use strict';

// Los trimestres empezados antes de esta fecha se quedan como estaban (programación por alumno)
const GRUPO_DESDE = '2026-12-23';
const conGrupo = T => { const t = trimestresCurso().find(x => x.t === +T); return !!t && t.desde >= GRUPO_DESDE; };

// ─── Horario del centro (Drive, HORARIOS 26/27) ────────────────────
const HORARIO_CENTRO = {
  maria: {
    1: { 1: { MAT: '11:00-12:00' }, 2: { LCL: '9:00-10:30', MAT: '12:30-13:00' }, 3: { MAT: '11:00-12:00' }, 5: { MAT: '11:00-12:00' } },
    3: { 1: { LCL: '10:30-11:00 y 13:00-14:00' }, 2: { LCL: '10:30-11:30' }, 3: { LCL: '9:00-10:30', MAT: '12:30-13:00' }, 4: { LCL: '9:00-10:00', MAT: '11:00-12:00' }, 5: { MAT: '10:00-11:00' } }
  },
  estela: {
    4: { 2: { MAT: '13:00-14:00' }, 3: { LCL: '9:00-10:00', MAT: '13:00-14:00' }, 4: { MAT: '13:00-14:00' }, 5: { LCL: '9:00-10:00', MAT: '13:00-14:00' } },
    6: { 1: { LCL: '10:00-11:00' }, 2: { LCL: '11:00-12:00' }, 3: { MAT: '12:30-13:00' }, 4: { MAT: '12:30-13:00' } }
  }
};
const HORARIO_ID = '2026-27-a';
const horaSesion = (c, ds, area) => CURSO_AC.slice(0, 4) !== '2026' ? '' : ((((HORARIO_CENTRO[DUENO] || {})[cursoKey(c)] || {})[new Date(ds + 'T12:00').getDay()] || {})[area] || '');
const minutoInicio = h => { const m = /^(\d+):(\d+)/.exec(h); return m ? +m[1] * 60 + +m[2] : 9999; };
// Deja puestos una sola vez los días del horario; después la maestra puede cambiarlos
function ponerHorarioCentro() {
  const hc = HORARIO_CENTRO[DUENO];
  if (!hc || CURSO_AC.slice(0, 4) !== '2026' || D.config.horarioCentro === HORARIO_ID) return;
  const upd = { [BASE + '/config/horarioCentro']: HORARIO_ID };
  if (D.config.horario) { upd[BASE + '/config/horarioAnterior'] = D.config.horario; }
  const nuevo = Object.assign({}, D.config.horario);
  Object.entries(hc).forEach(([c, dias]) => {
    nuevo[c] = Object.fromEntries(Object.entries(dias).map(([d, x]) => [d, x.LCL && x.MAT ? 'AMB' : x.LCL ? 'LCL' : 'MAT']));
    upd[BASE + '/config/horario/' + c] = nuevo[c];
  });
  D.config.horario = nuevo; D.config.horarioCentro = HORARIO_ID;
  _cacheFechas.clear(); actualizar(upd);
}

// ─── Orden de trabajo y apoyos ─────────────────────────────────────
const ORDEN_CAT = {
  LCL: ['sistema', 'lectora', 'vocabulario', 'escrita', 'concordancia', 'puntuacion', 'acentuacion', 'cohesion', 'tipos', 'diccionario', 'informacion', 'comprension_oral', 'produccion_oral', 'oral', 'modalidad', 'literatura', 'lenguas'],
  MAT: ['conteo', 'numeros', 'comparar', 'relaciones', 'ordinales', 'mental', 'operaciones', 'tablas', 'problemas', 'inventar', 'estimar', 'fracciones', 'decimales', 'porcentajes', 'divisibilidad', 'igualdad', 'patrones', 'euros', 'medida', 'tiempo', 'figuras', 'perimetro', 'posicion', 'simetria', 'datos', 'azar', 'romanos', 'algoritmos', 'equipo', 'actitud']
};
// No ocupan sesiones propias: se trabajan todos los días a la vez que lo demás
const TRANSVERSAL = { LCL: [], MAT: ['actitud', 'equipo'] };
const APOYO = {
  LCL: {
    vocabulario: 'Con dibujos y la mitad de palabras.', lectora: 'Lee primero la maestra y después repite; texto más corto.', escrita: 'Con un modelo delante o dictándoselo a la maestra.',
    concordancia: 'Elegir entre dos opciones en vez de escribirla.', sistema: 'Con palmadas o letras móviles.', puntuacion: 'Decirle cuántos puntos faltan y leerlo en voz alta.',
    acentuacion: 'Con las sílabas ya separadas.', cohesion: 'Con los conectores escritos en tarjetas.', tipos: 'Con un guion de preguntas para completar.', oral: 'Con el principio de la frase ya dado.',
    comprension_oral: 'Escucharlo dos veces y con imágenes.', produccion_oral: 'Con tarjetas o dibujos de apoyo.', modalidad: 'Con la tarjeta del signo delante.', literatura: 'Con viñetas del cuento.',
    informacion: 'Señalarle en qué parte tiene que buscar.', diccionario: 'Con el abecedario delante.', lenguas: 'Con ejemplos de su casa.'
  },
  MAT: {
    conteo: 'Con objetos y números más pequeños.', numeros: 'Con regletas o bloques y la tabla de posición.', comparar: 'Con la recta numérica y números más pequeños.', relaciones: 'Con regletas o fichas de colores.',
    ordinales: 'Con una fila de objetos y solo los primeros.', mental: 'Con la recta o el panel numérico delante.', operaciones: 'Con regletas, la mitad de operaciones y números más pequeños.', tablas: 'Con la tabla delante.',
    problemas: 'Leérselo, usar números pequeños y representarlo con objetos.', inventar: 'Darle el principio del enunciado.', estimar: 'Con la recta numérica y números redondos.', fracciones: 'Con tiras de papel dobladas.',
    decimales: 'Con monedas o la tabla de posición.', porcentajes: 'Con la cuadrícula de cien.', divisibilidad: 'Con la tabla de multiplicar delante.', igualdad: 'Con una balanza o fichas.', patrones: 'Con fichas de colores y series cortas.',
    euros: 'Con monedas de juguete y euros enteros.', medida: 'Midiendo objetos de verdad.', tiempo: 'Con un reloj de agujas que pueda mover.', figuras: 'Con piezas que pueda tocar.', perimetro: 'Sobre cuadrícula, contando.',
    posicion: 'Haciéndolo primero con el cuerpo.', simetria: 'Doblando el papel.', datos: 'Con menos datos y la tabla empezada.', azar: 'Con la bolsa y las bolas delante.', romanos: 'Con las equivalencias a la vista.', algoritmos: 'Con tarjetas de flechas.'
  }
};
const cicloDe = c => Math.ceil(Math.min(6, Math.max(1, +cursoKey(c) || 1)) / 2);
const saberesTrim = (a, area, T) => lista((((a.trimestral || {})['t' + T]) || {})[area] && a.trimestral['t' + T][area].saberes).map(arreglaSigno);
const grupoDe = (c, area) => alumnosDeCurso(c).filter(a => a.areas && a.areas[area]);
const cambioGrupo = (c, ds, area) => ((((D.config.grupo || {})[cursoKey(c)] || {})[ds]) || {})[area] || null;

// ─── Plan del grupo ────────────────────────────────────────────────
function planGrupo(c, area, T) {
  const k = c + '|' + area + '|' + T;
  if (_memoGrupo.has(k)) return _memoGrupo.get(k);
  if (!_memoGrupo.size) setTimeout(() => _memoGrupo.clear(), 0);
  const g = _planGrupo(c, area, T); _memoGrupo.set(k, g); return g;
}
function _planGrupo(c, area, T) {
  const gr = grupoDe(c, area), fechas = fechasSesiones(c, area, T), ciclo = cicloDe(c), porCat = new Map();
  gr.forEach(a => saberesTrim(a, area, T).forEach(s => {
    const cat = Objetivos.categoria(area, s, ciclo);
    if (!porCat.has(cat)) porCat.set(cat, { cat, saberes: new Map(), quien: new Set() });
    const b = porCat.get(cat), n = norm(s); b.quien.add(a.id);
    if (!b.saberes.has(n)) b.saberes.set(n, { t: s, n: 0 }); b.saberes.get(n).n++;
  }));
  let bl = [...porCat.values()];
  const propios = bl.filter(b => !TRANSVERSAL[area].includes(b.cat));
  if (propios.length) bl = propios;
  const conPrograma = gr.filter(a => saberesTrim(a, area, T).length).length, pos = b => { const i = ORDEN_CAT[area].indexOf(b.cat); return i < 0 ? 99 : i; };
  bl.forEach(b => {
    b.saberes = [...b.saberes.values()].sort((x, y) => y.n - x.n || (x.t < y.t ? -1 : 1)).map(x => x.t);
    b.obj = Objetivos.para(area, b.saberes[0], c, T); b.comun = b.quien.size * 2 >= conPrograma; b.tam = 0;
  });
  // Reparto: una sesión por objetivo y, si sobran, una segunda para afianzarlo. Primero lo común.
  const prio = bl.slice().sort((x, y) => (y.comun - x.comun) || pos(x) - pos(y));
  const huboSesion = ds => cambioGrupo(c, ds, area) || !gr.length || !gr.every(a => (a.asist || {})[ds]);
  let libres = fechas.length;   // sobre todas las fechas, para que un día perdido no cambie los anteriores
  [1, 2].forEach(v => { for (let hay = true; hay && libres > 0;) { hay = false; for (const b of prio) if (libres > 0 && b.tam < b.obj.length * v) { b.tam++; libres--; hay = true; } } });
  const res = { porFecha: {}, fechas, bloques: bl, pendientes: bl.filter(b => !b.tam), hay: bl.length > 0 };
  const serie = prio.filter(b => b.tam), hechos = [];
  const objDe = (b, j) => b.obj[b.tam > b.obj.length ? Math.floor((j - 1) * b.obj.length / b.tam) : j - 1];
  const poner = (b, x) => Object.assign({ cat: b.cat, ap: APOYO[area][b.cat] || '' }, x);
  let i = 0, j = 0, nRep = 0, repetir = null;
  fechas.forEach(ds => {
    if (!huboSesion(ds)) { res.porFecha[ds] = { sinSesion: true }; return; }
    const cam = cambioGrupo(c, ds, area); let e = null;
    if (repetir) e = Object.assign({}, repetir, { repite: true });
    else if (i < serie.length) {
      const b = serie[i]; j++;
      e = poner(b, { saber: b.saberes[Math.floor((j - 1) * b.saberes.length / b.tam)], ses: j, de: b.tam }); Object.assign(e, objDe(b, j));
      if (j >= b.tam) { i++; j = 0; }
    } else if (hechos.length) {
      // Repaso: primero lo que a parte del grupo le quedó sin conseguir; después, una segunda vuelta
      const costo = hechos.filter(x => gr.some(a => { const r = registrosSeg(a, T).filter(z => z.area === area && z.ds < ds && z.o === x.o).pop(); return r && (r.n === 'EP' || r.n === 'NI'); }));
      const de = costo.length ? costo : hechos;
      e = Object.assign({}, de[nRep++ % de.length], { repaso: true });
    }
    if (cam && cam.o) e = { saber: cam.s || (e || {}).saber || '', o: cam.o, a: cam.a || '', cat: (e || {}).cat, ap: e && e.o === cam.o ? e.ap : '', cambiado: !!cam.x, ses: (e || {}).ses, de: (e || {}).de, repite: e && e.repite && e.o === cam.o, repaso: e && e.repaso && e.o === cam.o };
    // Días pasados: manda lo que quedó apuntado, aunque después cambien los programas
    if (!(cam && cam.o) && ds < hoyIso()) {
      const v = new Map(); gr.forEach(a => { const r = segDe(a, ds, area); if (hayReg(r) && r.o && !(a.asist || {})[ds]) { const y = v.get(r.o) || { r, n: 0 }; y.n++; v.set(r.o, y); } });
      const m = [...v.values()].sort((x, y) => y.n - x.n)[0];
      if (m && (!e || m.r.o !== e.o)) e = { saber: m.r.s || '', o: m.r.o, a: m.r.a || '' };
    }
    if (!e) { res.porFecha[ds] = {}; return; }
    if (cam && cam.rep) e.rep = true;
    repetir = e.rep ? { saber: e.saber, o: e.o, a: e.a, ap: e.ap, cat: e.cat } : null;
    if (!e.repaso && !hechos.some(x => x.o === e.o)) hechos.push({ saber: e.saber, o: e.o, a: e.a, ap: e.ap, cat: e.cat });
    res.porFecha[ds] = e;
  });
  return res;
}
// El plan del grupo visto desde un alumno/a: sus ausencias y, si lo tiene, el saber de su propio programa
function planEnGrupo(a, area, T) {
  const g = planGrupo(a.curso, area, T), ciclo = cicloDe(a.curso), items = saberesTrim(a, area, T), porFecha = {}, mios = {};
  items.forEach(s => { const k = Objetivos.categoria(area, s, ciclo); (mios[k] = mios[k] || []).push(s); });
  g.fechas.forEach(ds => {
    const e = g.porFecha[ds] || {}, est = (a.asist || {})[ds];
    if (est) { porFecha[ds] = { estado: est, o: e.o }; return; }
    const m = mios[e.cat];
    porFecha[ds] = m && !m.some(s => norm(s) === norm(e.saber)) ? Object.assign({}, e, { saber: m[0] }) : e;
  });
  const cats = new Set(g.pendientes.map(b => b.cat));
  return { grupo: true, hay: g.hay, porFecha, fechas: g.fechas, items, pendientes: items.filter(s => cats.has(Objetivos.categoria(area, s, ciclo))) };
}
// Lo que se perdió en las faltas seguidas justo antes de este día
function perdidoAntes(a, area, ds) {
  const T = trimestreFecha(ds); if (!conGrupo(T) || (a.asist || {})[ds]) return [];
  const g = planGrupo(a.curso, area, T), out = [];
  g.fechas.filter(f => f < ds).reverse().every(f => { if (!(a.asist || {})[f]) return false; const o = (g.porFecha[f] || {}).o; if (o) out.unshift({ ds: f, o }); return true; });
  return out;
}

// ─── Hoy: cabecera del grupo ───────────────────────────────────────
function bloqueGrupo(c, area, ds, hoy) {
  const e = planGrupo(c, area, trimestreFecha(ds)).porFecha[ds] || {};
  let h = '<div class="sg sg-gr ' + area + '" data-gr="' + c + '|' + area + '"><div class="sg-cab"><b>👥 Hoy todo el grupo trabaja</b>'
    + (e.cambiado ? '<span class="muted">✏️ Cambiado</span>' : e.repite ? '<span class="muted">🔁 Se repite</span>' : e.repaso ? '<span class="muted">🔁 Repaso</span>' : e.de > 1 ? '<span class="muted">sesión ' + e.ses + ' de ' + e.de + '</span>' : '') + '</div>';
  if (e.sinSesion) return h + '<div class="muted">No hubo sesión: pasa al siguiente día.</div></div>';
  if (e.o) h += '<div class="sg-obj">🎯 ' + esc(e.o) + '</div>' + (e.a ? '<div class="sg-act">💡 ' + esc(e.a) + '</div>' : '') + (e.ap ? '<div class="sg-ant"><b>Si a alguien le cuesta:</b> ' + esc(e.ap) + '</div>' : '');
  else h += '<div class="muted">No hay nada programado. Programa a algún alumno/a en su ficha (🗓️ Programación) o elige tú el objetivo.</div>';
  if (e.saber) h += '<details><summary>Saber del programa</summary>' + esc(e.saber) + '</details>';
  return h + '<div class="row">' + (ds <= hoy && e.o ? '<button type="button" class="btn btn-s btn-sm" data-gu>✍️ Apuntar lo propuesto a todos</button>' : '')
    + '<button type="button" class="btn btn-s btn-sm" data-gc>🔄 Cambiar objetivo</button>'
    + (ds <= hoy && e.o ? '<button type="button" class="btn btn-s btn-sm sg-rep' + (e.rep ? ' on' : '') + '" aria-pressed="' + !!e.rep + '" data-gp>🔁 Repetir otro día</button>' : '') + '</div></div>';
}
function guardarGrupo(c, area, ds, val) {
  const k = cursoKey(c), g = D.config.grupo = D.config.grupo || {};
  g[k] = g[k] || {}; g[k][ds] = g[k][ds] || {};
  if (val) g[k][ds][area] = val; else delete g[k][ds][area];
  _memoGrupo.clear(); cachear();
  return guardar(BASE + '/config/grupo/' + k + '/' + ds + '/' + area, val || null);
}
function engancharGrupo(box) {
  const ds = window._hoyDs;
  box.querySelectorAll('[data-gr]').forEach(el => {
    const [c, area] = el.dataset.gr.split('|'), ahora = () => planGrupo(c, area, trimestreFecha(ds)).porFecha[ds] || {};
    const on = (s, f) => { const b = el.querySelector(s); if (b) b.onclick = () => { enviarTextos(); f(); }; };
    on('[data-gu]', () => {
      const e = ahora(), t = e.a || e.o + '.', al = grupoDe(c, area).filter(a => !(a.asist || {})[ds] && !String((segDe(a, ds, area) || {}).t || '').trim());
      al.forEach(a => guardarSeg(a.id, area, ds, { t }));
      toast(al.length ? 'Apuntado a ' + al.map(a => a.siglas).join(', ') + ' ✓' : 'Todos tienen ya algo escrito', al.length ? 'ok' : ''); renderHoy();
    });
    on('[data-gc]', () => cambiarObjetivoGrupo(c, area, ds));
    on('[data-gp]', () => {
      const e = ahora(), cam = cambioGrupo(c, ds, area) || {};
      if (e.rep) guardarGrupo(c, area, ds, cam.x ? { s: cam.s || '', o: cam.o, a: cam.a || '', x: true } : null);
      else guardarGrupo(c, area, ds, Object.assign({ s: e.saber || '', o: e.o, a: e.a || '', rep: true }, cam.x ? { x: true } : {}));
      toast(e.rep ? 'Ya no se repite' : 'El grupo lo repetirá en la siguiente sesión ✓', 'ok'); renderHoy();
    });
  });
}
function cambiarObjetivoGrupo(c, area, ds) {
  const T = trimestreFecha(ds), g = planGrupo(c, area, T), e = g.porFecha[ds] || {}, ops = [], vistas = new Set();
  const cats = [e.saber].concat(...g.bloques.map(b => b.saberes[0]), ...grupoDe(c, area).map(a => saberesDePrograma(a, area).map(textoSaber))).filter(Boolean)
    .filter(s => { const k = Objetivos.categoria(area, s, cicloDe(c)); if (vistas.has(k)) return false; vistas.add(k); return true; });
  let h = '<h2>🔄 Grupo de ' + esc(c) + ' · ' + AREAS[area].corto + '</h2><p class="muted">Elige qué va a trabajar todo el grupo el ' + fechaLarga(ds) + ' o escríbelo tú. Solo cambia este día.</p>'
    + '<label class="f" for="cgTxt">Escribir otro objetivo</label><div class="row"><input class="in" id="cgTxt" maxlength="200" style="flex:1;min-width:200px" placeholder="Ej.: Repasa la tabla del 4"><button class="btn btn-p" id="cgOk">Usar</button></div>';
  cats.forEach((s, i) => {
    h += '<details' + (i === 0 ? ' open' : '') + ' style="margin-top:10px"><summary style="cursor:pointer;font-weight:800;font-size:.88rem;color:var(--primary-dark)">' + esc(s.length > 120 ? s.slice(0, 118) + '…' : s) + '</summary>'
      + Objetivos.para(area, s, c, T).map(x => { ops.push({ s, o: x.o, a: x.a }); return '<button type="button" class="opcion-grande" style="padding:10px 12px;margin:6px 0 0' + (x.o === e.o ? ';border-color:var(--primary);background:var(--primary-soft)' : '') + '" data-cg="' + (ops.length - 1) + '"><span><b style="font-size:.95rem">' + esc(x.o) + '</b><br><span class="muted">' + esc(x.a) + '</span></span></button>'; }).join('') + '</details>';
  });
  abrirModal(h + '<div class="modal-pie">' + (e.cambiado && ds >= hoyIso() ? '<button class="btn btn-s" id="cgQuitar">↩️ Volver a lo programado</button>' : '') + '<button class="btn btn-s" onclick="cerrarModal()">Cancelar</button></div>');
  const poner = x => {
    guardarGrupo(c, area, ds, x && Object.assign({ a: '', s: '', x: true }, x));
    // Quien ya tenía algo apuntado ese día pasa también al nuevo objetivo
    const n = planGrupo(c, area, T).porFecha[ds] || {};
    grupoDe(c, area).forEach(a => { if (hayReg(segDe(a, ds, area))) guardarSeg(a.id, area, ds, { s: n.saber || '', o: n.o || '', a: n.a || '' }); });
    cerrarModal(); renderHoy(); toast('Objetivo del grupo cambiado ✓', 'ok');
  };
  document.querySelectorAll('[data-cg]').forEach(b => b.onclick = () => poner(ops[+b.dataset.cg]));
  $('cgOk').onclick = () => { const t = $('cgTxt').value.trim(); if (t) poner({ o: t }); else $('cgTxt').focus(); };
  if ($('cgQuitar')) $('cgQuitar').onclick = () => poner(null);
}
