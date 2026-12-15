/* =========================================================================
   js/app.js · o "motor" do app juntado (molde Caça-Bug)
   Cada ferramenta é uma TELA (telas/<id>.js) e não uma página separada:
   • o visual dela fica dentro de uma "sombra" (shadow DOM): o CSS de uma não
     estraga o de outra — é o "sobrenome" automático;
   • o código dela roda dentro de uma caixa (função), só quando a tela abre;
   • document.getElementById / querySelector dela procuram só na tela dela.
   Menu embaixo (igual ao Caça-Bug). Tema escuro/claro. Sem travar a rolagem.
   ========================================================================= */
(function () {
  'use strict';
  const T = window.SK_TELAS || [];
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const montadas = new Map();
  const libs = new Set();
  const lerPref = (k, p) => { try { const v = localStorage.getItem('junto:' + k); return v == null ? p : JSON.parse(v); } catch (e) { return p; } };
  const pref = (k, v) => { try { localStorage.setItem('junto:' + k, JSON.stringify(v)); } catch (e) {} };

  function carregarLib(src) {
    if (libs.has(src)) return Promise.resolve(); libs.add(src);
    return new Promise((ok) => { const s = document.createElement('script'); s.src = src; s.onload = s.onerror = () => ok(); document.head.appendChild(s); });
  }
  // o "document" que a ferramenta enxerga: procura só dentro da tela dela
  function documentoDa(raiz, corpo) {
    const D = document;
    const fila = [];
    const doc = new Proxy(D, {
      get(t, k) {
        if (k === 'getElementById') return (id) => raiz.getElementById(id);
        if (k === 'querySelector') return (s) => corpo.querySelector(s) || (/^(html|body|head)\b/.test(s) ? corpo : null);
        if (k === 'querySelectorAll') return (s) => corpo.querySelectorAll(s);
        if (k === 'getElementsByClassName') return (c) => corpo.getElementsByClassName(c);
        if (k === 'getElementsByTagName') return (n) => /^body$/i.test(n) ? [corpo] : corpo.getElementsByTagName(n);
        if (k === 'getElementsByName') return (n) => corpo.querySelectorAll('[name="' + n + '"]');
        if (k === 'body' || k === 'documentElement') return corpo;
        if (k === 'readyState') return 'complete';
        if (k === 'title') return '';
        if (k === 'addEventListener') return (ev, f, o) => { if (ev === 'DOMContentLoaded' || ev === 'readystatechange') fila.push(f); else D.addEventListener(ev, f, o); };
        const v = D[k]; return typeof v === 'function' ? v.bind(D) : v;
      },
      set(t, k, v) { if (k === 'title') return true; if (k === 'onreadystatechange' || k === 'onDOMContentLoaded') { if (typeof v === 'function') fila.push(v); return true; } D[k] = v; return true; }
    });
    return { doc, fila };
  }
  function janelaDa(fila) {
    return new Proxy(window, {
      get(t, k) {
        if (k === 'addEventListener') return (ev, f, o) => { if (ev === 'load' || ev === 'DOMContentLoaded') fila.push(f); else window.addEventListener(ev, f, o); };
        const v = window[k]; return typeof v === 'function' && !/^[A-Z]/.test(String(k)) ? v.bind(window) : v;
      },
      set(t, k, v) { if (k === 'onload' && typeof v === 'function') { fila.push(v); return true; } window[k] = v; return true; }
    });
  }
  async function montar(t, host) {
    host.innerHTML = '';
    const raiz = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    raiz.innerHTML = '<style>:host{display:block;min-height:100%}.tela-raiz{min-height:100%}' + (t.css || '') + '</style><div class="tela-raiz">' + (t.html || '') + '</div>';
    const corpo = raiz.querySelector('.tela-raiz');
    // depois de um "await", o navegador apaga o e.target de quem está na sombra: aqui ele fica guardado
    ['change', 'input', 'click', 'submit', 'drop', 'dragover', 'keydown', 'keyup', 'paste', 'focusout'].forEach((tp) => raiz.addEventListener(tp, (ev) => { try { Object.defineProperty(ev, 'target', { value: ev.target, configurable: true }); } catch (e) {} }, true));
    for (const src of t.libs || []) await carregarLib(src);
    const { doc, fila } = documentoDa(raiz, corpo);
    const win = janelaDa(fila);
    try { if (typeof t.rodar === 'function') t.rodar(doc, win, corpo); }
    catch (e) { corpo.insertAdjacentHTML('afterbegin', '<div style="background:#7f1d1d;color:#fff;padding:8px;border-radius:8px;margin:6px">⚠ Erro nesta tela: ' + esc(e.message) + '</div>'); console.error(t.id, e); }
    for (const f of fila) { try { f.call(win, new Event('load')); } catch (e) { console.error(t.id, e); } }
    // os onclick="fn()" do HTML procuram a função no window: a caixa já pôs lá
    return raiz;
  }
  function abrir(id) {
    const t = T.find((x) => x.id === id) || T[0]; if (!t) return;
    pref('ultima', t.id);
    document.querySelectorAll('#abas button').forEach((b) => b.classList.toggle('ativa', b.dataset.id === t.id || (b.dataset.id === '*' && !visiveis().some((v) => v.id === t.id))));
    $('#titulo').textContent = (t.icone || '🧰') + ' ' + t.nome;
    $('#lista').hidden = true;
    montadas.forEach((h, k) => { h.hidden = k !== t.id; });
    if (!montadas.has(t.id)) { const h = document.createElement('div'); h.className = 'tela-host'; $('#telas').appendChild(h); montadas.set(t.id, h); montar(t, h); }
    $('#corpo').scrollTop = 0;
  }
  const visiveis = () => T.slice(0, T.length > 5 ? 4 : 5);
  function lista() {
    montadas.forEach((h) => { h.hidden = true; });
    $('#titulo').textContent = '☰ Todas as ferramentas';
    document.querySelectorAll('#abas button').forEach((b) => b.classList.toggle('ativa', b.dataset.id === '*'));
    const L = $('#lista'); L.hidden = false;
    L.innerHTML = '<input id="busca" type="search" placeholder="🔍 Procurar" class="busca">' + T.map((t) => '<button class="card item" data-id="' + esc(t.id) + '"><b>' + esc((t.icone || '🧰') + ' ' + t.nome) + '</b><span class="muted small">' + esc(t.desc || '') + '</span></button>').join('');
    L.querySelector('#busca').oninput = (e) => { const q = e.target.value.toLowerCase(); L.querySelectorAll('.item').forEach((i) => { i.hidden = q && !i.textContent.toLowerCase().includes(q); }); };
  }
  function iniciar() {
    document.title = window.SK_APP_NOME || 'Meu app';
    $('#logo').textContent = '🧰 ' + (window.SK_APP_NOME || 'Meu app');
    const ab = $('#abas');
    ab.innerHTML = visiveis().map((t) => '<button data-id="' + esc(t.id) + '"><b>' + esc(t.icone || '🧰') + '</b><span>' + esc(String(t.nome).slice(0, 12)) + '</span></button>').join('') + (T.length > 5 ? '<button data-id="*"><b>☰</b><span>Todas</span></button>' : '');
    ab.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; b.dataset.id === '*' ? lista() : abrir(b.dataset.id); };
    $('#lista').onclick = (e) => { const b = e.target.closest('.item'); if (b) abrir(b.dataset.id); };
    $('#tema').onclick = () => { const n = document.documentElement.dataset.tema === 'claro' ? 'escuro' : 'claro'; document.documentElement.dataset.tema = n; pref('tema', n); };
    document.documentElement.dataset.tema = lerPref('tema', 'escuro');
    const u = lerPref('ultima', ''); if (T.length) abrir(T.some((t) => t.id === u) ? u : T[0].id); else lista();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  window.SK_APP = { abrir, lista };
})();
