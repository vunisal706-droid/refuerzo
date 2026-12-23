/* Seguimiento diario: qué trabajar con cada alumno/a, cómo le ha ido y qué ha hecho.
   Nube: alumnos/<id>/seg/<aaaa-mm-dd>/<LCL|MAT> = { s, o, a, n, t, rep } */
'use strict';

const segDe = (a, ds, area) => ((a.seg || {})[ds] || {})[area] || null;
const hayReg = r => !!(r && (r.n || String(r.t || '').trim()));
function registrosSeg(a, T) {
  const out = [];
  Object.keys(a.seg || {}).sort().forEach(ds => {
    if (T && trimestreFecha(ds) !== +T) return;
    Object.keys(AREAS).forEach(area => { const r = segDe(a, ds, area); if (hayReg(r) && !(a.asist || {})[ds]) out.push(Object.assign({ ds, area }, r)); });
  });
  return out;
}
const ultimoReg = (a, area, ds) => registrosSeg(a).filter(r => r.area === area && r.ds < ds).pop() || null;

// Qué toca: lo que ya se apuntó ese día o, si no, el objetivo que sale de la programación
function queToca(a, area, ds) {
  const T = trimestreFecha(ds), pl = planAlumno(a, area, T), x = pl.porFecha[ds] || {}, r = segDe(a, ds, area);
  if (x.estado) return { estado: x.estado };
  if (pl.grupo) {
    const e = { grupo: true, ses: x.ses, de: x.de, repaso: !!x.repaso, saber: x.saber || '', o: x.o || '', a: x.a || '' };
    return hayReg(r) && r.o ? Object.assign(e, { propio: r.o !== e.o, saber: r.s || e.saber, o: r.o, a: r.a || '', guardado: true }) : e;
  }
  const base = { ses: x.ses, de: x.de, repaso: !!x.repaso, saber: x.saber || '', o: '', a: '' };
  if (x.saber) {
    const l = Objetivos.para(area, x.saber, a.curso, T);
    // De menos a más: si hay más sesiones que objetivos, cada uno se trabaja varios días seguidos
    Object.assign(base, l[x.de > l.length ? Math.floor((x.ses - 1) * l.length / x.de) : x.ses - 1]);
  } else if (x.repaso) {
    // Días de repaso: primero lo que quedó sin conseguir y después, por turno, los saberes del trimestre
    const n = pl.fechas.filter(f => f < ds && (pl.porFecha[f] || {}).repaso).length;
    const ult = new Map(); registrosSeg(a, T).filter(z => z.area === area && z.ds < ds && z.o).forEach(z => ult.set(z.o, z));
    const pend = [...ult.values()].filter(z => z.n === 'EP' || z.n === 'NI');
    if (pend.length) { const z = pend[n % pend.length]; Object.assign(base, { saber: z.s || '', o: z.o, a: z.a || '' }); }
    else if (pl.items.length) { const s = pl.items[n % pl.items.length], l = Objetivos.para(area, s, a.curso, T); Object.assign(base, { saber: s }, l[Math.floor(n / pl.items.length) % l.length]); }
  }
  // Si la sesión anterior se marcó para repetir, vuelve justo ese objetivo (también si lo escribió la maestra)
  const prev = pl.fechas.filter(f => f < ds && !(a.asist || {})[f]).pop(), rp = prev && segDe(a, prev, area);
  if (rp && rp.rep && rp.o) Object.assign(base, { o: rp.o, a: rp.a || '', repite: true });
  if (r && r.o) Object.assign(base, { saber: r.s || base.saber, o: r.o, a: r.a || '', guardado: true });
  return base;
}

function bloqueSeguimiento(a, area, ds, hoy) {
  const q = queToca(a, area, ds), chip = '<span class="chip ' + area + '">' + AREAS[area].icon + ' ' + AREAS[area].corto + '</span>';
  if (q.estado && conGrupo(trimestreFecha(ds))) return '';
  if (q.estado) return '<div class="sg ' + area + '"><div class="sg-cab">' + chip + '<span class="muted">Lo programado pasa a la siguiente sesión.</span></div></div>';
  const r = segDe(a, ds, area) || {}, k = a.id + '|' + area, ant = ultimoReg(a, area, ds);
  let h = '<div class="sg ' + area + '" data-sg="' + k + '"><div class="sg-cab">' + chip
    + (q.repite ? '<span class="muted">🔁 Se repite</span>' : q.repaso ? '<span class="muted">🔁 Repaso</span>' : q.de > 1 ? '<span class="muted">sesión ' + q.ses + ' de ' + q.de + '</span>' : '') + '<span class="sg-ok">' + (hayReg(r) ? '✓ Apuntado' : '') + '</span></div>';
  if (q.grupo) {
    const pe = perdidoAntes(a, area, ds);
    if (q.propio) h += '<div class="sg-act"><b>Ese día trabajó:</b> ' + esc(q.o) + '</div>';
    if (pe.length) h += '<div class="sg-ant sg-pe">↩️ <b>Faltó y se perdió:</b> ' + pe.map(p => esc(p.o) + ' (' + fechaCorta(p.ds).slice(0, 5) + ')').join(' · ') + '</div>';
  } else if (q.o) h += '<div class="sg-obj">🎯 ' + esc(q.o) + '</div>' + (q.a ? '<div class="sg-act">💡 ' + esc(q.a) + '</div>' : '');
  else h += '<div class="muted">No hay nada programado. <a href="#" data-prog="' + a.id + '">Programar</a> o elige tú el objetivo.</div>';
  if (ant) h += '<div class="sg-ant"><b>El ' + fechaCorta(ant.ds).slice(0, 5) + ':</b> ' + (ant.n ? '<span class="nv ' + ant.n + '">' + NIVELES[ant.n] + '</span> ' : '') + esc(String(ant.t || '').trim() || ant.o || '') + '</div>';
  if (q.saber && !q.grupo) h += '<details><summary>Saber del programa</summary>' + esc(q.saber) + '</details>';
  if (ds <= hoy) {
    h += '<div class="sg-nv" role="group" aria-label="Cómo le ha ido a ' + esc(a.siglas) + ' en ' + AREAS[area].corto + '">'
      + [['C', '✅ Conseguido'], ['EP', '🟡 En proceso'], ['NI', '🔴 No iniciado']].map(([n, t]) => '<button type="button" class="' + n + (r.n === n ? ' on' : '') + '" aria-pressed="' + (r.n === n) + '" data-sgn="' + n + '">' + t + '</button>').join('') + '</div>'
      + '<textarea class="in" data-sgt rows="3" maxlength="1500" aria-label="Qué ha trabajado hoy ' + esc(a.siglas) + ' en ' + AREAS[area].corto + '" placeholder="¿Qué ha trabajado hoy? ¿Cómo lo ha hecho?">' + esc(r.t || '') + '</textarea>';
  }
  if (q.grupo) return h + (ds <= hoy && compisIguales(a, area, ds).length ? '<div class="row"><button type="button" class="btn btn-s btn-sm" data-sgg title="Copia el texto a quienes lo tienen en blanco">👥 Copiar al grupo</button></div>' : '') + '</div>';
  h += '<div class="row">' + (ds <= hoy && q.o ? '<button type="button" class="btn btn-s btn-sm" data-sgu>✍️ Usar lo propuesto</button>' : '')
    + '<button type="button" class="btn btn-s btn-sm" data-sgc>🔄 Cambiar objetivo</button>'
    + (ds <= hoy && !q.repaso && q.saber ? '<button type="button" class="btn btn-s btn-sm sg-rep' + (r.rep ? ' on' : '') + '" aria-pressed="' + !!r.rep + '" data-sgr title="El mismo objetivo vuelve a salir en la siguiente sesión">🔁 Repetir otro día</button>' : '')
    + (ds <= hoy && compisIguales(a, area, ds).length ? '<button type="button" class="btn btn-s btn-sm" data-sgg title="Copia el texto a quienes trabajan lo mismo y lo tienen en blanco">👥 Copiar al grupo</button>' : '') + '</div></div>';
  return h;
}
// Compañeros/as del mismo curso que hoy trabajan el mismo objetivo
function compisIguales(a, area, ds) {
  const o = queToca(a, area, ds).o; if (!o) return [];
  return alumnosDeCurso(a.curso).filter(b => b.id !== a.id && b.areas && b.areas[area] && !(b.asist || {})[ds] && queToca(b, area, ds).o === o);
}
function pendientesDia(ds) {
  let n = 0;
  cursosConAlumnos().forEach(c => areasDelDia(c, ds).forEach(ar => alumnosDeCurso(c).forEach(a => { if (a.areas && a.areas[ar] && !(a.asist || {})[ds] && !hayReg(segDe(a, ds, ar))) n++; })));
  return n;
}
const textoPendientes = n => n ? '📝 ' + n + ' sin apuntar' : '✅ todo apuntado';

// Guarda junto a la valoración qué objetivo se trabajó, para que no cambie si se recoloca la programación
function guardarSeg(id, area, ds, cambios) {
  const a = D.alumnos[id]; if (!a) return;
  const q = queToca(a, area, ds), r = Object.assign({ s: q.saber || '', o: q.o || '', a: q.a || '' }, segDe(a, ds, area), cambios);
  Object.keys(r).forEach(k => { if (r[k] === '' || r[k] == null || r[k] === false) delete r[k]; });
  const vacio = !r.n && !r.t && !r.rep && !r.x;
  a.seg = a.seg || {}; a.seg[ds] = a.seg[ds] || {};
  if (vacio) delete a.seg[ds][area]; else a.seg[ds][area] = r;
  cachear();
  return guardar(BASE + '/alumnos/' + id + '/seg/' + ds + '/' + area, vacio ? null : r);
}

const _segPend = new Map();   // textos escritos que aún no se han enviado
function enviarTextos() { [..._segPend.values()].forEach(f => f()); }
window.addEventListener('pagehide', enviarTextos);
document.addEventListener('visibilitychange', () => { if (document.hidden) enviarTextos(); });

function engancharSeguimiento(box) {
  const ds = window._hoyDs, base = BASE;
  box.querySelectorAll('[data-sg]').forEach(el => {
    const [id, area] = el.dataset.sg.split('|'), ta = el.querySelector('[data-sgt]'), k = base + el.dataset.sg + ds;
    const marca = t => {
      el.querySelector('.sg-ok').textContent = t || (hayReg(segDe(D.alumnos[id] || {}, ds, area)) ? '✓ Apuntado' : '');
      const p = $('hoyPend'); if (p) p.textContent = textoPendientes(pendientesDia(ds));
    };
    const ya = () => {
      const p = _segPend.get(k); if (!p) return;
      clearTimeout(p.t); _segPend.delete(k);
      if (base !== BASE) { db.ref(base + '/alumnos/' + id + '/seg/' + ds + '/' + area + '/t').set(ta.value.trim() || null); return; }
      guardarSeg(id, area, ds, { t: ta.value.trim() }); marca();
    };
    if (ta) {
      ta.oninput = () => {
        const p = _segPend.get(k); if (p) clearTimeout(p.t);
        const f = () => ya(); f.t = setTimeout(ya, 1200); _segPend.set(k, f); marca('Guardando…');
      };
      ta.onchange = ya;
    }
    el.querySelectorAll('[data-sgn]').forEach(b => b.onclick = () => {
      ya();
      const act = (segDe(D.alumnos[id], ds, area) || {}).n, n = act === b.dataset.sgn ? null : b.dataset.sgn;
      guardarSeg(id, area, ds, { n });
      el.querySelectorAll('[data-sgn]').forEach(x => { const on = x.dataset.sgn === n; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      marca();
    });
    const u = el.querySelector('[data-sgu]');
    if (u) u.onclick = () => {
      const q = queToca(D.alumnos[id], area, ds), t = q.a || q.o + '.';   // el objetivo ya se guarda aparte
      if (ta.value.includes(t)) return;
      ta.value = (ta.value.trim() ? ta.value.trim() + '\n' : '') + t;
      guardarSeg(id, area, ds, { t: ta.value }); marca(); ta.focus();
    };
    const cb = el.querySelector('[data-sgc]');
    if (cb) cb.onclick = () => { ya(); cambiarObjetivo(id, area, ds); };
    const rp = el.querySelector('[data-sgr]');
    if (rp) rp.onclick = () => {
      ya();
      const rep = !(segDe(D.alumnos[id], ds, area) || {}).rep;
      guardarSeg(id, area, ds, { rep }); rp.classList.toggle('on', rep); rp.setAttribute('aria-pressed', rep);
      toast(rep ? 'Volverá a salir en la siguiente sesión ✓' : 'Ya no se repite', 'ok');
    };
    const g = el.querySelector('[data-sgg]');
    if (g) g.onclick = () => {
      ya();
      const t = ta.value.trim(); if (!t) { toast('Escribe antes lo que ha trabajado', 'err'); ta.focus(); return; }
      const otros = compisIguales(D.alumnos[id].id ? D.alumnos[id] : Object.assign({ id }, D.alumnos[id]), area, ds).filter(b => !String((segDe(b, ds, area) || {}).t || '').trim());
      otros.forEach(b => guardarSeg(b.id, area, ds, { t }));
      toast(otros.length ? 'Copiado a ' + otros.map(b => b.siglas).join(', ') + ' ✓' : 'Los demás ya tienen algo escrito', otros.length ? 'ok' : '');
      if (otros.length) renderHoy();
    };
  });
}

function cambiarObjetivo(id, area, ds) {
  const a = D.alumnos[id], T = trimestreFecha(ds), q = queToca(a, area, ds), pl = planAlumno(a, area, T);
  const sabs = [...new Set([q.saber].concat(pl.items, saberesDePrograma(a, area).map(textoSaber)).filter(Boolean))], ops = [];
  let h = '<h2>🔄 ' + esc(a.siglas) + ' · ' + AREAS[area].corto + '</h2><p class="muted">Elige qué va a trabajar el ' + fechaLarga(ds) + ' o escríbelo tú. Solo cambia este día.</p>'
    + '<label class="f" for="coTxt">Escribir otro objetivo</label><div class="row"><input class="in" id="coTxt" maxlength="200" style="flex:1;min-width:200px" placeholder="Ej.: Repasa la tabla del 4"><button class="btn btn-p" id="coOk">Usar</button></div>';
  sabs.forEach((s, i) => {
    h += '<details' + (i === 0 ? ' open' : '') + ' style="margin-top:10px"><summary style="cursor:pointer;font-weight:800;font-size:.88rem;color:var(--primary-dark)">' + esc(s.length > 120 ? s.slice(0, 118) + '…' : s) + '</summary>'
      + Objetivos.para(area, s, a.curso, T).map(x => { ops.push({ s, o: x.o, a: x.a }); return '<button type="button" class="opcion-grande" style="padding:10px 12px;margin:6px 0 0' + (x.o === q.o ? ';border-color:var(--primary);background:var(--primary-soft)' : '') + '" data-co="' + (ops.length - 1) + '"><span><b style="font-size:.95rem">' + esc(x.o) + '</b><br><span class="muted">' + esc(x.a) + '</span></span></button>'; }).join('') + '</details>';
  });
  abrirModal(h + '<div class="modal-pie"><button class="btn btn-s" onclick="cerrarModal()">Cancelar</button></div>');
  const poner = x => { guardarSeg(id, area, ds, Object.assign({ a: '', x: true }, x)); cerrarModal(); renderHoy(); toast('Objetivo cambiado ✓', 'ok'); };
  document.querySelectorAll('[data-co]').forEach(b => b.onclick = () => poner(ops[+b.dataset.co]));
  $('coOk').onclick = () => { const t = $('coTxt').value.trim(); if (t) poner({ o: t }); else $('coTxt').focus(); };
}

// ─── Pestaña «Seguimiento» de la ficha ─────────────────────────────
let segTrim = null;
function fichaSeguimiento(a) {
  if (!segTrim) segTrim = trimestreFecha(hoyIso());
  const regs = registrosSeg(a, segTrim).reverse();
  let h = '<div class="row" style="margin-bottom:12px"><b>Trimestre:</b>' + [1, 2, 3].map(n => '<button class="sel-chip' + (n === segTrim ? ' on' : '') + '" data-st="' + n + '">' + n + 'º</button>').join('')
    + '<span style="flex:1"></span>' + (regs.length ? '<button class="btn btn-w btn-sm" id="sgWord">⬇️ Seguimiento (Word)</button>' : '') + '</div>';
  if (!regs.length) h += '<div class="vacio">Todavía no hay nada apuntado este trimestre.<br>Se apunta cada día en <b>📅 Hoy</b>.</div>';
  else {
    areasDe(a).forEach(ar => {
      const r = regs.filter(x => x.area === ar); if (!r.length) return;
      const n = k => r.filter(x => x.n === k).length;
      h += '<div class="area-box ' + ar + '"><h3>' + AREAS[ar].icon + ' ' + AREAS[ar].corto + '</h3><div class="row" style="margin-bottom:10px"><span class="muted">' + r.length + (r.length === 1 ? ' sesión apuntada' : ' sesiones apuntadas') + '</span>'
        + Object.keys(NIVELES).filter(n).map(k => '<span class="nv ' + k + '">' + NIVELES[k] + ': ' + n(k) + '</span>').join('') + '</div>'
        + r.map(x => '<button type="button" class="sg-fila" data-sd="' + x.ds + '" title="Abrir ese día"><span><b>' + fechaCorta(x.ds).slice(0, 5) + '</b>' + (x.n ? '<br><span class="nv ' + x.n + '">' + NIVELES[x.n] + '</span>' : '') + '</span><span>'
          + (x.o ? '<b>' + esc(x.o) + '</b>' : '') + (x.rep ? ' <span class="muted">🔁 se repite</span>' : '') + (x.t ? '<div class="tx">' + esc(x.t) + '</div>' : '') + '</span></button>').join('') + '</div>';
    });
  }
  $('fCuerpo').innerHTML = h;
  document.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { segTrim = +b.dataset.st; renderFicha(); });
  document.querySelectorAll('[data-sd]').forEach(b => b.onclick = () => irA('hoy', b.dataset.sd));
  if ($('sgWord')) $('sgWord').onclick = () => Docs.descargar('seguimiento', { id: fichaId, trim: segTrim });
}
