/* tela: Limpa Projeto — veio de ferramentas/limpa-projeto.js
   Para mudar o VISUAL desta tela: css. O CONTEÚDO: html. O que ela FAZ: dentro de rodar(). */
(window.SK_TELAS = window.SK_TELAS || []).push({ id: "limpa-projeto", nome: "Limpa Projeto", icone: "🧽", desc: "",
  libs: ["https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"],
  css: "\n.tela-raiz,.tela-raiz{overscroll-behavior-y:none}\n:host{--bg:#0f1420;--card:#161d2e;--linha:#26304a;--txt:#e6ebf5;--muted:#93a0b8;--acc:#7c8cff;--bom:#4ade80;--meio:#fbbf24;--ruim:#f87171;--campo:#0b1019}\n@media (prefers-color-scheme:light){:host{--bg:#f3f5f9;--card:#fff;--linha:#d6dbe5;--txt:#1b2233;--muted:#5d6880;--acc:#4f5fe0;--bom:#15803d;--meio:#a16207;--ruim:#b91c1c;--campo:#f7f8fb}}\n*{box-sizing:border-box}.tela-raiz{margin:0;background:var(--bg);color:var(--txt);font:16px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}\nmain{max-width:820px;margin:0 auto;padding:14px 16px 60px}h1{font-size:21px;margin:4px 0}h2{font-size:16px;margin:0 0 6px}\n.card{background:var(--card);border:1px solid var(--linha);border-radius:12px;padding:12px;margin:12px 0;min-width:0}\n.mu{color:var(--muted);font-size:14px}.bom{color:var(--bom)}.meio{color:var(--meio)}.ruim{color:var(--ruim)}\n.bt{display:block;width:100%;padding:12px;margin:6px 0;border:0;border-radius:10px;background:var(--acc);color:#fff;font-size:16px;font-weight:600}\n.bt.b2{background:transparent;color:var(--txt);border:1px solid var(--linha);font-weight:500}.bt:disabled{opacity:.45}\n.lin{display:flex;gap:8px;flex-wrap:wrap}.lin>.bt{flex:1 1 150px}\n.f{display:flex;gap:8px;align-items:flex-start;padding:5px 0;border-top:1px solid var(--linha);font-size:13px;min-width:0}.f:first-child{border-top:0}\n.f input{width:18px;height:18px;flex:none;margin-top:1px}.f .p{flex:1;min-width:0;overflow-wrap:anywhere}\ndetails.g{border:1px solid var(--linha);border-radius:10px;margin:8px 0;background:var(--card)}details.g>summary{padding:10px;cursor:pointer}\ndetails.g .l{padding:0 10px 10px;max-height:60vh;overflow:auto}\n.tag{font-size:12px;border:1px solid var(--linha);border-radius:20px;padding:1px 8px;white-space:nowrap}\n\n",
  html: "\n<main>\n<h1>🧽 Limpa Projeto</h1>\n<p class=\"mu\">Ponha o projeto bagunçado (<b>.zip</b>, de qualquer tamanho, ou a pasta). Ele começa pelo <b>index.html</b>, segue quem chama quem (scripts, estilos, imports, imagens, nomes de arquivo no código) e separa: <b class=\"bom\">✅ o que o projeto usa</b>, <b class=\"meio\">❔ o que parece sobra</b> e <b class=\"ruim\">🗑 lixo</b>. Você confere e baixa um .zip limpo. <b>O original não é mexido.</b></p>\n<div class=\"card\">\n  <div class=\"lin\"><button class=\"bt\" id=\"bZip\">📦 Escolher o .zip</button><button class=\"bt b2\" id=\"bPasta\">📁 Escolher a pasta</button></div>\n  <input type=\"file\" id=\"iZip\" accept=\".zip,application/zip\" hidden=\"\"><input type=\"file\" id=\"iPasta\" webkitdirectory=\"\" multiple=\"\" hidden=\"\">\n  <p class=\"mu\" id=\"st\"></p>\n</div>\n<div id=\"res\" hidden=\"\">\n  <div class=\"card\" id=\"resumo\"></div>\n  <div id=\"grupos\"></div>\n  <div class=\"card\"><h2>📦 Baixar o projeto limpo</h2><p class=\"mu\">Vai tudo que está marcado ☑. Junto vai o <b>LIMPEZA.md</b> com a lista do que ficou de fora (para você achar no original se precisar).</p>\n    <input type=\"text\" id=\"nome\" style=\"width:100%;padding:9px;border-radius:8px;border:1px solid var(--linha);background:var(--campo);color:var(--txt);font-size:15px\">\n    <button class=\"bt\" id=\"bBaixar\">📦 Baixar o .zip limpo</button><p class=\"mu\" id=\"stB\"></p></div>\n</div>\n</main>\n\n\n\n\n",
  rodar: function (document, window, corpo) {

(function () {
  'use strict';
  const $ = (i) => document.getElementById(i);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (b) => b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(0) + ' KB' : (b / 1048576).toFixed(1) + ' MB';
  const pausa = () => new Promise((r) => setTimeout(r, 0));
  let FONTE = null, ITENS = [], raiz = '';
  async function indiceZip(file) {
    const n = Math.min(file.size, 65557 + 22);
    const tail = new DataView(await file.slice(file.size - n).arrayBuffer());
    let eo = -1; for (let i = tail.byteLength - 22; i >= 0; i--) if (tail.getUint32(i, true) === 0x06054b50) { eo = i; break; }
    if (eo < 0) throw new Error('não parece um .zip (não achei o índice no fim do arquivo)');
    let total = tail.getUint16(eo + 10, true), cdTam = tail.getUint32(eo + 12, true), cdOff = tail.getUint32(eo + 16, true);
    const u64 = (dv, o) => dv.getUint32(o, true) + dv.getUint32(o + 4, true) * 4294967296;
    if (cdOff === 0xffffffff || total === 0xffff || cdTam === 0xffffffff) { // ZIP64 (zips de vários GB)
      const loc = eo - 20; if (loc < 0 || tail.getUint32(loc, true) !== 0x07064b50) throw new Error('zip64 sem localizador');
      const z64off = u64(tail, loc + 8); const z = new DataView(await file.slice(z64off, z64off + 56).arrayBuffer());
      total = u64(z, 32); cdTam = u64(z, 40); cdOff = u64(z, 48);
    }
    const cd = new DataView(await file.slice(cdOff, cdOff + cdTam).arrayBuffer()); const dec = new TextDecoder('utf-8');
    const lista = []; let o = 0;
    while (o + 46 <= cd.byteLength && cd.getUint32(o, true) === 0x02014b50) {
      const met = cd.getUint16(o + 10, true), tm = cd.getUint16(o + 12, true), dt = cd.getUint16(o + 14, true);
      let cs = cd.getUint32(o + 20, true), us = cd.getUint32(o + 24, true); const nl = cd.getUint16(o + 28, true), el = cd.getUint16(o + 30, true), cl = cd.getUint16(o + 32, true); let lo = cd.getUint32(o + 42, true);
      const nome = dec.decode(new Uint8Array(cd.buffer, o + 46, nl));
      let x = o + 46 + nl; const xf = x + el;
      while (x + 4 <= xf) { const id = cd.getUint16(x, true), sz = cd.getUint16(x + 2, true); if (id === 1) { let k = x + 4; if (us === 0xffffffff) { us = u64(cd, k); k += 8; } if (cs === 0xffffffff) { cs = u64(cd, k); k += 8; } if (lo === 0xffffffff) { lo = u64(cd, k); } } x += 4 + sz; }
      const d = new Date(1980 + (dt >> 9), ((dt >> 5) & 15) - 1, dt & 31, tm >> 11, (tm >> 5) & 63).getTime();
      if (!nome.endsWith('/')) lista.push({ p: nome, t: us, d, e: { met, cs, lo } });
      o = xf + cl;
      if (lista.length % 5000 === 0) await pausa();
    }
    return lista;
  }
  async function bytesDe(it) {
    if (it.f) return new Uint8Array(await it.f.arrayBuffer());
    const f = FONTE, e = it.e; const h = new DataView(await f.slice(e.lo, e.lo + 30).arrayBuffer());
    const ini = e.lo + 30 + h.getUint16(26, true) + h.getUint16(28, true); const bl = f.slice(ini, ini + e.cs);
    if (e.met === 0) return new Uint8Array(await bl.arrayBuffer());
    if (e.met !== 8) throw new Error('compressão diferente (tipo ' + e.met + ')');
    if (!window.DecompressionStream) throw new Error('este navegador é antigo para abrir isso');
    return new Uint8Array(await new Response(bl.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
  }


  // ---------- regras ----------
  const LIXO = /(^|\/)(node_modules|\.git|\.cache|\.pythonlibs|\.upm|__pycache__|\.npm|\.venv|venv|site-packages|\.gradle|\.next|\.expo|__MACOSX|coverage|\.idea|\.vscode)(\/|$)|(^|\/)(\.DS_Store|Thumbs\.db|desktop\.ini)$|\.(log|tmp|bak|swp)$|~$/i;
  const TEXTO = /\.(html?|css|m?js|cjs|jsx|tsx?|json|webmanifest|md|txt|svg|xml|ya?ml|py|vue)$/i;
  const SEMPRE = /(^|\/)(package\.json|tsconfig\.json|vite\.config\.\w+|manifest\.json|[^/]*\.webmanifest|sw\.js|service-worker\.js|\.replit|replit\.nix|requirements\.txt|capacitor\.config\.\w+|LICENSE)$|(^|\/)\.github\/workflows\//i;
  const DOCS = /(^|\/)(readme|leia|leia-me|plano|manual|mapa|changelog|instru)[^/]*\.(md|txt)$|(^|\/)replit\.md$/i;
  const COPIA = /( \(\d+\)|[-_ ](copy|copia|cópia|old|velho|antigo|backup|bkp)\d*)(\.\w+)?$/i;

  // ---------- entrada ----------
  $('bZip').onclick = () => $('iZip').click();
  $('bPasta').onclick = () => $('iPasta').click();
  $('iZip').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; e.target.value = ''; st('⏳ Lendo a lista de ' + f.name + ' (' + fmt(f.size) + ')…');
    try { FONTE = f; const l = await indiceZip(f); $('nome').value = f.name.replace(/\.zip$/i, '') + '-limpo'; await analisar(l); } catch (x) { st('<span class="ruim">❌ ' + esc(x.message) + '</span>'); } };
  $('iPasta').onchange = async (e) => { const fs = e.target.files; if (!fs.length) return; e.target.value = ''; FONTE = null;
    const l = []; for (let i = 0; i < fs.length; i++) { const f = fs[i], p = f.webkitRelativePath || f.name; if (LIXO.test(p)) { l.push({ p, t: f.size, lixo: 1 }); continue; } l.push({ p, t: f.size, f }); if (i % 3000 === 0) await pausa(); }
    $('nome').value = ((fs[0].webkitRelativePath || 'projeto').split('/')[0]) + '-limpo'; await analisar(l); };
  function st(h) { $('st').innerHTML = h; }

  // ---------- análise: quem chama quem ----------
  async function analisar(lista) {
    raiz = lista.length > 1 && lista.every((x) => x.p.includes('/') && x.p.split('/')[0] === lista[0].p.split('/')[0]) ? lista[0].p.split('/')[0] + '/' : '';
    ITENS = lista.map((x) => Object.assign(x, { p: x.p.slice(raiz.length) })).filter((x) => x.p);
    const mapa = new Map(ITENS.map((x) => [x.p, x])), porNome = new Map();
    ITENS.forEach((x) => { const b = x.p.split('/').pop().toLowerCase(); if (!porNome.has(b)) porNome.set(b, []); porNome.get(b).push(x); });
    const pastas = new Set(); ITENS.forEach((x) => { const s = x.p.split('/'); for (let i = 1; i < s.length; i++) pastas.add(s.slice(0, i).join('/') + '/'); });
    ITENS.forEach((x) => { x.lixo = x.lixo || LIXO.test(x.p); });
    const vivos = ITENS.filter((x) => !x.lixo);
    // pontos de partida
    const entradas = vivos.filter((x) => /(^|\/)index\.html?$/i.test(x.p) && x.p.split('/').length <= 2).concat(vivos.filter((x) => /(^|\/)(main|index|app)\.(tsx|ts|jsx|js)$/i.test(x.p) && /(^|\/)(src|client\/src)\/[^/]+$|^[^/]+$/.test(x.p)));
    if (!entradas.length) vivos.filter((x) => /\.html?$/i.test(x.p) && !x.p.includes('/')).forEach((x) => entradas.push(x));
    const usado = new Map(); // p -> quem chamou
    const fila = []; entradas.forEach((x) => { usado.set(x.p, '⭐ ponto de partida'); fila.push(x); });
    vivos.forEach((x) => { if (SEMPRE.test(x.p) && !usado.has(x.p)) { usado.set(x.p, '⚙️ configuração'); fila.push(x); } });
    const resolver = (de, ref) => {
      ref = ref.split(/[?#]/)[0].trim(); if (!ref || /^(https?:|data:|blob:|mailto:|tel:|javascript:|#|\/\/)/i.test(ref)) return [];
      let base;
      if (ref.startsWith('/')) base = ref.slice(1);
      else if (/^[@~]\//.test(ref)) { for (const b of ['client/src/', 'src/', '']) { const r = tentar(b + ref.slice(2)); if (r.length) return r; } return []; }
      else if (ref.startsWith('@shared/')) base = 'shared/' + ref.slice(8);
      else { const d = de.split('/'); d.pop(); const o = []; for (const s of d.concat(ref.split('/'))) { if (s === '..') o.pop(); else if (s && s !== '.') o.push(s); } base = o.join('/'); }
      const r = tentar(base); if (r.length) return r;
      if (pastas.has(base.replace(/\/?$/, '/'))) return vivos.filter((x) => x.p.startsWith(base.replace(/\/?$/, '/')));
      const pr = ref.replace(/^\.?\//, ''); return pastas.has(pr.replace(/\/?$/, '/')) ? vivos.filter((x) => x.p.startsWith(pr.replace(/\/?$/, '/'))) : tentar(pr);
    };
    function tentar(b) { for (const e of ['', '.js', '.ts', '.tsx', '.jsx', '.mjs', '.json', '.css', '/index.js', '/index.ts', '/index.tsx', '/index.html']) { const x = mapa.get(b + e); if (x && !x.lixo) return [x]; } return []; }
    let n = 0;
    while (fila.length) {
      const x = fila.shift(); if (!TEXTO.test(x.p)) continue;
      let t = ''; try { t = new TextDecoder().decode(await bytesDe(x)); } catch (e) { continue; }
      const refs = new Set();
      t.replace(/(?:src|href|data|poster|content)\s*=\s*["']([^"'<>]+)["']/gi, (m, r) => refs.add(r));
      t.replace(/url\(\s*["']?([^"')]+)["']?\s*\)/gi, (m, r) => refs.add(r));
      t.replace(/@import\s+["']([^"']+)["']/gi, (m, r) => refs.add(r));
      t.replace(/(?:import|export)[\s\S]{0,200}?from\s*["']([^"']+)["']|import\s*\(?\s*["']([^"']+)["']|require\(\s*["']([^"']+)["']|importScripts\(\s*["']([^"']+)["']|new\s+(?:Shared)?Worker\(\s*["']([^"']+)["']|fetch\(\s*["']([^"']+)["']/g, (m, ...g) => { const r = g.slice(0, 6).find(Boolean); if (r) refs.add(r); });
      // qualquer texto entre aspas que seja nome/caminho de arquivo que existe
      t.replace(/["'`]([\w@~.\-\/]{2,160}\.[a-z0-9]{1,6})["'`]/gi, (m, r) => refs.add(r));
      t.replace(/["'`]((?:\.{0,2}\/)?[\w@~.\-]+(?:\/[\w@~.\-]+)*\/)["'`]/g, (m, r) => refs.add(r));
      for (const r of refs) {
        let alvos = resolver(x.p, r);
        if (!alvos.length && !/^[a-z]+:/i.test(r)) { const b = r.split(/[?#]/)[0].split('/').pop().toLowerCase(); if (b.includes('.') && porNome.has(b)) alvos = porNome.get(b).filter((y) => !y.lixo); }
        for (const a of alvos) if (!usado.has(a.p)) { usado.set(a.p, x.p); fila.push(a); }
      }
      if (++n % 50 === 0) { st('⏳ Seguindo as ligações… ' + n + ' arquivo(s) lidos'); await pausa(); }
    }
    // cópias repetidas e "sobras"
    ITENS.forEach((x) => { x.uso = usado.get(x.p) || null; x.doc = DOCS.test(x.p); x.copia = COPIA.test(x.p.replace(/\.\w+$/, '')) || COPIA.test(x.p); x.marc = !x.lixo && (!!x.uso || x.doc); });
    pintar(entradas);
  }
  function pintar(entradas) {
    $('res').hidden = false;
    const G = [
      ['uso', '✅ O projeto usa', (x) => !x.lixo && x.uso, 'bom'],
      ['doc', '📘 Manuais e planos (ficam)', (x) => !x.lixo && !x.uso && x.doc, 'bom'],
      ['copia', '❔ Cópias e versões velhas que ninguém chama ("(1)", "-old", "backup"…)', (x) => !x.lixo && !x.uso && !x.doc && x.copia, 'meio'],
      ['sobra', '❔ Parece sobra (ninguém chama)', (x) => !x.lixo && !x.uso && !x.doc && !x.copia, 'meio'],
      ['lixo', '🗑 Lixo (node_modules, .cache, .git, logs…)', (x) => x.lixo, 'ruim']];
    const soma = (l) => l.reduce((n, x) => n + (x.t || 0), 0);
    const ficam = ITENS.filter((x) => x.marc);
    $('resumo').innerHTML = '<h2>' + (entradas.length ? '⭐ Começou por: ' + entradas.slice(0, 4).map((x) => esc(x.p)).join(', ') : '<span class="meio">⚠️ Não achei index.html nem main — marque à mão o que fica.</span>') + '</h2>' +
      '<p>' + ITENS.length.toLocaleString() + ' arquivos · ' + fmt(soma(ITENS)) + ' → <b class="bom">ficam ' + ficam.length + ' (' + fmt(soma(ficam)) + ')</b></p>' +
      '<p class="mu">Os ❔ vêm <b>desmarcados</b>: confira antes. Se algum for importante, marque ☑ que ele volta.</p>';
    $('grupos').innerHTML = G.map(([k, nome, f, cor]) => {
      const l = ITENS.filter(f); if (!l.length) return '';
      const mostrar = k === 'lixo' ? [] : l.slice(0, 1500);
      return '<details class="g"' + (k === 'sobra' || k === 'copia' ? ' open' : '') + '><summary><b class="' + cor + '">' + nome + '</b> <span class="tag">' + l.length + ' · ' + fmt(soma(l)) + '</span>' + (k !== 'lixo' ? ' <button class="tag" data-todos="' + k + '" style="background:none;color:inherit">☑ todos</button> <button class="tag" data-nenhum="' + k + '" style="background:none;color:inherit">☐ nenhum</button>' : '') + '</summary><div class="l">' +
        (k === 'lixo' ? '<p class="mu">Não vai no projeto limpo. (' + l.length + ' arquivos)</p>' : mostrar.map((x) => '<label class="f"><input type="checkbox" data-p="' + esc(x.p) + '"' + (x.marc ? ' checked' : '') + '><span class="p">' + esc(x.p) + ' <span class="mu">' + fmt(x.t || 0) + (x.uso && k === 'uso' ? ' · chamado por ' + esc(x.uso) : '') + '</span></span></label>').join('')) + '</div></details>';
    }).join('');
    st('<span class="bom">✅ Pronto. Confira os ❔ e baixe.</span>');
  }
  document.addEventListener('change', (e) => { const p = e.target.dataset && e.target.dataset.p; if (p) { const x = ITENS.find((y) => y.p === p); if (x) x.marc = e.target.checked; } });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-todos],[data-nenhum]'); if (!b) return; e.preventDefault();
    const v = !!b.dataset.todos; b.closest('details').querySelectorAll('input[data-p]').forEach((c) => { c.checked = v; const x = ITENS.find((y) => y.p === c.dataset.p); if (x) x.marc = v; });
  });
  $('bBaixar').onclick = async () => {
    if (!window.JSZip) return ($('stB').innerHTML = '<span class="ruim">Precisa de internet na 1ª vez para montar o .zip.</span>');
    const b = $('bBaixar'); b.disabled = true; const z = new JSZip(), nome = ($('nome').value.trim() || 'projeto-limpo').replace(/[^\w.\-]+/g, '-'), pasta = z.folder(nome);
    const vai = ITENS.filter((x) => x.marc && !x.lixo), fora = ITENS.filter((x) => !x.marc || x.lixo); let i = 0, erros = 0;
    for (const x of vai) { try { pasta.file(x.p, await bytesDe(x)); } catch (e) { erros++; } if (++i % 25 === 0) { $('stB').textContent = '⏳ ' + i + ' de ' + vai.length + '…'; await pausa(); } }
    pasta.file('LIMPEZA.md', '# O que a limpeza deixou de fora\n\nFeito pelo Limpa Projeto em ' + new Date().toLocaleString('pt-BR') + '. O original não foi mexido.\n\n' +
      '- Ficaram: ' + vai.length + ' arquivo(s)\n- Lixo: ' + fora.filter((x) => x.lixo).length + ' arquivo(s) (node_modules, .cache…)\n\n## Ficaram de fora (não eram chamados por ninguém)\n' + fora.filter((x) => !x.lixo).map((x) => '- ' + x.p).join('\n') + '\n');
    $('stB').textContent = '⏳ Comprimindo…';
    const blob = await z.generateAsync({ type: 'blob', compression: 'DEFLATE' });
    const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = nome + '.zip'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 8000);
    $('stB').innerHTML = '<span class="bom">✅ ' + nome + '.zip — ' + vai.length + ' arquivo(s), ' + fmt(blob.size) + (erros ? ' · ' + erros + ' não deu para ler' : '') + '.</span>';
    b.disabled = false;
  };
  window.__lp = { itens: () => ITENS };
})();

;
  }
});
