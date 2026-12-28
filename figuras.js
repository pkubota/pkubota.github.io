/* Sub-pagina de figuras de um macro grupo: galeria + grafico a partir de CSV (sem bibliotecas externas) */
function montarFiguras(g){
  const cfg = (typeof FIGURAS !== "undefined" && FIGURAS[g]) || {galeria:[], dados:null};
  document.title = "Figuras \u2013 " + g + " \u2013 " + PESSOA.nome;
  $("app").innerHTML = cabecalho("grupos") + `<main class="wrap">
    <p class="crumb"><a href="index.html#dimnt">DIMNT</a> / <a href="grupos.html">Grupos de pesquisa</a> / <a href="${PAGINA(g)}">${esc(g)}</a> / Figuras</p>
    <h1 class="mg">${ico(g,56)}<span>Figuras \u2013 ${esc(g)}</span></h1>
    <p class="lead">Figuras e gr\u00e1ficos do macro grupo. A se\u00e7\u00e3o de gr\u00e1fico abaixo l\u00ea um arquivo CSV de previs\u00e3o e desenha as curvas e o mapa de cores no pr\u00f3prio navegador.</p>
    <h2>Galeria</h2>
    <div class="galeria" id="galeria"></div>
    ${(cfg.notebooks||[]).length ? `<h2>Notebooks</h2>
    <p class="lead">Notebooks Jupyter exportados para HTML: mostram o c\u00f3digo, o texto e as figuras, mas n\u00e3o executam no navegador. O arquivo .ipynb pode ser baixado para rodar no seu computador.</p>
    <div class="galeria">${cfg.notebooks.map(n => `<div class="card" style="border-top:4px solid ${cor(g)}"><h3>${esc(n.t)}</h3><p>${esc(n.d||"")}</p><div class="links"><a class="btn" href="${esc(n.html)}">Abrir notebook \u2192</a>${n.ipynb ? `<a class="btn sec" href="${esc(n.ipynb)}" download>Baixar .ipynb</a>` : ""}</div></div>`).join("")}</div>` : ""}
    ${cfg.dados ? `<h2>Gr\u00e1fico a partir de dados (CSV)</h2>
    <div class="card" style="border-top:4px solid ${cor(g)}">
      <p>Formato esperado: primeira coluna com a data de inicializa\u00e7\u00e3o e as demais com os prazos de previs\u00e3o (+000h, +006h, ...), uma linha por inicializa\u00e7\u00e3o.</p>
      <div class="tools fig-tools">
        <label>Arquivo no servidor: <input type="text" id="fg-url" value="${esc(cfg.dados.url)}" size="70" aria-label="Endere\u00e7o do CSV"></label>
        <button class="btn" id="fg-carrega" type="button">Carregar</button>
        <label class="fg-up">ou arquivo do seu computador: <input type="file" id="fg-arq" accept=".csv,text/csv"></label>
      </div>
      <p id="fg-msg" class="lead" role="status"></p>
      <div id="fg-area" hidden>
        <div class="tools fig-tools"><label>Destacar inicializa\u00e7\u00e3o: <select id="fg-dest"><option value="">nenhuma</option></select></label>
          <label>Unidade do eixo: <input type="text" id="fg-un" value="${esc(cfg.dados.unidade || "")}" size="12"></label>
          <button class="btn sec" id="fg-png1" type="button">Baixar curvas (PNG)</button><button class="btn sec" id="fg-png2" type="button">Baixar mapa (PNG)</button></div>
        <h3>M\u00e9dia e curvas por inicializa\u00e7\u00e3o</h3><canvas id="fg-c1" class="fg-canvas" aria-label="Curvas de previs\u00e3o por prazo"></canvas>
        <h3>Mapa de cores: inicializa\u00e7\u00e3o \u00d7 prazo</h3><canvas id="fg-c2" class="fg-canvas" aria-label="Mapa de cores por inicializa\u00e7\u00e3o e prazo"></canvas>
        <p class="lead" id="fg-res"></p>
      </div>
    </div>` : ""}
    <h2>Outros macro grupos</h2>
    <div class="outros">${Object.keys(SLUGS).filter(x => x !== g).map(x => `<a href="${PAGINA(x)}">${ico(x,28)}<span>${esc(x)}</span></a>`).join("")}</div>
  </main>` + rodape();

  $("galeria").innerHTML = (cfg.galeria||[]).length ? cfg.galeria.map(f => `<figure class="card"><a href="${esc(f.img)}"><img src="${esc(f.img)}" alt="${esc(f.t)}" loading="lazy"></a><figcaption><b>${esc(f.t)}</b>${f.d ? "<br>"+esc(f.d) : ""}${f.fonte ? "<br><small>Fonte: "+esc(f.fonte)+"</small>" : ""}</figcaption></figure>`).join("") : `<p class="lead">Nenhuma figura cadastrada ainda.</p>`;
  if(!cfg.dados) return;

  /* ---------- CSV ---------- */
  let D = null;
  const msg = t => { $("fg-msg").textContent = t; };
  function parse(txt){
    const L = txt.replace(/\r/g,"").split("\n").filter(x => x.trim());
    if(L.length < 2) throw new Error("arquivo sem dados");
    const H = L[0].split(",").map(s => s.trim());
    const lead = H.slice(1).map(s => parseFloat(s.replace(/[^0-9.\-]/g,"")));
    const ini = [], V = [];
    for(let i=1;i<L.length;i++){
      const c = L[i].split(",");
      ini.push((c[0]||"").trim());
      V.push(lead.map((_,j) => { const x = parseFloat(c[j+1]); return isFinite(x) ? x : NaN; }));
    }
    if(!lead.length || lead.some(x => !isFinite(x))) throw new Error("cabe\u00e7alho dos prazos n\u00e3o reconhecido");
    return {ini, lead, V};
  }
  const media = d => d.lead.map((_,j) => { let s=0,n=0; d.V.forEach(r => { if(isFinite(r[j])){ s+=r[j]; n++; } }); return n ? s/n : NaN; });
  const nice = (lo,hi,n=5) => { const r = (hi-lo)||1, p = Math.pow(10, Math.floor(Math.log10(r/n))), m = [1,2,5,10].find(k => r/(k*p) <= n) * p; const a = Math.floor(lo/m)*m, ticks=[]; for(let v=a; v<=hi+m*0.5; v+=m) ticks.push(+v.toFixed(10)); return ticks; };
  function prep(cv, h){
    const w = Math.min(cv.parentElement.clientWidth - 4, 980), r = window.devicePixelRatio || 1;
    cv.style.width = w+"px"; cv.style.height = h+"px"; cv.width = w*r; cv.height = h*r;
    const x = cv.getContext("2d"); x.setTransform(r,0,0,r,0,0); x.fillStyle="#fff"; x.fillRect(0,0,w,h); x.font = "12px Arial, sans-serif"; return {x,w,h};
  }
  function curvas(){
    const {x,w,h} = prep($("fg-c1"), 380), m = {l:56,r:14,t:14,b:44}, d = D, mm = media(d);
    const all = d.V.flat().filter(isFinite); const ymax = Math.max(...all, 1), ticks = nice(0, ymax);
    const X = v => m.l + (v - d.lead[0])/(d.lead[d.lead.length-1]-d.lead[0]||1)*(w-m.l-m.r), Y = v => h-m.b - (v-ticks[0])/(ticks[ticks.length-1]-ticks[0])*(h-m.t-m.b);
    x.strokeStyle="#e3e8ef"; x.fillStyle="#475467"; x.lineWidth=1; x.textAlign="right";
    ticks.forEach(t => { x.beginPath(); x.moveTo(m.l,Y(t)); x.lineTo(w-m.r,Y(t)); x.stroke(); x.fillText(String(t), m.l-6, Y(t)+4); });
    x.textAlign="center"; d.lead.forEach(l => { if(l % 24 === 0){ x.beginPath(); x.moveTo(X(l),h-m.b); x.lineTo(X(l),h-m.b+5); x.strokeStyle="#98a2b3"; x.stroke(); x.fillText((l/24)+"d", X(l), h-m.b+18); } });
    x.fillText("Prazo de previs\u00e3o (dias)", (m.l+w-m.r)/2, h-6);
    x.save(); x.translate(14,(m.t+h-m.b)/2); x.rotate(-Math.PI/2); x.fillText($("fg-un").value || "valor", 0, 0); x.restore();
    const dest = $("fg-dest").value;
    d.V.forEach((r,i) => { x.beginPath(); let up=false; r.forEach((v,j) => { if(!isFinite(v)){ up=false; return; } up ? x.lineTo(X(d.lead[j]),Y(v)) : x.moveTo(X(d.lead[j]),Y(v)); up=true; }); x.strokeStyle = d.ini[i]===dest ? "#d92d20" : "rgba(11,92,173,.16)"; x.lineWidth = d.ini[i]===dest ? 2.4 : 1; x.stroke(); });
    x.beginPath(); let up=false; mm.forEach((v,j) => { if(!isFinite(v)){ up=false; return; } up ? x.lineTo(X(d.lead[j]),Y(v)) : x.moveTo(X(d.lead[j]),Y(v)); up=true; }); x.strokeStyle="#0b3d75"; x.lineWidth=3; x.stroke();
    x.textAlign="left"; x.fillStyle="#0b3d75"; x.fillText("\u2014 m\u00e9dia", m.l+8, m.t+12); x.fillStyle="#6b94c4"; x.fillText("\u2014 cada inicializa\u00e7\u00e3o", m.l+70, m.t+12); if(dest){ x.fillStyle="#d92d20"; x.fillText("\u2014 "+dest, m.l+200, m.t+12); }
  }
  function mapa(){
    const d = D, n = d.ini.length, rowh = Math.max(9, Math.min(16, Math.floor(420/n))), H = n*rowh + 70, {x,w,h} = prep($("fg-c2"), H), m = {l:76,r:70,t:10,b:44};
    const all = d.V.flat().filter(isFinite), vmax = Math.max(...all, 1), cw = (w-m.l-m.r)/d.lead.length;
    const cor = v => { if(!isFinite(v)) return "#f2f4f7"; const t = Math.min(1, Math.sqrt(v/vmax)); const k=[[247,251,255],[198,219,239],[107,174,214],[33,113,181],[8,48,107]], p=t*(k.length-1), i=Math.min(k.length-2,Math.floor(p)), f=p-i; return "rgb("+k[i].map((c,q)=>Math.round(c+(k[i+1][q]-c)*f)).join(",")+")"; };
    d.V.forEach((r,i) => r.forEach((v,j) => { x.fillStyle = cor(v); x.fillRect(m.l+j*cw, m.t+i*rowh, cw+0.6, rowh-0.6); }));
    x.fillStyle="#475467"; x.textAlign="right"; d.ini.forEach((s,i) => { if(i % Math.ceil(12/rowh) === 0) x.fillText(s.slice(5), m.l-6, m.t+i*rowh+rowh-3); });
    x.textAlign="center"; d.lead.forEach((l,j) => { if(l % 48 === 0) x.fillText((l/24)+"d", m.l+(j+.5)*cw, m.t+n*rowh+16); });
    x.fillText("Prazo de previs\u00e3o (dias)", m.l+(w-m.l-m.r)/2, h-8);
    for(let k=0;k<=60;k++){ x.fillStyle = cor(vmax*Math.pow(1-k/60,2)); x.fillRect(w-m.r+16, m.t+k*3, 14, 3.2); }
    x.textAlign="left"; x.fillStyle="#475467"; x.fillText(vmax.toFixed(1), w-m.r+34, m.t+10); x.fillText("0", w-m.r+34, m.t+186); x.fillText($("fg-un").value || "", w-m.r+16, m.t+204);
  }
  function resumo(){
    const mm = media(D), ok = mm.filter(isFinite); const mx = Math.max(...ok), jm = mm.indexOf(mx);
    $("fg-res").textContent = D.ini.length + " inicializa\u00e7\u00f5es (" + D.ini[0] + " a " + D.ini[D.ini.length-1] + "), " + D.lead.length + " prazos (de +" + D.lead[0] + "h a +" + D.lead[D.lead.length-1] + "h). Maior m\u00e9dia: " + mx.toFixed(2) + " em +" + D.lead[jm] + "h. Colunas vazias (por exemplo o prazo +000h) ficam em branco.";
  }
  function desenhar(){ if(!D) return; curvas(); mapa(); resumo(); }
  function usar(txt, origem){
    try{ D = parse(txt); }catch(e){ msg("N\u00e3o consegui ler o CSV: " + e.message); return; }
    $("fg-dest").innerHTML = '<option value="">nenhuma</option>' + D.ini.map(s => `<option>${esc(s)}</option>`).join("");
    $("fg-area").hidden = false; msg("Dados lidos de " + origem + "."); desenhar();
  }
  $("fg-carrega").addEventListener("click", () => {
    const u = $("fg-url").value.trim(); msg("Carregando...");
    fetch(u).then(r => { if(!r.ok) throw new Error("HTTP " + r.status); return r.text(); }).then(t => usar(t, "servidor"))
      .catch(() => msg("N\u00e3o foi poss\u00edvel ler o endere\u00e7o a partir desta p\u00e1gina (o servidor pode bloquear o acesso entre sites). Abra esta p\u00e1gina pela c\u00f3pia do CPTEC ou use \u201carquivo do seu computador\u201d."));
  });
  $("fg-arq").addEventListener("change", e => { const f = e.target.files[0]; if(!f) return; const r = new FileReader(); r.onload = () => usar(String(r.result), f.name); r.readAsText(f); });
  $("fg-dest").addEventListener("change", desenhar); $("fg-un").addEventListener("input", desenhar);
  const png = (id, nome) => () => { const c = $(id); const l = document.createElement("a"); l.download = nome; l.href = c.toDataURL("image/png"); l.click(); };
  $("fg-png1").addEventListener("click", png("fg-c1","curvas.png")); $("fg-png2").addEventListener("click", png("fg-c2","mapa.png"));
  window.addEventListener("resize", desenhar);
  if(cfg.dados.auto) $("fg-carrega").click();
}
