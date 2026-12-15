# 🧬 Receita para recriar: Minhas ferramentas

_Gerada sem IA, lendo 14 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** Minhas ferramentas
- **Partes de código:** 11 (1 tela, 9 logica, 0 servidor, 0 dados, 1 estilo)
- **Tem servidor (rotas /api):** não — dá para ser só HTML
- **Peças de fora (bibliotecas):** react, react-dom, sk-mod:, wouter

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-colecionador.js ← tela: Colecionador — veio de ferramentas/colecionador.js Para mudar o  (era telas/colecionador.js)
js/15-destravar.js    ← tela: Destravar — veio de ferramentas/destravar.js Para mudar o VISUAL (era telas/destravar.js)
js/20-juntador-plus.js← tela: Juntador Plus — veio de ferramentas/juntador-plus.js Para mudar  (era telas/juntador-plus.js)
js/25-limpa-projeto.js← tela: Limpa Projeto — veio de ferramentas/limpa-projeto.js Para mudar  (era telas/limpa-projeto.js)
js/30-monta-projeto.js← tela: Monta Projeto — veio de ferramentas/monta-projeto.js Para mudar  (era telas/monta-projeto.js)
js/35-raio-x.js       ← tela: Raio X — veio de ferramentas/raio-x.js Para mudar o VISUAL desta (era telas/raio-x.js)
js/40-sem-chiclete.js ← tela: Sem Chiclete — veio de ferramentas/sem-chiclete.js Para mudar o  (era telas/sem-chiclete.js)
js/45-tsx-para-html-10-12-c.js← tela: TSX para HTML — veio de ferramentas/tsx-para-html-10-12-c.js Par (era telas/tsx-para-html-10-12-c.js)
js/50-inicio.js       ← Minhas ferramentas (era index.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `js/app.js` | css/app.css | logica | js/app.js · o "motor" do app juntado (molde Caça-Bug) Cada ferramenta é uma TELA (telas/<i | — |
| 2 | `telas/colecionador.js` | `js/10-colecionador.js` | logica | tela: Colecionador — veio de ferramentas/colecionador.js Para mudar o VISUAL desta tela: c | — |
| 3 | `telas/destravar.js` | `js/15-destravar.js` | logica | tela: Destravar — veio de ferramentas/destravar.js Para mudar o VISUAL desta tela: css. O  | — |
| 4 | `telas/juntador-plus.js` | `js/20-juntador-plus.js` | logica | tela: Juntador Plus — veio de ferramentas/juntador-plus.js Para mudar o VISUAL desta tela: | — |
| 5 | `telas/limpa-projeto.js` | `js/25-limpa-projeto.js` | logica | tela: Limpa Projeto — veio de ferramentas/limpa-projeto.js Para mudar o VISUAL desta tela: | — |
| 6 | `telas/monta-projeto.js` | `js/30-monta-projeto.js` | logica | tela: Monta Projeto — veio de ferramentas/monta-projeto.js Para mudar o VISUAL desta tela: | — |
| 7 | `telas/raio-x.js` | `js/35-raio-x.js` | logica | tela: Raio X — veio de ferramentas/raio-x.js Para mudar o VISUAL desta tela: css. O CONTEÚ | — |
| 8 | `telas/sem-chiclete.js` | `js/40-sem-chiclete.js` | logica | tela: Sem Chiclete — veio de ferramentas/sem-chiclete.js Para mudar o VISUAL desta tela: c | — |
| 9 | `telas/tsx-para-html-10-12-c.js` | `js/45-tsx-para-html-10-12-c.js` | logica | tela: TSX para HTML — veio de ferramentas/tsx-para-html-10-12-c.js Para mudar o VISUAL des | — |
| 10 | `css/app.css` | css/app.css | estilo | Visual do app — molde Caça-Bug (cores do Mini SK). Mude aqui e vale para tudo | — |
| 11 | `index.html` | `js/50-inicio.js` | tela | Minhas ferramentas | manifest.json, app.css, colecionador.js, destravar.js |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "Minhas ferramentas" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-colecionador.js` (era `telas/colecionador.js`, 200 linhas)

```text
Crie js/10-colecionador.js. Ele faz: tela: Colecionador — veio de ferramentas/colecionador.js Para mudar o VISUAL desta tela: css. O CONTEÚDO: html. O que ela FAZ: dentro de rodar().
No app original ele tinha estas funções/partes: tipo, nomeDe, consertaJSON, deObjeto, deJSON, anda, deBlocos, ler, limpo, juntar, crc, esc, gravar, aviso, arqDe, trazer, pintar, escolhidas.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-destravar.js` (era `telas/destravar.js`, 158 linhas)

```text
Crie js/15-destravar.js. Ele faz: tela: Destravar — veio de ferramentas/destravar.js Para mudar o VISUAL desta tela: css. O CONTEÚDO: html. O que ela FAZ: dentro de rodar().
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-juntador-plus.js` (era `telas/juntador-plus.js`, 223 linhas)

```text
Crie js/20-juntador-plus.js. Ele faz: tela: Juntador Plus — veio de ferramentas/juntador-plus.js Para mudar o VISUAL desta tela: css. O CONTEÚDO: html. O que ela FAZ: dentro de rodar().
No app original ele tinha estas funções/partes: esc, fmt, ICO, por, adicionar, render, log, pega, resolver, acha, b64, rola, opcoesCor, corrigir, semChiclete, diagnosticar, embutirPagina, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-limpa-projeto.js` (era `telas/limpa-projeto.js`, 166 linhas)

```text
Crie js/25-limpa-projeto.js. Ele faz: tela: Limpa Projeto — veio de ferramentas/limpa-projeto.js Para mudar o VISUAL desta tela: css. O CONTEÚDO: html. O que ela FAZ: dentro de rodar().
No app original ele tinha estas funções/partes: esc, fmt, pausa, indiceZip, u64, bytesDe, analisar, resolver, tentar, pintar, soma.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-monta-projeto.js` (era `telas/monta-projeto.js`, 256 linhas)

```text
Crie js/30-monta-projeto.js. Ele faz: tela: Monta Projeto — veio de ferramentas/monta-projeto.js Para mudar o VISUAL desta tela: css. O CONTEÚDO: html. O que ela FAZ: dentro de rodar().
No app original ele tinha estas funções/partes: esc, limpa, ehTexto, por, extrair, atual, pintar, mover, renomear, principal, resolver, refsDe, relatorio, b64, dataUrl, embutir, abrirPagina, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-raio-x.js` (era `telas/raio-x.js`, 171 linhas)

```text
Crie js/35-raio-x.js. Ele faz: tela: Raio X — veio de ferramentas/raio-x.js Para mudar o VISUAL desta tela: css. O CONTEÚDO: html. O que ela FAZ: dentro de rodar().
No app original ele tinha estas funções/partes: esc, fmt, pausa, indiceZip, u64, bytesDe, SUSPEITO, montar, somar, linhaArq, pintar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-sem-chiclete.js` (era `telas/sem-chiclete.js`, 158 linhas)

```text
Crie js/40-sem-chiclete.js. Ele faz: tela: Sem Chiclete — veio de ferramentas/sem-chiclete.js Para mudar o VISUAL desta tela: css. O CONTEÚDO: html. O que ela FAZ: dentro de rodar().
No app original ele tinha estas funções/partes: rola, esc, analisar, consertar, pintar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-tsx-para-html-10-12-c.js` (era `telas/tsx-para-html-10-12-c.js`, 201 linhas)

```text
Crie js/45-tsx-para-html-10-12-c.js. Ele faz: tela: TSX para HTML — veio de ferramentas/tsx-para-html-10-12-c.js Para mudar o VISUAL desta tela: css. O CONTEÚDO: html. O que ela FAZ: dentro de rodar().
No app original ele tinha estas funções/partes: esc, norm, achar, resolver, ehPacote, pacoteDe, carregarBabel, b64, visita, useSk, createRoot, fazerMapa, usadas, montar, aviso, desc, pulo.
O original usava as bibliotecas sk-mod:, react-dom, react, wouter: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-inicio.js` (era `index.html`, 26 linhas)

```text
Crie js/50-inicio.js. Ele faz: Minhas ferramentas.
Ele usa o que já foi criado em: js/10-colecionador.js, js/15-destravar.js, js/20-juntador-plus.js, js/25-limpa-projeto.js, js/30-monta-projeto.js, js/35-raio-x.js, js/40-sem-chiclete.js, js/45-tsx-para-html-10-12-c.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-colecionador.js, js/15-destravar.js, js/20-juntador-plus.js, js/25-limpa-projeto.js, js/30-monta-projeto.js, js/35-raio-x.js, js/40-sem-chiclete.js, js/45-tsx-para-html-10-12-c.js, js/50-inicio.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
