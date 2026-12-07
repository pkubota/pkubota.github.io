/* ============ EDITE AQUI ============ */
const BASE = "https://ftp.cptec.inpe.br/pesquisa/bam/paulo.kubota/externo/";   // pasta onde est\u00e3o MET-348-3/, monan/, etc. ("../" se este arquivo estiver numa subpasta de externo/)

const DIMNT = {
  sigla: "DIMNT",
  nome: "Divis\u00e3o de Modelagem Num\u00e9rica do Sistema Terrestre"
};

const PESSOA = {
  nome: "Paulo Yoshio Kubota",
  afiliacao: "CPTEC/INPE \u00b7 DIMNT \u00b7 Cachoeira Paulista / Guaratinguet\u00e1, SP",
  bio: "Pesquisa em meteorologia e modelagem num\u00e9rica do sistema terrestre com foco no modelo MONAN, MOM6 e outras componentes que comp\u00f5em o sistema terrestre, e em aplica\u00e7\u00f5es de intelig\u00eancia artificial em meteorologia.",
  email: "paulo.kubota@inpe.br",
  lattes: "http://lattes.cnpq.br/1078442022852928",   // URL do Lattes
  github: "https://github.com/pkubota",   // ex.: https://github.com/pkubota
  orcid: ""
};

const GRUPO = {
  descricao: "Macro grupos que comp\u00f5em o MONAN \u2013 Sistema Integrado de Modelagem do Sistema Terrestre.",
  projetos: [
    {t:"Atmosfera", d:"Modelagem atmosf\u00e9rica com alta resolu\u00e7\u00e3o e precis\u00e3o", tags:["Macro Grupo"], link:""},
    {t:"Sistema Acoplado", d:"Modelagem integrada do Sistema Terrestre", tags:["Macro Grupo"], link:"https://github.com/orgs/GTA-DIMNT-CPTEC/projects/1", lt:"Board de tarefas no GitHub \u2192"},
    {t:"Superf\u00edcie e Solos Continentais", d:"Processos de superf\u00edcie e din\u00e2mica do solo", tags:["Macro Grupo"], link:""},
    {t:"Oceanos e Criosfera", d:"Modelagem oce\u00e2nica e processos de gelo", tags:["Macro Grupo"], link:""},
    {t:"Avalia\u00e7\u00f5es dos Modelos", d:"Valida\u00e7\u00e3o e verifica\u00e7\u00e3o de performance", tags:["Macro Grupo"], link:""},
    {t:"Processamento de Alto Desempenho", d:"Otimiza\u00e7\u00e3o computacional e qualidade de c\u00f3digo", tags:["Macro Grupo"], link:""},
    {t:"Assimila\u00e7\u00e3o de Dados", d:"Integra\u00e7\u00e3o de observa\u00e7\u00f5es do Sistema Terrestre", tags:["Macro Grupo"], link:""},
    {t:"Intelig\u00eancia Artificial", d:"M\u00e9todos e aplica\u00e7\u00f5es de IA em modelagem", tags:["Macro Grupo"], link:""}
  ],
  // Membros por macro grupo (apenas o in\u00edcio do e-mail; o dom\u00ednio @inpe.br \u00e9 acrescentado automaticamente)
  membros: {
    "Atmosfera": "saulo.freitas karla.longo lianet.hernandez madeleine.gacita guilherme.mendonca paulo.bonatti".split(" "),
    "Sistema Acoplado": "daniel.massaru carlos.souza paulo.kubota".split(" "),
    "Superf\u00edcie e Solos Continentais": "antonio.manzi marcos.longo marcelo.santini".split(" "),
    "Oceanos e Criosfera": "ronald.buss rosio.camayo fernanda.casagrande emanuel.giarolla andre.lanfer".split(" "),
    "Avalia\u00e7\u00f5es dos Modelos": "ariane.frassoni julio.fernandez andre.lyra marcelo.barbio".split(" "),
    "Processamento de Alto Desempenho": "eduardo.khamis joao.messias marcelo.paiva sylvio.neto daniel.massaru carlos.souza fabio.moreira denis.eiras".split(" "),
    "Assimila\u00e7\u00e3o de Dados": "joao.gerd luiz.sapucci carlos.bastarz eder.vendrasco sergio.ferreira helena.azevedo liviany.viana gustavo.goncalves".split(" "),
    "Intelig\u00eancia Artificial": "haroldo.campos".split(" ")
  },
  // Publica\u00e7\u00f5es por macro grupo. Exemplo de item:
  //   {a:2026, tipo:"Artigo", t:"T\u00edtulo", link:"https://..."}
  // tipo: um dos valores de TIPOS (abaixo)
  pubs: {
    "Atmosfera": [{"a": 2026, "tipo": "Relat\u00f3rio", "t": "Modal energy partition analysis of the pre-operational global MONAN model.", "au": "Jos\u00e9 Paulo Bonatti", "link": "https://mtc-m12e.sid.inpe.br/col/sid.inpe.br/mtc-m12e/2026/11.24.16.24/doc/publicacao.pdf"}, {"a": 2026, "tipo": "Relat\u00f3rio", "t": "Modal energy analysis of the ZCAS event of 7\u201310 Feb 2026, MONAN 1.4.3-rc vs. ERA5 reanalysis.", "au": "Jos\u00e9 Paulo Bonatti", "link": "http://mtc-m12e.sid.inpe.br/col/sid.inpe.br/mtc-m12e/2026/11.24.17.31/doc/publicacao.pdf"}, {"a": 2023, "tipo": "Relat\u00f3rio", "t": "Evaluation of candidate dynamical cores for MONAN-ATM, recommendation to the MONAN Scientific Committee.", "au": "S. R. Freitas", "link": "http://urlib.net/ibi/8JMKD3MGP3W34T/49MKML8"}, {"a": 2023, "tipo": "Relat\u00f3rio", "t": "Technical report on cloud microphysics modeling in Brazil and its use in MONAN.", "au": "Paulo Yoshio Kubota, Enver Manuel Amador Ramirez Gutierrez, Silvio Nilo Figueroa Rivero, Jhonatan Andres Aguirre Manco, Jorge Luis Gomes, Jos\u00e9 Paulo Bonatti, Chou Sin Chan, Saulo Ribeiro Freitas, Dayana Castilho e Lima Souza, Isabella Talamoni", "link": "http://urlib.net/ibi/8JMKD3MGP3W34T/49RSTC5"}],
    "Sistema Acoplado": [{"a": 2024, "tipo": "Artigo", "t": "Relationship between the SST diurnal cycle over the Tropical Western Pacific Ocean and subseasonal/seasonal oscillations: Associations with wind speed and outgoing longwave radiation", "au": "", "link": "https://doi.org/10.1016/j.dynatmoce.2024.101483"}, {"a": "", "tipo": "Publica\u00e7\u00e3o", "t": "The sea surface temperature diurnal cycle role in subseasonal and seasonal meteorological systems", "au": "Isabella Talamoni Lima, Paulo Yoshio Kubota, Dayana Castilho de Souza", "link": ""}, {"a": "", "tipo": "Tese", "t": "The role of sea surface temperature diurnal cycle in daily, subseasonal, and seasonal atmospheric variability", "au": "", "link": ""}],
    "Superf\u00edcie e Solos Continentais": [],
    "Oceanos e Criosfera": [],
    "Avalia\u00e7\u00f5es dos Modelos": [{"a": 2026, "tipo": "Relat\u00f3rio", "t": "Mahalanobis distance: a holistic view of a dataset.", "au": "Marcelo Barbio Rosa, Ariane Frassoni, J\u00falio Pablo Reyes Fernandez", "link": "http://urlib.net/8JMKD2USNRW34T/4GD9PUP"}, {"a": 2026, "tipo": "Relat\u00f3rio", "t": "Statistical evaluation of MONAN v1.4.3-RC precipitation.", "au": "Andr\u00e9 de Arruda Lyra, Eduardo Rohde Eras, Guilherme Luiz Torres Mendon\u00e7a, Lianet Hernandez, Madeleine Sanchez Gacita Casagrande, Paulo Yoshio Kubota, Saulo Ribeiro de Freitas", "link": "http://urlib.net/8JMKD2USNNW34T/4FJG5HP"}, {"a": 2023, "tipo": "Relat\u00f3rio", "t": "Evaluation of global NWP software functionality for MONAN, Part I: qualitative, quantitative and multivariate analysis.", "au": "Ariane Frassoni, Julio Pablo Fernandez, Marcelo Barbio Rosa, Jos\u00e9 Roberto Rozante, B\u00e1rbara A. G. P. Yamada", "link": "https://github.com/monanadmin/monanadmin.github.io/blob/main/publications/publicacao-aval-mpas-fv3.pdf"}],
    "Processamento de Alto Desempenho": [{"a": 2026, "tipo": "Relat\u00f3rio", "t": "Computational and operational aspects of MONAN-Model v1.4.3-rc.", "au": "E. G. Khamis, C. R. de Souza, D. M. Katsurayama, J. M. A. da Silva, L. F. Rodrigues, M. P. Ramos, S. V. B. Neto", "link": "http://urlib.net/upn:4CUH36S:8JMKD2USNRW34T/4FPGQE8"}, {"a": 2025, "tipo": "Relat\u00f3rio", "t": "Coding standard for MONAN, DTN-01 v0.1.0 (Documento T\u00e9cnico Normativo).", "au": "E. G. Khamis, C. R. de Souza, D. M. de A. Eiras, J. M. A. da Silva, M. P. Ramos, K. Claudio, L. F. Rodrigues", "link": "http://urlib.net/8JMKD2USNRW34T/4EP3N68"}, {"a": 2023, "tipo": "Relat\u00f3rio", "t": "Computational evaluation of candidate dynamical cores for MONAN.", "au": "L. F. Rodrigues, C. R. de Souza, D. M. de A. Eiras, E. G. Khamis, E. L. M. Garcia, J. M. A. da Silva, K. Claudio, R. P. Souto", "link": "http://urlib.net/ibi/8JMKD3MGP3W34T/49MKMSS"}],
    "Assimila\u00e7\u00e3o de Dados": [],
    "Intelig\u00eancia Artificial": []
  }
};

const TIPOS = ["Artigo","Trabalho em evento","P\u00f4ster","Slides","Resumo","Relat\u00f3rio","Tese"];

const CURSOS = [
  {"cod": "MET-576-4", "nome": "Modelagem Num\u00e9rica da Atmosfera e Oceanos", "periodo": "2026", "d": "Ementa montada a partir dos nomes das pastas de aula do reposit\u00f3rio.", "tags": ["p\u00f3s-gradua\u00e7\u00e3o", "modelagem num\u00e9rica"], "ementa": [{"t": "Aulas", "itens": ["Pr\u00e9-requisitos \u2013 ferramentas do curso", "Aula 01 \u2013 Vis\u00e3o Geral Modelagem Num\u00e9rica", "Aula 02 \u2013 Ondas Atmosf\u00e9ricas", "Aula 03 \u2013 Parte 1: Interpolation", "Aula 04 \u2013 An\u00e1lise Estabilidade Num\u00e9rica", "Aula 05 \u2013 Time Discretization", "Aula 06 \u2013 Explicit and Implicit Models", "Aula 07 \u2013 Diffusion horizontal and Non Linear System Model", "Aula 08 \u2013 Espectral and Lagrangian Method", "Aula 09 \u2013 Global Sigma ETA vertical Coordenate", "Aula 10 \u2013 Arakawa grid for shallow water model", "Aula 11 \u2013 Atmospheric model", "Aula 12 \u2013 Volume Finito", "Aula 13 \u2013 Elementos Finito", "Aula 14 \u2013 Overview MONAN", "Aula 15 \u2013 Climate model hierarchies", "Aula 16 \u2013 Surface schemes", "Aula 17 \u2013 PBL schemes", "Aula 18 \u2013 GWDD schemes", "Aula 19 \u2013 Deep convection schemes", "Aula 20 \u2013 Clouds schemes", "Aula 21 \u2013 Microphysics schemes", "Aula 22 \u2013 Radiation schemes"]}, {"t": "Atividades e bibliografia", "itens": ["Listas de exerc\u00edcios 01, 02 e 03", "Grupos de Trabalho", "Livro: Basic Numerical Methods in Meteorology and Oceanography (PDF no reposit\u00f3rio)"]}], "link":BASE+"MET-576-4/", "repo":"https://github.com/pkubota/pgmet_2026_MET-576-4"},
  {"cod": "MET-348-3", "nome": "Previs\u00e3o Num\u00e9rica de Tempo e Clima", "periodo": "2026", "d": "Ementa montada a partir dos nomes das pastas de aula do reposit\u00f3rio.", "tags": ["p\u00f3s-gradua\u00e7\u00e3o", "PNTC"], "ementa": [{"t": "Aulas", "itens": ["Pr\u00e9-requisitos \u2013 ferramentas do curso", "Aula 00 \u2013 Introdu\u00e7\u00e3o", "Aula 01 \u2013 Vis\u00e3o Geral", "Aula 02 \u2013 Chaos and weather prediction", "Aula 03 \u2013 Chaos versus Equa\u00e7\u00f5es Primitivas versus Equa\u00e7\u00f5es Governantes", "Aula 04 \u2013 Oscila\u00e7\u00f5es Atmosf\u00e9ricas: Teoria da perturba\u00e7\u00e3o linear", "Aula 05 \u2013 Evolu\u00e7\u00e3o da Modelagem para Previs\u00e3o Num\u00e9rica de Tempo", "Aula 06 \u2013 Modelo Aproxima\u00e7\u00e3o Quase Geostr\u00f3fica PNT", "Aula 07 \u2013 Modelo barotr\u00f3pico PNT", "Aula 08 \u2013 Modelo barotr\u00f3pico de bloqueio PNT", "Aula 10 \u2013 Condi\u00e7\u00e3o de Contorno dos Modelos PNT", "Aula 10 \u2013 Din\u00e2mica Completa Modelos", "Aula 11 \u2013 Filtragem de Ondas das Equa\u00e7\u00f5es, Proje\u00e7\u00f5es e Coordenada Vertical dos Modelos", "Aula 14 \u2013 Parametriza\u00e7\u00f5es F\u00edsicas PNTC", "Aula 15 \u2013 Modelo Atmosf\u00e9rico Completo PNTC", "Aula 16 \u2013 Modelo Acoplado parte 01 PNTC", "Aula 19 \u2013 M\u00e9todo de Assimila\u00e7\u00e3o de Dados usados nos Modelos de PNTC, parte I", "Aula 20 \u2013 M\u00e9todo de Assimila\u00e7\u00e3o de Dados usados nos Modelos de PNTC, parte II", "Aula 21 \u2013 M\u00e9todo de Assimila\u00e7\u00e3o de Dados usados nos Modelos de PNTC, parte III", "Aula 21 \u2013 M\u00e9todo de Assimila\u00e7\u00e3o de Dados usados nos Modelos de PNTC, parte IV", "Aula 22 \u2013 M\u00e9todo de Inicializa\u00e7\u00e3o de Modelos para PNTC", "Aula 22 \u2013 Previsibilidade Tempo", "Aula 25 \u2013 M\u00e9tricas Estat\u00edsticas 1", "Aula 26 \u2013 M\u00e9tricas Estat\u00edsticas 2"]}, {"t": "Atividades", "itens": ["Aula 25 \u2013 Lista de exerc\u00edcios", "Lista 01", "Final course project"]}], "link":BASE+"MET-348-3/", "repo":"https://github.com/pkubota/pgmet_2026_MET-348-3"},
  {cod:"MET-XXX-Y", nome:"Modelagem Matem\u00e1tica \u2013 Linguagem de Programa\u00e7\u00e3o Aplicada nos M\u00e9todos Num\u00e9rico", periodo:"2026", d:"Programa\u00e7\u00e3o aplicada \u00e0 implementa\u00e7\u00e3o de m\u00e9todos num\u00e9ricos: ra\u00edzes, sistemas lineares, interpola\u00e7\u00e3o, regress\u00e3o, integra\u00e7\u00e3o num\u00e9rica e expans\u00e3o em s\u00e9ries.", link:BASE+"MET-XXX-Y/", tags:["modelagem","m\u00e9todos num\u00e9ricos"],
    ementa:[
      {t:"Ementa \u2013 m\u00e9todos num\u00e9ricos abordados", itens:[
        "1. Primeiros passos: o que s\u00e3o m\u00e9todos num\u00e9ricos, hardware e software, erros",
        "2. Ra\u00edzes de equa\u00e7\u00f5es: gr\u00e1fico, bisse\u00e7\u00e3o, falsa posi\u00e7\u00e3o, ponto fixo, Newton-Raphson, secante, sistemas n\u00e3o lineares",
        "3. Sistemas lineares: Cramer, elimina\u00e7\u00e3o de Gauss (pivotamento, escalonamento, tridiagonal), Gauss-Jordan, invers\u00e3o, LU, Cholesky, Jacobi, Gauss-Seidel, SOR, gradiente conjugado",
        "4. Interpola\u00e7\u00e3o e extrapola\u00e7\u00e3o: diferen\u00e7as divididas de Newton, Lagrange, splines",
        "5. Regress\u00e3o por m\u00ednimos quadrados: linear, n\u00e3o linear, polinomial, m\u00faltipla",
        "6. Integra\u00e7\u00e3o e diferencia\u00e7\u00e3o num\u00e9rica: trap\u00e9zio, Simpson, Newton-Cotes, Romberg, Gauss, integrais m\u00faltiplas",
        "7. Expans\u00e3o em s\u00e9ries: s\u00e9rie de pot\u00eancias, Taylor, Fourier, polin\u00f4mios de Legendre, Lagrange e Hermite, entre outras"]}
    ]}
];

const ATUALIZADO = "06/12/2026";
/* ================================== */
