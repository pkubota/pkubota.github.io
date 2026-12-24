/* Funcoes e logomarcas compartilhadas (nao precisa editar) */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const a = (url, txt) => url ? `<a href="${esc(url)}">${esc(txt)}</a>` : "";
const tags = arr => (arr||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join("");
const host = () => location.hostname || "arquivo local";

/* Logomarcas dos macro grupos (SVG inline) */
const ICONES = {
  "Atmosfera": {c:"#1d4ed8", s:'<path fill="#fff" stroke="none" d="M15 34h18.5a6.5 6.5 0 0 0 .9-12.9A9 9 0 0 0 17.2 19.6 7.6 7.6 0 0 0 15 34z"/>'},
  "Sistema Acoplado": {c:"#d97706", s:'<path d="M21 27l-3.5 3.5a5 5 0 0 1-7-7l4-4a5 5 0 0 1 7 0"/><path d="M27 21l3.5-3.5a5 5 0 0 1 7 7l-4 4a5 5 0 0 1-7 0"/><path d="M20 28l8-8"/>'},
  "Superf\u00edcie e Solos Continentais": {c:"#059669", s:'<path d="M24 36V23"/><path fill="#fff" stroke="none" d="M24 25c0-6.5 4-10 11-10 0 6.5-4 10-11 10z"/><path fill="#fff" stroke="none" d="M24 30c0-5-3-8-10-8 0 5 3 8 10 8z"/>'},
  "Oceanos e Criosfera": {c:"#0e90b0", s:'<path d="M11 18q3.5-4 7 0t7 0 7 0 4 0"/><path d="M11 25q3.5-4 7 0t7 0 7 0 4 0"/><path d="M11 32q3.5-4 7 0t7 0 7 0 4 0"/>'},
  "Avalia\u00e7\u00f5es dos Modelos": {c:"#dc2626", s:'<path d="M13 13v22h22"/><path d="M17 29l6-7 5 5 8-11"/>'},
  "Processamento de Alto Desempenho": {c:"#475569", s:'<rect x="13" y="12" width="22" height="10" rx="2.5"/><rect x="13" y="26" width="22" height="10" rx="2.5"/><circle cx="18" cy="17" r="1" fill="#fff"/><circle cx="18" cy="31" r="1" fill="#fff"/><path d="M24 17h7M24 31h7"/>'},
  "Assimila\u00e7\u00e3o de Dados": {c:"#7c3aed", s:'<ellipse cx="24" cy="15" rx="10" ry="4"/><path d="M14 15v18c0 2.2 4.5 4 10 4s10-1.8 10-4V15"/><path d="M14 24c0 2.2 4.5 4 10 4s10-1.8 10-4"/>'},
  "Intelig\u00eancia Artificial": {c:"#db2777", s:'<path d="M24 14v21"/><path d="M24 16c-2-3.5-8-3-9.5 1-3 .5-4.5 4.5-2 7-2 3 0 7 4.5 7 2.5 1 5 0 7-2"/><path d="M24 16c2-3.5 8-3 9.5 1 3 .5 4.5 4.5 2 7 2 3 0 7-4.5 7-2.5 1-5 0-7-2"/>'}
};
const cor = g => (ICONES[g] ? ICONES[g].c : "var(--accent)");
const ico = (g, px=42) => ICONES[g] ? `<svg class="ico" width="${px}" height="${px}" viewBox="0 0 48 48" role="img" aria-label="${esc(g)}"><circle cx="24" cy="24" r="24" fill="${ICONES[g].c}"/><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ICONES[g].s}</g></svg>` : "";


/* Sub-paginas: publicacoes-<slug>.html */
const SLUGS = {
  "Atmosfera": "atmosfera",
  "Sistema Acoplado": "sistema-acoplado",
  "Superf\u00edcie e Solos Continentais": "superficie-solos",
  "Oceanos e Criosfera": "oceanos-criosfera",
  "Avalia\u00e7\u00f5es dos Modelos": "avaliacoes-modelos",
  "Processamento de Alto Desempenho": "alto-desempenho",
  "Assimila\u00e7\u00e3o de Dados": "assimilacao-dados",
  "Intelig\u00eancia Artificial": "inteligencia-artificial"
};
const PAGINA = g => "publicacoes-" + SLUGS[g] + ".html";

const subnav = atual => {
  const it = [["inicio","index.html#dimnt","Vis\u00e3o geral"],["grupos","grupos.html","Grupos de pesquisa"],["tcg","tcg.html","TCG"]];
  return `<div class="subbar"><div class="wrap subnav" role="navigation" aria-label="DIMNT">${it.map(([k,hr,t]) => `<a href="${hr}"${k===atual ? ' aria-current="page"' : ''}>${t}</a>`).join("")}</div></div>`;
};
const cabecalho = sub => `<header><div class="wrap top"><div class="brand"><b>${esc(PESSOA.nome)}</b><span>${esc(PESSOA.afiliacao)}</span></div>
  <nav aria-label="Se\u00e7\u00f5es"><a href="index.html#inicio">In\u00edcio</a><a href="index.html#dimnt" aria-current="page">DIMNT</a><a href="index.html#cursos">Cursos PGMET</a></nav></div></header>` + (sub ? subnav(sub) : "");
const rodape = () => {
  const gh = /github\.io$/.test(location.hostname);
  const outro = gh ? [SITES.cptec, "servidor do CPTEC"] : [SITES.github, "GitHub Pages"];
  return `<footer><div class="wrap foot">
    <div><b>${esc(PESSOA.nome)}</b><br>${esc(PESSOA.afiliacao)}</div>
    <div class="fnote">P\u00e1gina pessoal, sem car\u00e1ter oficial do INPE. Informa\u00e7\u00f5es institucionais: <a href="https://www.gov.br/inpe/">gov.br/inpe</a> e <a href="https://www.cptec.inpe.br/">cptec.inpe.br</a>.<br>\u00daltima atualiza\u00e7\u00e3o: ${esc(ATUALIZADO)} \u00b7 Respons\u00e1vel: ${esc(PESSOA.nome)} \u00b7 Tamb\u00e9m dispon\u00edvel em <a href="${outro[0]}">${outro[1]}</a></div>
  </div></footer>`;
};

function detalhesGrupo(g){
  const x = (GRUPO.detalhes || {})[g];
  if(!x) return "";
  const li = l => "<ul>" + l.map(i => "<li>" + esc(i) + "</li>").join("") + "</ul>";
  const cd = h => `<div class="card" style="border-top:4px solid ${cor(g)}">${h}</div>`;
  let o = "";
  if(x.resumo) o += `<h2>Vis\u00e3o geral</h2><p class="lead">${esc(x.resumo)}</p>`;
  if(x.objetivos) o += `<h2>Objetivos</h2>` + cd(li(x.objetivos) + (x.fonteObj ? `<p><small class="au">${esc(x.fonteObj)}</small></p>` : ""));
  if(x.arq) o += `<h2>Arquitetura</h2>` + cd(li(x.arq));
  if(x.etapas) o += `<h2>Etapas do projeto em 2026</h2>` + cd("<ol>" + x.etapas.map(i => "<li>" + esc(i) + "</li>").join("") + "</ol>");
  if(x.equipe) o += `<h2>Equipe</h2>` + cd("<ul>" + x.equipe.map(e => "<li><strong>" + esc(e[0]) + ":</strong> " + esc(e[1]) + "</li>").join("") + "</ul>");
  if(x.status) o += `<h2>Status atual</h2>` + cd(li(x.status) + (x.fonte ? `<p><small class="au">${esc(x.fonte)}</small></p>` : ""));
  if(x.frentes) o += `<h2>Pr\u00f3ximos passos</h2><div class="grid">${x.frentes.map((f,i) => `<div class="card" style="border-top:4px solid ${cor(g)}"><h3>${i+1}. ${esc(f[0])}</h3><p>${esc(f[1])}</p></div>`).join("")}</div>`;
  if(x.extra) o += `<p class="lead" style="margin-top:14px">${esc(x.extra)}</p>`;
  return o;
}

function montarPublicacoes(g){
  const proj = GRUPO.projetos.find(p => p.t === g) || {};
  const todos = GRUPO.pubs[g] || [];
  document.title = "Publica\u00e7\u00f5es \u2013 " + g + " \u2013 " + PESSOA.nome;
  const usados = new Set(todos.map(p => p.tipo));
  const tipos = TIPOS.filter(t => usados.has(t)).concat([...usados].filter(t => !TIPOS.includes(t)));
  $("app").innerHTML = cabecalho("grupos") + `<main class="wrap">
    <p class="crumb"><a href="index.html#dimnt">DIMNT</a> / <a href="grupos.html">Grupos de pesquisa</a> / ${esc(g)}</p>
    <h1 class="mg">${ico(g,56)}<span>${esc(g)}</span></h1>
    <p class="lead">${esc(proj.d || "")}</p>
    ${proj.link || (typeof FIGURAS !== "undefined" && FIGURAS[g]) ? `<div class="links">${proj.link ? a(proj.link, proj.lt || "Abrir pasta \u2192") : ""}${(typeof FIGURAS !== "undefined" && FIGURAS[g]) ? a("figuras-" + SLUGS[g] + ".html", "Figuras \u2192") : ""}</div>` : ""}
    ${detalhesGrupo(g)}
    <h2>Publica\u00e7\u00f5es e materiais</h2>
    ${tipos.length > 1 ? `<div class="tools"><select id="filtro-tipo" aria-label="Filtrar por tipo"><option value="">Todos os tipos</option>${tipos.map(t=>`<option>${esc(t)}</option>`).join("")}</select></div>` : ""}
    <div class="card" id="lista" style="border-top:4px solid ${cor(g)}"></div>
    <p class="lead" style="margin-top:14px">Demais publica\u00e7\u00f5es do MONAN em <a href="https://monanadmin.github.io/">monanadmin.github.io</a>.</p>
    <h2>Outros macro grupos</h2>
    <div class="outros">${Object.keys(SLUGS).filter(x => x !== g).map(x => `<a href="${PAGINA(x)}">${ico(x,28)}<span>${esc(x)}</span></a>`).join("")}</div>
  </main>` + rodape();
  const desenhar = (tipo="") => {
    const it = todos.filter(p => !tipo || p.tipo === tipo).sort((x,y) => (y.a||0) - (x.a||0));
    $("lista").innerHTML = it.map(p => `<div class="row"><span class="y">${esc(p.a)}</span><span><span class="tag">${esc(p.tipo)}</span> ${p.link ? a(p.link,p.t) : esc(p.t)}${(p.au || p.v) ? `<br><small class="au">${[p.au, p.v ? "<i>"+esc(p.v)+"</i>" : ""].filter(Boolean).map((x,i)=>i===0&&p.au?esc(x):x).join(" \u00b7 ")}</small>` : ""}</span></div>`).join("") || "<p>Nenhum item cadastrado.</p>";
  };
  desenhar();
  if ($("filtro-tipo")) $("filtro-tipo").addEventListener("change", e => desenhar(e.target.value));
}

/* Pagina grupos.html */
function montarGrupos(){
  document.title = "Grupos de pesquisa \u2013 DIMNT \u2013 " + PESSOA.nome;
  const projetos = GRUPO.projetos.map(p =>
    `<div class="card" style="border-top:4px solid ${cor(p.t)}"><h3 class="mg">${ico(p.t)}<span>${esc(p.t)}</span></h3>${tags(p.tags)}<p>${esc(p.d)}</p><div class="links">${p.link ? a(p.link, p.lt || "Abrir pasta \u2192") : ""}${a(PAGINA(p.t), "Publica\u00e7\u00f5es e materiais \u2192")}</div></div>`).join("");
  const membros = Object.keys(GRUPO.membros).map(g =>
    `<div class="card" style="border-top:4px solid ${cor(g)}"><h3 class="mg">${ico(g)}<span>${esc(g)}</span></h3><p>${GRUPO.membros[g].length} membro(s)</p><ul class="mem">${GRUPO.membros[g].map(m => `<li>${a("mailto:"+m+"@inpe.br", m+"@inpe.br")}</li>`).join("")}</ul></div>`).join("");
  const pubs = Object.keys(GRUPO.pubs).map(g => {
    const n = GRUPO.pubs[g].length;
    return `<a class="card cardlink" href="${PAGINA(g)}" style="border-top:4px solid ${cor(g)}"><h3 class="mg">${ico(g,34)}<span>${esc(g)}</span></h3><p>${n ? n + " item(ns) cadastrado(s)" : "Nenhum item cadastrado"}</p><span class="go">Ver publica\u00e7\u00f5es e materiais \u2192</span></a>`;
  }).join("");
  $("app").innerHTML = cabecalho("grupos") + `<main class="wrap">
    <p class="crumb"><a href="index.html#dimnt">DIMNT</a> / Grupos de pesquisa</p>
    <h1>Grupos de pesquisa</h1>
    <p class="lead">${esc(DIMNT.nome)}. ${esc(GRUPO.descricao)}</p>
    <h2>Macro grupos \u2013 componentes do MONAN</h2><div class="grid">${projetos}</div>
    <h2>Membros por macro grupo</h2><div class="grid">${membros}</div>
    <h2>Publica\u00e7\u00f5es e materiais por macro grupo</h2>
    <p class="lead">Cada macro grupo tem uma p\u00e1gina com seus relat\u00f3rios, artigos, teses e demais materiais. Lista completa do MONAN em <a href="https://monanadmin.github.io/">monanadmin.github.io</a>.</p>
    <div class="grid">${pubs}</div>
  </main>` + rodape();
}

/* Contador de acessos (GoatCounter): so liga se CONTADOR estiver preenchido; nao usa cookies */
(function(){
  try{
    if(typeof CONTADOR === "undefined" || !CONTADOR) return;
    if(location.protocol === "file:") return;
    if(localStorage.getItem("skipgc") === "t") return;   // para nao contar as proprias visitas: abra  ?skipgc=t  uma vez
    if(/[?&]skipgc=t/.test(location.search)){ localStorage.setItem("skipgc","t"); return; }
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + CONTADOR + ".goatcounter.com/count");
    s.setAttribute("data-goatcounter-settings", JSON.stringify({path: location.hostname + location.pathname}));
    document.head.appendChild(s);
  }catch(e){}
})();
