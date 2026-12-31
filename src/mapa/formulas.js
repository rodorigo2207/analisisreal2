/* ------------------------------------------------------------------
   FÓRMULAS
   Un LaTeX pequeño, suficiente para las dos unidades. Convierte el texto con
   $...$ y \[...\] en HTML escrito con la misma letra del mapa.
   Si agregas un comando que no conoce, lo verás en rojo: añádelo a SIGNOS.
   ------------------------------------------------------------------ */
const SIGNOS = {
  // letras y constantes
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η',
  theta: 'θ', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ',
  tau: 'τ', phi: 'ϕ', varphi: 'φ', psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ',
  Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
  R: 'ℝ', N: 'ℕ', C: 'ℂ', Z: 'ℤ', Q: 'ℚ', partial: '∂', varnothing: '∅', nabla: '∇', infty: '∞', emptyset: '∅',
  forall: '∀', exists: '∃', dots: '…', ldots: '…', cdots: '⋯'
};
const RELACIONES = {
  in: '∈', notin: '∉', subset: '⊂', supset: '⊃', subseteq: '⊆', leq: '≤', le: '≤', geq: '≥', ge: '≥',
  neq: '≠', ne: '≠', to: '→', rightarrow: '→', leftarrow: '←', mapsto: '↦', Rightarrow: '⇒',
  Leftrightarrow: '⇔', iff: '⇔', perp: '⊥', approx: '≈', cong: '≅', equiv: '≡'
};
const OPERADORES = { cdot: '·', times: '×', circ: '∘', cap: '∩', cup: '∪', pm: '±' };
const NOMBRES = ['grad', 'lim', 'max', 'min', 'sup', 'inf', 'det', 'cos', 'sin', 'sen', 'log', 'exp'];
const ACENTOS = { lim: 'lím', max: 'máx', min: 'mín', inf: 'ínf' };
const GRANDES = { bigcup: '∪', bigcap: '∩', prod: '∏' };
const ESPACIOS = { ',': 1, ':': 2, ';': 3, ' ': 3, quad: 5, qquad: 6 };

const escapar = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* Espacio entre dos átomos vecinos, con las reglas de TeX (0 nada, 1 fino, 2 medio, 3 grueso) */
const AIRE = {
  ord: { op: 1, bin: 2, rel: 3 }, op: { ord: 1, op: 1, rel: 3 },
  bin: { ord: 2, op: 2, abre: 2 }, rel: { ord: 3, op: 3, abre: 3, texto: 3 },
  abre: {}, cierra: { op: 1, bin: 2, rel: 3 },
  punto: { ord: 1, op: 1, rel: 1, abre: 1, cierra: 1, punto: 1 }
};

function formula(tex, bloque) {
  const fichas = tex.match(/\\[a-zA-Z]+|\\[\s\S]|[\s\S]/g) || [];
  let i = 0;
  const saltar = () => { while (i < fichas.length && /^\s$/.test(fichas[i])) i++; };

  // un argumento: {...} o un solo símbolo
  function argumento(menor) {
    saltar();
    if (fichas[i] === '{') { i++; const r = lista('}', menor); i++; return r; }
    return componer([atomo(menor)], menor);
  }
  function textoLiteral() { // \text{...}
    saltar(); let s = ''; i++;
    while (fichas[i] !== '}') s += fichas[i++];
    i++; return s;
  }

  function atomo(menor) {
    const f = fichas[i++];
    if (f === '{') { const h = lista('}', menor); i++; return { t: 'ord', h }; }
    if (f[0] !== '\\') {
      if (/[a-zA-Z0-9.\/!]/.test(f)) return { t: 'ord', h: f };
      if ('([' .includes(f)) return { t: 'abre', h: f };
      if (')]'.includes(f)) return { t: 'cierra', h: f };
      if ('=<>'.includes(f)) return { t: 'rel', h: escapar(f) };
      if (f === ':') return { t: 'rel', h: ':' };
      if (f === '+') return { t: 'bin', h: '+' };
      if (f === '-') return { t: 'bin', h: '−' };
      if (',;'.includes(f)) return { t: 'punto', h: f };
      if (f === '|') return { t: 'ord', h: '|' };
      if (f === "'") return { t: 'prima', h: '′' };
      return { t: 'ord', h: escapar(f) };
    }
    const c = f.slice(1);
    if (c === '{') return { t: 'abre', h: '{' };
    if (c === '}') return { t: 'cierra', h: '}' };
    if (c in ESPACIOS) return { t: 'espacio', n: ESPACIOS[c], h: '' };
    if (c in SIGNOS) return { t: 'ord', h: SIGNOS[c] };
    if (c in RELACIONES) return { t: 'rel', h: RELACIONES[c] };
    if (c in OPERADORES) return { t: 'bin', h: OPERADORES[c] };
    if (c === 'langle') return { t: 'abre', h: '⟨' };
    if (c === 'rangle') return { t: 'cierra', h: '⟩' };
    if (c === 'not') { atomo(menor); return { t: 'rel', h: '⇏' }; }
    if (c === 'colon') return { t: 'punto', h: ':<i class="e2"></i>' };
    if (c === 'limits') return { t: 'nada', h: '' };
    if (c === 'text') return { t: 'texto', h: escapar(textoLiteral()) };
    if (c === 'mathcal') { const h = argumento(menor); return { t: 'ord', h: h === 'L' ? 'ℒ' : h }; }
    if (c === 'overline') return { t: 'ord', h: `<span class="raya">${argumento(menor)}</span>` };
    if (/^[dt]?frac$/.test(c)) {
      const a = argumento(false), b = argumento(false);
      return { t: 'ord', h: `<span class="fr"><span>${a}</span><span>${b}</span></span>` };
    }
    if (c === 'sum') return { t: 'op', h: '\uE000', limites: 'sum' };
    if (c === 'int') return { t: 'op', h: '<span class="integral">\uE001</span>', lado: true };
    if (c in GRANDES) return { t: 'op', h: `<span class="grande">${GRANDES[c]}</span>`, limites: 'sum' };
    if (c === 'sqrt') return { t: 'ord', h: `<span class="raiz"><svg viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 62L2.5 56L5.5 97L10 2"/></svg><span>${argumento(menor)}</span></span>` };
    if (NOMBRES.includes(c)) return { t: 'op', h: ACENTOS[c] || c, limites: ['lim', 'max', 'min', 'sup', 'inf'].includes(c) && 'lim' };
    if (c === 'left') {
      const abre = fichas[i++], dentro = lista('\\right', false); i++;
      const cierra = fichas[i++];
      const lado = (s, k) => `<svg class="${k}" viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true"><path d="${
        s === '(' ? 'M9 2Q-3 48 9 98' : s === ')' ? 'M1 2Q13 48 1 98' : s === '|' ? 'M5 0L5 100' : s === '[' ? 'M9 2L2 3L2 97L9 98' : 'M1 2L8 3L8 97L1 98'}"/></svg>`;
      return { t: 'ord', h: `<span class="alto">${lado(abre, 'izq')}${dentro}${lado(cierra, 'der')}</span>` };
    }
    return { t: 'ord', h: `<span class="desconocido">${escapar(f)}</span>` };
  }

  // sub y superíndices que siguen a un átomo
  function indices(a) {
    let sub, sup;
    for (;;) {
      saltar();
      if (fichas[i] === '\\limits') { i++; continue; }
      if (fichas[i] === '_') { i++; sub = argumento(true); }
      else if (fichas[i] === '^') { i++; sup = argumento(true); }
      else break;
    }
    if (sub === undefined && sup === undefined) return a;
    if (a.limites === 'sum') a.h = `<span class="suma"><span>${sup || ''}</span><span>${a.h}</span><span>${sub || ''}</span></span>`;
    else if (a.limites === 'lim') a.h = `<span class="lim"><span>${a.h}</span><span>${sub}</span></span>`;
    else if (sub !== undefined && sup !== undefined) a.h += `<span class="dos${a.lado ? ' lado' : ''}"><span>${sup}</span><span>${sub}</span></span>`;
    else a.h += sub !== undefined ? `<sub>${sub}</sub>` : `<sup>${sup}</sup>`;
    return a;
  }

  function lista(fin, menor) {
    const as = [];
    for (saltar(); i < fichas.length && fichas[i] !== fin; saltar()) {
      const a = indices(atomo(menor));
      if (a.t === 'nada') continue;
      if (a.t === 'prima') { if (as.length) as[as.length - 1].h += a.h; else as.push({ t: 'ord', h: a.h }); continue; }
      as.push(a);
    }
    return componer(as, menor);
  }

  function componer(as, menor) {
    // un + o − sin nada a la izquierda es un signo, no una operación
    as.forEach((a, k) => {
      const p = as[k - 1];
      if (a.t === 'bin' && (!p || ['bin', 'op', 'rel', 'abre', 'punto', 'espacio', 'texto'].includes(p.t))) a.t = 'ord';
    });
    let h = '', nivel = 0;
    const cortes = bloque && !menor; // en fórmulas centradas se puede bajar de línea antes de = o +
    let trozo = '', fijo = false; // lo que sigue a un espacio grande ("con lim…", "i = 1,…,m") va junto
    const cerrarTrozo = () => { if (trozo) h += cortes ? `<span class="trozo">${trozo}</span><wbr>` : trozo; trozo = ''; };
    as.forEach((a, k) => {
      const p = as[k - 1];
      if (a.t === 'espacio' && a.n < 5) { trozo += `<i class="e${a.n}"></i>`; return; }
      if (a.t === 'espacio' && fijo) { trozo += `<span class="e${a.n}"> </span>`; return; }
      if (a.t === 'espacio') { cerrarTrozo(); h += `<span class="e${a.n}"> </span>`; fijo = true; return; }
      let n = p && AIRE[p.t] && AIRE[p.t][a.t] || 0;
      if (menor && n > 1 || p && p.h === '|' && a.t === 'op') n = 0;
      if (cortes && !nivel && !fijo && (a.t === 'rel' && a.h !== ':' || a.t === 'bin' && '+−'.includes(a.h))) cerrarTrozo();
      if (a.t === 'abre') nivel++;
      if (a.t === 'cierra') nivel--;
      trozo += (n ? `<i class="e${n}"></i>` : '') + a.h;
    });
    cerrarTrozo();
    return h;
  }

  return lista(null, false);
}

/* Texto con fórmulas, listas y saltos de línea */
export function componerTexto(tex) {
  const trozos = [];
  const guardar = h => `\u0001${trozos.push(h) - 1}\u0001`;
  let t = tex
    .replace(/\\\[([\s\S]*?)\\\]/g, (_, m) => guardar(`<span class="bloque" role="math" aria-label="${escapar(m.trim()).replace(/"/g, '&quot;')}">${formula(m, true)}</span>`))
    // la coma o el punto que sigue a una fórmula va pegado a ella
    .replace(/\$([\s\S]*?)\$((?:-ésima|[,.;:)])*)/g, (_, m, p) => guardar(`<span class="m"><span role="math" aria-label="${escapar(m).replace(/"/g, '&quot;')}">${formula(m, false)}</span>${p}</span>`));
  t = escapar(t).replace(/--/g, '–').replace(/\\\\\s*/g, '<br>').replace(/\\ /g, ' ')
    .replace(/\*([^*]+)\*/g, '<mark>$1</mark>'); // *término que se define*
  t = t.replace(/\\begin\{(enumerate|itemize)\}(?:\[label=(.*?)\])?([\s\S]*?)\\end\{\1\}/g, (_, tipo, rotulo, cuerpo) => {
    const letra = /alph/.test(rotulo || '');
    const filas = cuerpo.split('\\item').slice(1).map((x, k) =>
      `<li><b>${tipo === 'itemize' ? '–' : `(${letra ? 'abcdef'[k] : k + 1})`}</b><span>${x.trim()}</span></li>`);
    return `</p><ul>${filas.join('')}</ul><p>`;
  });
  return t.replace(/\u0001(\d+)\u0001/g, (_, k) => trozos[k]);
}
