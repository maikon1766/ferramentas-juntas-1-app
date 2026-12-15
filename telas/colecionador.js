/* tela: Colecionador — veio de ferramentas/colecionador.js
   Para mudar o VISUAL desta tela: css. O CONTEÚDO: html. O que ela FAZ: dentro de rodar(). */
(window.SK_TELAS = window.SK_TELAS || []).push({ id: "colecionador", nome: "Colecionador", icone: "📜", desc: "",
  libs: [],
  css: "\n:host{--bg:#0d1117;--bg2:#161b22;--tx:#e6edf3;--mu:#8b949e;--ln:#30363d;--ac:#2f81f7;--ok:#3fb950;--er:#f85149}\n@media (prefers-color-scheme: light){:host:not([data-theme=\"dark\"]){--bg:#fff;--bg2:#f6f8fa;--tx:#1f2328;--mu:#656d76;--ln:#d0d7de;--ac:#0969da;--ok:#1a7f37;--er:#cf222e}}\n:host[data-theme=\"light\"]{--bg:#fff;--bg2:#f6f8fa;--tx:#1f2328;--mu:#656d76;--ln:#d0d7de;--ac:#0969da;--ok:#1a7f37;--er:#cf222e}\n.tela-raiz,.tela-raiz{overscroll-behavior:none}\n.tela-raiz{margin:0;background:var(--bg);color:var(--tx);font:16px/1.45 system-ui,sans-serif}\nmain{max-width:760px;margin:0 auto;padding:12px 16px 60px}\nh1{font-size:20px;margin:6px 0}\n.cx{background:var(--bg2);border:1px solid var(--ln);border-radius:12px;padding:12px;margin:10px 0}\nbutton,.bt{background:var(--bg);color:var(--tx);border:1px solid var(--ln);border-radius:9px;padding:9px 12px;font-size:15px;cursor:pointer}\nbutton.pri{background:var(--ac);border-color:var(--ac);color:#fff}\n.lin{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0}\ntextarea{width:100%;box-sizing:border-box;min-height:130px;background:var(--bg);color:var(--tx);border:1px solid var(--ln);border-radius:9px;padding:8px;font:13px/1.4 ui-monospace,monospace}\n.it{border:1px solid var(--ln);border-radius:10px;padding:10px;margin:8px 0;background:var(--bg)}\n.it b{overflow-wrap:anywhere}.mu{color:var(--mu);font-size:13px}\npre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;max-height:45vh;overflow:auto;background:var(--bg2);padding:8px;border-radius:8px}\n#msg{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);background:var(--bg2);border:1px solid var(--ln);border-radius:10px;padding:10px 14px;max-width:90vw;display:none;z-index:9}\ncode{background:var(--bg);padding:1px 4px;border-radius:4px}\n\n",
  html: "<main>\n<div class=\"lin\"><h1 style=\"flex:1\">📜 Colecionador de Receitas</h1><button id=\"tema\" title=\"Claro / escuro\">🌓</button></div>\n<p class=\"mu\">Junte aqui os scripts que as IAs fazem (Claude da Monica, Gemini, AI Studio…). Ele entende o JSON \"torto\", os blocos <code>```python</code> e os arquivos .py/.sh. Depois baixe o pacote e leve para o <b>AI Studio → 📜 Receitas → ⬆ Trazer</b>, que roda no PC ou no Termux.</p>\n\n<div class=\"cx\"><b>➕ Trazer receitas</b>\n<textarea id=\"cola\" placeholder=\"Cole aqui o que a IA mandou: o JSON, o texto com ```python …```, ou só o script\"></textarea>\n<div class=\"lin\"><button class=\"pri\" id=\"lerCola\">⬆ Trazer o que colei</button><label class=\"bt\">📂 Arquivos<input id=\"arqs\" type=\"file\" multiple=\"\" accept=\".json,.py,.sh,.js,.bat,.ps1,.txt,.md\" hidden=\"\"></label></div>\n<div id=\"res\" class=\"mu\"></div></div>\n\n<div class=\"cx\"><div class=\"lin\"><b style=\"flex:1\">📁 Minhas receitas (<span id=\"qt\">0</span>)</b><input id=\"busca\" placeholder=\"🔍 procurar\" style=\"flex:1;min-width:120px;padding:8px;border-radius:9px;border:1px solid var(--ln);background:var(--bg);color:var(--tx);font-size:16px\"></div>\n<div class=\"lin\"><button class=\"pri\" id=\"expJson\">⬇ Pacote para o AI Studio (.json)</button><button id=\"expZip\">🗜 Todas como arquivos (.zip)</button><button id=\"marcarTodas\">☑ Marcar todas</button></div>\n<p class=\"mu\" id=\"selInfo\">Sem nada marcado, o pacote leva todas.</p>\n<div id=\"lista\"></div></div>\n\n<div class=\"cx\"><details><summary><b>💡 Pedido pronto para a IA fazer no formato certo</b></summary>\n<p class=\"mu\">Copie, troque o que está entre [ ] e mande no Claude da Monica (ou em qualquer IA). O que ela responder, cole aqui em cima.</p>\n<pre id=\"pedido\"></pre><div class=\"lin\"><button id=\"copPedido\">📋 Copiar o pedido</button></div></details></div>\n\n<div class=\"cx\"><details><summary><b>❓ Como é uma receita (o formato)</b></summary>\n<p>Uma receita é só um <b>script</b> (Python, bash…) com um <b>nome</b>. O pacote do AI Studio é um arquivo <code>.json</code> com uma lista assim:</p>\n<pre>[\n  {\n    \"nome\": \"Limpar temporários\",\n    \"tipo\": \"py\",\n    \"desc\": \"Apaga os arquivos temporários do Windows\",\n    \"code\": \"# arquivo: limpar_temp.py\\nimport os\\nprint('ok')\"\n  }\n]</pre>\n<p class=\"mu\">\"tipo\" pode ser py, sh, js, bat ou ps1. Dentro de \"code\" cada quebra de linha vira <code>\\n</code>. Por isso, quando a IA escreve o JSON na mão, ele costuma vir quebrado. Aqui esse problema é consertado sozinho.</p></details></div>\n</main><div id=\"msg\"></div>\n\n\n\n\n",
  rodar: function (document, window, corpo) {
/* =========================================================================
   receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar
   Aceita: o .json do AI Studio · JSON "torto" da Monica/Claude (com ```json,
   comentários, vírgula sobrando, aspas curvas, {"receitas":[…]}, "script"/
   "codigo"/"content" no lugar de "code") · texto com vários ```python ··· ```
   · arquivo .py / .sh / .js / .bat / .ps1 / .txt / .md solto.
   SKReceitasLer(texto, nomeDoArquivo) → [{ nome, tipo, code, desc }]
   SKReceitasJuntar(listaVelha, novas) → { lista, novas: n, repetidas: n }
   ========================================================================= */
(function (G) {
  'use strict';
  const EXT = { py: 'py', sh: 'sh', bash: 'sh', js: 'js', mjs: 'js', cjs: 'js', bat: 'bat', cmd: 'bat', ps1: 'ps1' };
  const LANG = [[/^(python|py|python3)$/i, 'py'], [/^(bash|sh|shell|zsh|termux)$/i, 'sh'], [/^(js|javascript|node|nodejs|mjs|cjs)$/i, 'js'], [/^(bat|batch|cmd)$/i, 'bat'], [/^(powershell|ps1|ps|pwsh)$/i, 'ps1']];
  function tipo(lang, code, nome) {
    const e = (/\.([a-z0-9]+)$/i.exec(nome || '') || [])[1]; if (e && EXT[e.toLowerCase()]) return EXT[e.toLowerCase()];
    for (const [r, t] of LANG) if (r.test(String(lang || '').trim())) return t;
    const c = String(code || '');
    if (/^\s*#!.*python/.test(c) || /^\s*(import |from \w+ import |def \w+\(|print\()/m.test(c)) return 'py';
    if (/^\s*#!.*(ba)?sh/.test(c) || /^\s*(pkg |apt |cd |echo |ls |mkdir )/m.test(c)) return 'sh';
    if (/^\s*@echo off/im.test(c)) return 'bat';
    if (/\brequire\(|console\.log|const \w+ =/.test(c)) return 'js';
    return 'py';
  }
  function nomeDe(code, sug) {
    const m = /^\s*(?:\/\/|#|::|rem|<!--|\/\*|--)\s*(?:arquivo|file|nome)\s*:\s*([^\s*>]+)/im.exec(code || '');
    if (m) return m[1].split(/[\\/]/).pop().replace(/\.[a-z0-9]{1,4}$/i, '').replace(/_/g, ' ');
    const d = /^\s*(?:"""|''')\s*([^\n"']{3,70})/.exec(code || '') || /^\s*#(?!!)\s*([^\n=\-#][^\n]{2,70})/m.exec(code || '');
    if (d) return d[1].trim();
    return sug || 'Receita';
  }
  // JSON "torto" → JSON certo
  function consertaJSON(t) {
    let s = String(t).replace(/^﻿/, '').replace(/[“”„]/g, '"').replace(/[‘’]/g, "'");
    const f = /```(?:json|javascript|js)?\s*\n([\s\S]*?)```/i.exec(s); if (f) s = f[1];
    const a = s.search(/[\[{]/); if (a > 0) s = s.slice(a);
    const fim = Math.max(s.lastIndexOf(']'), s.lastIndexOf('}')); if (fim > 0) s = s.slice(0, fim + 1);
    try { return JSON.parse(s); } catch (e) {}
    // tira comentários fora de strings e vírgula sobrando
    let o = '', q = false, i = 0;
    while (i < s.length) {
      const c = s[i];
      if (q) { o += c; if (c === '\\') { o += s[i + 1] || ''; i += 2; continue; } if (c === '"') q = false; if (c === '\n') o = o.slice(0, -1) + '\\n'; i++; continue; }
      if (c === '"') { q = true; o += c; i++; continue; }
      if (c === '/' && s[i + 1] === '/') { while (i < s.length && s[i] !== '\n') i++; continue; }
      if (c === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); i = e < 0 ? s.length : e + 2; continue; }
      o += c; i++;
    }
    o = o.replace(/,\s*([\]}])/g, '$1');
    return JSON.parse(o);
  }
  const CAMPOS_CODE = ['code', 'codigo', 'código', 'script', 'conteudo', 'conteúdo', 'content', 'source', 'fonte', 'py', 'python', 'texto'];
  const CAMPOS_NOME = ['nome', 'name', 'titulo', 'título', 'title', 'id', 'arquivo', 'file', 'filename'];
  function deObjeto(o) {
    if (!o || typeof o !== 'object') return null;
    let code = null; for (const k of CAMPOS_CODE) if (typeof o[k] === 'string' && o[k].trim()) { code = o[k]; break; }
    if (code == null && Array.isArray(o.linhas)) code = o.linhas.join('\n');
    if (code == null) return null;
    let nome = ''; for (const k of CAMPOS_NOME) if (typeof o[k] === 'string' && o[k].trim()) { nome = o[k]; break; }
    const arq = o.arquivo || o.file || o.filename || '';
    nome = String(nome).replace(/^pr-/, '').replace(/\.[a-z0-9]{1,4}$/i, '').replace(/_/g, ' ').trim() || nomeDe(code);
    return { nome, tipo: (o.tipo && /^(py|sh|js|bat|ps1)$/.test(o.tipo)) ? o.tipo : tipo(o.linguagem || o.lang || o.language, code, arq), code: String(code).replace(/\r\n?/g, '\n'), desc: String(o.desc || o.descricao || o.descrição || o.description || '').slice(0, 300) };
  }
  function deJSON(j) {
    const out = [];
    const anda = (x) => {
      if (Array.isArray(x)) return x.forEach(anda);
      if (!x || typeof x !== 'object') return;
      const r = deObjeto(x); if (r) return out.push(r);
      // {"receitas":[…]} ou {"nome.py":"código", …}
      let achou = false;
      for (const [k, v] of Object.entries(x)) {
        if (v && typeof v === 'object') { achou = true; anda(v); }
        else if (typeof v === 'string' && /\.(py|sh|js|bat|ps1)$/i.test(k) && v.includes('\n')) { achou = true; out.push({ nome: k.replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' '), tipo: tipo('', v, k), code: v, desc: '' }); }
      }
      return achou;
    };
    anda(j);
    return out;
  }
  function deBlocos(t) {
    const out = []; const re = /```([\w+\-]*)[^\n]*\n([\s\S]*?)```/g; let m;
    while ((m = re.exec(t))) {
      const lang = m[1] || '', code = m[2].replace(/\s+$/, '');
      if (!code.trim() || /^(json|html|css|md|markdown|text|txt)$/i.test(lang)) continue;
      // nome: "# arquivo:" ou o título logo antes do bloco (## Nome / **Nome**)
      const antes = t.slice(Math.max(0, m.index - 300), m.index).split('\n').map((l) => l.trim()).filter(Boolean).pop() || '';
      const titulo = (/^(?:#{1,4}\s*|\*\*|\d+[.)]\s*)(.{3,70}?)(?:\*\*|:)?$/.exec(antes) || [])[1];
      out.push({ nome: nomeDe(code, titulo ? titulo.replace(/[*`#]/g, '').trim() : ''), tipo: tipo(lang, code), code, desc: '' });
    }
    return out;
  }
  function ler(texto, nomeArq) {
    const t = String(texto || ''), n = String(nomeArq || '');
    const e = (/\.([a-z0-9]+)$/i.exec(n) || [])[1] || '';
    if (EXT[e.toLowerCase()]) return [{ nome: nomeDe(t, n.replace(/\.[^.]+$/, '').replace(/_/g, ' ')), tipo: EXT[e.toLowerCase()], code: t.replace(/\r\n?/g, '\n'), desc: '' }];
    if (/^\s*[\[{]/.test(t) || /\.json$/i.test(n) || /```json/i.test(t)) { try { const r = deJSON(consertaJSON(t)); if (r.length) return r; } catch (er) { if (/\.json$/i.test(n) && !/```/.test(t)) throw new Error('o JSON está quebrado (' + er.message + ')'); } }
    const b = deBlocos(t); if (b.length) return b;
    if (/^\s*(import |from \w+ import |#!|def |@echo off)/m.test(t)) return [{ nome: nomeDe(t, n.replace(/\.[^.]+$/, '') || 'Receita'), tipo: tipo('', t, n), code: t, desc: '' }];
    return [];
  }
  const limpo = (c) => String(c).replace(/\r\n?/g, '\n').replace(/[ \t]+$/gm, '').trim();
  function juntar(velha, novas) {
    const lista = (velha || []).slice(); let n = 0, rep = 0;
    for (const r of novas) {
      if (lista.some((x) => limpo(x.code) === limpo(r.code))) { rep++; continue; }
      let nome = r.nome, k = 2; while (lista.some((x) => x.nome === nome)) nome = r.nome + ' (' + (k++) + ')';
      lista.push({ id: 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nome, tipo: r.tipo, code: r.code, desc: r.desc || '', quando: new Date().toISOString() }); n++;
    }
    return { lista, novas: n, repetidas: rep };
  }
  G.SKReceitasLer = ler; G.SKReceitasJuntar = juntar;
})(typeof window !== 'undefined' ? window : self);

;
/* zip simples (sem compressão), feito aqui — não precisa de internet */
(function (G) {
  const T = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; }
  const crc = (u) => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = T[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  G.zipSimples = function (ents) {
    const te = new TextEncoder(), partes = [], central = []; let off = 0;
    for (const e of ents) {
      const nome = te.encode(e.name), dado = typeof e.data === 'string' ? te.encode(e.data) : e.data, c = crc(dado);
      const h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(12, 0x21, true); h.setUint32(14, c, true); h.setUint32(18, dado.length, true); h.setUint32(22, dado.length, true); h.setUint16(26, nome.length, true);
      partes.push(new Uint8Array(h.buffer), nome, dado);
      const d = new DataView(new ArrayBuffer(46)); d.setUint32(0, 0x02014b50, true); d.setUint16(4, 20, true); d.setUint16(6, 20, true); d.setUint16(8, 0x0800, true); d.setUint16(14, 0x21, true); d.setUint32(16, c, true); d.setUint32(20, dado.length, true); d.setUint32(24, dado.length, true); d.setUint16(28, nome.length, true); d.setUint32(42, off, true);
      central.push(new Uint8Array(d.buffer), nome); off += 30 + nome.length + dado.length;
    }
    const tamC = central.reduce((s, x) => s + x.length, 0);
    const f = new DataView(new ArrayBuffer(22)); f.setUint32(0, 0x06054b50, true); f.setUint16(8, ents.length, true); f.setUint16(10, ents.length, true); f.setUint32(12, tamC, true); f.setUint32(16, off, true);
    return new Blob([...partes, ...central, new Uint8Array(f.buffer)], { type: 'application/zip' });
  };
})(window);

;
(function () {
  'use strict';
  const K = 'sk:colecionador-receitas', $ = (i) => document.getElementById(i);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let lista = [], marc = new Set(), abertas = new Set();
  try { lista = JSON.parse(localStorage.getItem(K) || '[]'); if (!Array.isArray(lista)) lista = []; } catch (e) { lista = []; }
  const gravar = () => { try { localStorage.setItem(K, JSON.stringify(lista)); } catch (e) { aviso('⚠ Não coube na memória do navegador. Baixe o pacote para não perder.'); } };
  let tm; const aviso = (t) => { const m = $('msg'); m.textContent = t; m.style.display = 'block'; clearTimeout(tm); tm = setTimeout(() => (m.style.display = 'none'), 4200); };
  try { const t = localStorage.getItem('sk:tema'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
  $('tema').onclick = () => { const r = document.documentElement, n = r.dataset.theme === 'light' ? 'dark' : 'light'; r.dataset.theme = n; try { localStorage.setItem('sk:tema', n); } catch (e) {} };
  const EXT = { py: '.py', sh: '.sh', js: '.js', bat: '.bat', ps1: '.ps1' }, NOME_T = { py: 'Python', sh: 'bash', js: 'Node', bat: '.bat', ps1: 'PowerShell' };
  const arqDe = (r) => (r.nome || 'receita').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w.-]+/g, '_').replace(/^_+|_+$/g, '').toLowerCase() + (EXT[r.tipo] || '.txt');
  function trazer(lotes) {
    let tudo = [], ruins = [];
    for (const [t, n] of lotes) { try { const r = SKReceitasLer(t, n); if (r.length) tudo = tudo.concat(r); else ruins.push(n || 'texto colado'); } catch (x) { ruins.push((n || 'texto colado') + ' (' + x.message + ')'); } }
    if (!tudo.length) { $('res').innerHTML = '❌ Não achei receita' + (ruins.length ? ' em: ' + esc(ruins.join(' · ')) : '') + '. Use o 💡 pedido pronto lá embaixo.'; return; }
    const j = SKReceitasJuntar(lista, tudo); lista = j.lista; gravar(); pintar();
    $('res').innerHTML = '✅ ' + j.novas + ' receita(s) nova(s)' + (j.repetidas ? ' · ' + j.repetidas + ' igual(is) já estava(m) aqui' : '') + (ruins.length ? '<br>⚠ Não li: ' + esc(ruins.join(' · ')) : '');
  }
  $('lerCola').onclick = () => { const t = $('cola').value; if (!t.trim()) return aviso('Cole alguma coisa primeiro.'); trazer([[t, '']]); $('cola').value = ''; };
  $('arqs').onchange = async (e) => { const fs = [...e.target.files]; const l = []; for (const f of fs) l.push([await f.text(), f.name]); e.target.value = ''; trazer(l); };
  $('busca').oninput = pintar;
  function pintar() {
    const q = $('busca').value.trim().toLowerCase();
    const vis = lista.filter((r) => !q || (r.nome + ' ' + (r.desc || '') + ' ' + r.code).toLowerCase().includes(q));
    $('qt').textContent = lista.length;
    $('selInfo').textContent = marc.size ? '☑ ' + marc.size + ' marcada(s): o pacote leva só essas.' : 'Sem nada marcado, o pacote leva todas.';
    $('lista').innerHTML = vis.length ? vis.map((r) => '<div class="it" data-id="' + esc(r.id) + '"><div class="lin"><input type="checkbox" data-a="marca"' + (marc.has(r.id) ? ' checked' : '') + ' style="width:20px;height:20px"><b style="flex:1">' + esc(r.nome) + '</b></div>' +
      '<div class="mu">' + esc(NOME_T[r.tipo] || r.tipo) + ' · ' + r.code.split('\n').length + ' linhas' + (r.desc ? ' · ' + esc(r.desc) : '') + '</div>' +
      '<div class="lin"><button data-a="ver">' + (abertas.has(r.id) ? '🙈 Esconder' : '👁 Ver') + '</button><button data-a="nome">✏ Nome</button><button data-a="copiar">📋</button><button data-a="baixar">⬇</button><button data-a="apagar">🗑</button></div>' +
      (abertas.has(r.id) ? '<pre>' + esc(r.code) + '</pre>' : '') + '</div>').join('') : '<p class="mu">' + (lista.length ? 'Nada com esse nome.' : 'Ainda não tem receita. Cole ou traga arquivos lá em cima.') + '</p>';
  }
  $('lista').onclick = async (e) => {
    const b = e.target.closest('[data-a]'); if (!b) return; const id = b.closest('.it').dataset.id, r = lista.find((x) => x.id === id); if (!r) return;
    const a = b.dataset.a;
    if (a === 'marca') { b.checked ? marc.add(id) : marc.delete(id); return pintar(); }
    if (a === 'ver') { abertas.has(id) ? abertas.delete(id) : abertas.add(id); return pintar(); }
    if (a === 'nome') { const n = prompt('Nome da receita:', r.nome); if (n && n.trim()) { r.nome = n.trim(); gravar(); pintar(); } return; }
    if (a === 'copiar') { try { await navigator.clipboard.writeText(r.code); aviso('📋 Código copiado.'); } catch (x) { aviso('Não deu para copiar aqui.'); } return; }
    if (a === 'baixar') return entregar(arqDe(r), new Blob([r.code], { type: 'text/plain' }));
    if (a === 'apagar' && confirm('Apagar a receita "' + r.nome + '"?\nNão dá para desfazer (se quiser, baixe antes).')) { lista = lista.filter((x) => x !== r); marc.delete(id); gravar(); pintar(); aviso('🗑 Apagada.'); }
  };
  $('marcarTodas').onclick = () => { if (marc.size === lista.length) marc.clear(); else lista.forEach((r) => marc.add(r.id)); pintar(); };
  const escolhidas = () => marc.size ? lista.filter((r) => marc.has(r.id)) : lista;
  async function entregar(nome, blob) {
    try { const f = new File([blob], nome, { type: blob.type || 'application/octet-stream' }); if (navigator.canShare && navigator.canShare({ files: [f] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) { if (confirm('📤 Enviar "' + nome + '" (Drive, WhatsApp, Arquivos…)?\nCancelar = baixar normal.')) { await navigator.share({ files: [f], title: nome }); return; } } } catch (x) { if (x && x.name === 'AbortError') return; }
    const u = URL.createObjectURL(blob), l = document.createElement('a'); l.href = u; l.download = nome; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
  }
  $('expJson').onclick = () => { const L = escolhidas(); if (!L.length) return aviso('Ainda não tem receita.'); entregar('receitas-ai-studio.json', new Blob([JSON.stringify(L.map((r) => ({ id: r.id, nome: r.nome, tipo: r.tipo, desc: r.desc || '', code: r.code, quando: r.quando })), null, 1)], { type: 'application/json' })); };
  $('expZip').onclick = () => { const L = escolhidas(); if (!L.length) return aviso('Ainda não tem receita.'); const usados = {}; const ent = L.map((r) => { let n = arqDe(r); if (usados[n]) n = n.replace(/(\.[a-z0-9]+)$/, '_' + (++usados[n]) + '$1'); else usados[n] = 1; return { name: 'receitas/' + n, data: r.code }; }); entregar('receitas.zip', zipSimples(ent)); };
  $('pedido').textContent = 'Faça [quantas] receitas (scripts) em Python que rodem sozinhas no [Windows / Termux do celular], para: [o que você quer — ex.: organizar a pasta Downloads por tipo; achar PDFs repetidos].\n\nResponda SÓ com um bloco ```json contendo uma lista. Cada item:\n{"nome": "nome curto em português", "tipo": "py", "desc": "o que faz, em uma frase", "code": "o script inteiro"}\n\nRegras do script: a 1ª linha é "# arquivo: nome_curto.py"; usa só a biblioteca padrão do Python; mostra mensagens em português; NUNCA apaga nada sem perguntar antes; no fim escreve "Pronto".';
  $('copPedido').onclick = async () => { try { await navigator.clipboard.writeText($('pedido').textContent); aviso('📋 Pedido copiado. Cole na IA.'); } catch (x) { aviso('Segure o texto e copie.'); } };
  pintar();
})();

;
  }
});
