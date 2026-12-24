/* ============ EDITE AQUI ============ */
// Contador de acessos (GoatCounter). Preencha com o codigo do site, ex.: "pkubota". Vazio = desligado.
const CONTADOR = "";

// Figuras por macro grupo: galeria (imagens em figuras/) e conjunto de dados CSV para o grafico
const FIGURAS = {
  "Sistema Acoplado": {
    galeria: [],
    dados: {url: "https://ftp.cptec.inpe.br/pesquisa/bam/paulo.kubota/externo/lais.caldini/2018/2018-08_precipitacao_mmd.csv", unidade: "mm/dia", auto: true}
  }
};

const SITES = {cptec:"https://ftp.cptec.inpe.br/pesquisa/bam/paulo.kubota/externo/", github:"https://pkubota.github.io/"};
const BASE = "https://ftp.cptec.inpe.br/pesquisa/bam/paulo.kubota/externo/";   // pasta onde est\u00e3o MET-348-3/, monan/, etc. ("../" se este arquivo estiver numa subpasta de externo/)

const DIMNT = {
  sigla: "DIMNT",
  nome: "Divis\u00e3o de Modelagem Num\u00e9rica do Sistema Terrestre",
  missao: "A DIMNT realiza a modelagem num\u00e9rica dos processos f\u00edsicos, qu\u00edmicos e biol\u00f3gicos, din\u00e2micos e termodin\u00e2micos do Sistema Terrestre.",
  processos: ["F\u00edsicos","Qu\u00edmicos","Biol\u00f3gicos","Din\u00e2micos","Termodin\u00e2micos"]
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
    "Sistema Acoplado": "paulo.kubota emanuel.giarolla rosio.camayo eduardo.khamis daniel.massaru carlos.souza joao.messias".split(" "),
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
    "Atmosfera": [{"a": 2026, "tipo": "Relat\u00f3rio", "t": "Modal energy partition analysis of the pre-operational global MONAN model.", "au": "Jos\u00e9 Paulo Bonatti", "link": "https://mtc-m12e.sid.inpe.br/col/sid.inpe.br/mtc-m12e/2026/11.24.16.24/doc/publicacao.pdf"}, {"a": 2026, "tipo": "Relat\u00f3rio", "t": "Modal energy analysis of the ZCAS event of 7\u201310 Feb 2026, MONAN 1.4.3-rc vs. ERA5 reanalysis.", "au": "Jos\u00e9 Paulo Bonatti", "link": "http://mtc-m12e.sid.inpe.br/col/sid.inpe.br/mtc-m12e/2026/11.24.17.31/doc/publicacao.pdf"}, {"a": 2026, "tipo": "Artigo", "t": "Synoptic patterns associated with heavy rainfall events in the western and southwestern mesoregions of Paran\u00e1 State, Brazil", "au": "", "link": "https://doi.org/10.20937/atm.53535", "v": "Atm\u00f3sfera"}, {"a": 2025, "tipo": "Artigo", "t": "Numerical Seasonal Predictions in South America", "au": "", "link": "https://doi.org/10.1093/acrefore/9780190228620.013.972", "v": "Oxford Research Encyclopedia"}, {"a": 2025, "tipo": "Artigo", "t": "Numerical Subseasonal Predictions in South America", "au": "", "link": "https://doi.org/10.1093/acrefore/9780190228620.013.973", "v": "Oxford Research Encyclopedia"}, {"a": 2025, "tipo": "Artigo", "t": "Parameterization by Statistical Theory on Turbulence Applied to the BAM-INPE Global Meteorological Model", "au": "", "link": "https://doi.org/10.3390/meteorology4030025", "v": "Meteorology"}, {"a": 2025, "tipo": "Artigo", "t": "Impact of Aerosols on Cloud Microphysical Processes: A Theoretical Review", "au": "", "link": "https://doi.org/10.3390/geosciences15080312", "v": "Geosciences"}, {"a": 2023, "tipo": "Relat\u00f3rio", "t": "Evaluation of candidate dynamical cores for MONAN-ATM, recommendation to the MONAN Scientific Committee.", "au": "S. R. Freitas", "link": "http://urlib.net/ibi/8JMKD3MGP3W34T/49MKML8"}, {"a": 2023, "tipo": "Relat\u00f3rio", "t": "Technical report on cloud microphysics modeling in Brazil and its use in MONAN.", "au": "Paulo Yoshio Kubota, Enver Manuel Amador Ramirez Gutierrez, Silvio Nilo Figueroa Rivero, Jhonatan Andres Aguirre Manco, Jorge Luis Gomes, Jos\u00e9 Paulo Bonatti, Chou Sin Chan, Saulo Ribeiro Freitas, Dayana Castilho e Lima Souza, Isabella Talamoni", "link": "http://urlib.net/ibi/8JMKD3MGP3W34T/49RSTC5"}, {"a": 2023, "tipo": "Artigo", "t": "Teoria estat\u00edstica da turbul\u00eancia aplicada ao modelo global BAM-INPE", "au": "", "link": "https://doi.org/10.5902/2179460x78815", "v": "Ci\u00eancia e Natura"}],
    "Sistema Acoplado": [{"a": 2026, "tipo": "Artigo", "t": "Controls of the latitudinal migration of the Brazil-Malvinas confluence described in MOM6-SWA14", "au": "", "link": "https://doi.org/10.5194/gmd-19-3109-2026", "v": "Geoscientific Model Development"}, {"a": 2024, "tipo": "Artigo", "t": "Relationship between the SST diurnal cycle over the Tropical Western Pacific Ocean and subseasonal/seasonal oscillations: Associations with wind speed and outgoing longwave radiation", "au": "", "link": "https://doi.org/10.1016/j.dynatmoce.2024.101483", "v": "Dynamics of Atmospheres and Oceans"}, {"a": 2024, "tipo": "Artigo", "t": "Amazon savannization and climate change are projected to increase dry season length and temperature extremes over Brazil", "au": "", "link": "https://doi.org/10.1038/s41598-024-55176-5", "v": "Scientific Reports"}, {"a": 2023, "tipo": "Artigo", "t": "Climate change over South America simulated by the Brazilian Earth system model under RCP4.5 and RCP8.5 scenarios", "au": "", "link": "https://doi.org/10.1016/j.jsames.2023.104598", "v": "J. South American Earth Sciences"}, {"a": 2023, "tipo": "Artigo", "t": "Atmospheric response to SST isolation on the interannual variability scale during ENSO episodes", "au": "", "link": "https://doi.org/10.3354/cr01721", "v": "Climate Research"}, {"a": 2023, "tipo": "Artigo", "t": "AMOC decline and recovery in a warmer climate", "au": "", "link": "https://doi.org/10.1038/s41598-023-43143-5", "v": "Scientific Reports"}, {"a": "", "tipo": "Publica\u00e7\u00e3o", "t": "The sea surface temperature diurnal cycle role in subseasonal and seasonal meteorological systems", "au": "Isabella Talamoni Lima, Paulo Yoshio Kubota, Dayana Castilho de Souza", "link": ""}, {"a": "", "tipo": "Tese", "t": "The role of sea surface temperature diurnal cycle in daily, subseasonal, and seasonal atmospheric variability", "au": "", "link": ""}],
    "Superf\u00edcie e Solos Continentais": [{"a": 2026, "tipo": "Resumo", "t": "Tropical forests make it rain: new understanding from observation and model-based approaches", "au": "", "link": "https://doi.org/10.5194/egusphere-egu26-19859", "v": "EGU General Assembly (resumo)"}, {"a": 2024, "tipo": "Artigo", "t": "Amazon savannization and climate change are projected to increase dry season length and temperature extremes over Brazil", "au": "", "link": "https://doi.org/10.1038/s41598-024-55176-5", "v": "Scientific Reports"}, {"a": 2023, "tipo": "Artigo", "t": "Observed and simulated local climate responses to tropical deforestation", "au": "", "link": "https://doi.org/10.1088/1748-9326/acf0da", "v": "Environmental Research Letters"}, {"a": 2023, "tipo": "Resumo", "t": "Observed and simulated local climate responses to tropical deforestation", "au": "", "link": "https://doi.org/10.5194/egusphere-egu23-5938", "v": "EGU General Assembly (resumo)"}, {"a": 2023, "tipo": "Artigo", "t": "Impact of Soil Moisture in the Monsoon Region of South America during Transition Season", "au": "", "link": "https://doi.org/10.3390/atmos14050804", "v": "Atmosphere"}, {"a": 2023, "tipo": "Artigo", "t": "The Role of Reservoir Reoperation to Mitigate Climate Change Impacts on Hydropower and Environmental Water Demands", "au": "", "link": "https://doi.org/10.1061/jwrmd5.wreng-5810", "v": "J. Water Resources Planning and Management"}],
    "Oceanos e Criosfera": [{"a": 2026, "tipo": "Pr\u00e9-publica\u00e7\u00e3o", "t": "Evaluation of operational significant wave height forecasting in the Southwestern Atlantic Ocean", "au": "", "link": "https://doi.org/10.2139/ssrn.7170650", "v": "SSRN"}, {"a": 2026, "tipo": "Artigo", "t": "Controls of the latitudinal migration of the Brazil-Malvinas confluence described in MOM6-SWA14", "au": "", "link": "https://doi.org/10.5194/gmd-19-3109-2026", "v": "Geoscientific Model Development"}, {"a": 2024, "tipo": "Artigo", "t": "Ship Route Oil Spill Modeling: A Case Study of the Northeast Brazil Event, 2019", "au": "", "link": "https://doi.org/10.3390/app14020865", "v": "Applied Sciences"}, {"a": 2023, "tipo": "Artigo", "t": "AMOC decline and recovery in a warmer climate", "au": "", "link": "https://doi.org/10.1038/s41598-023-43143-5", "v": "Scientific Reports"}, {"a": 2022, "tipo": "Artigo", "t": "The 2019 northeast Brazil oil spill: scenarios", "au": "", "link": "https://doi.org/10.1590/0001-3765202220210391", "v": "Anais da Academia Brasileira de Ci\u00eancias"}],
    "Avalia\u00e7\u00f5es dos Modelos": [{"a": 2026, "tipo": "Relat\u00f3rio", "t": "Mahalanobis distance: a holistic view of a dataset.", "au": "Marcelo Barbio Rosa, Ariane Frassoni, J\u00falio Pablo Reyes Fernandez", "link": "http://urlib.net/8JMKD2USNRW34T/4GD9PUP"}, {"a": 2026, "tipo": "Relat\u00f3rio", "t": "Statistical evaluation of MONAN v1.4.3-RC precipitation.", "au": "Andr\u00e9 de Arruda Lyra, Eduardo Rohde Eras, Guilherme Luiz Torres Mendon\u00e7a, Lianet Hernandez, Madeleine Sanchez Gacita Casagrande, Paulo Yoshio Kubota, Saulo Ribeiro de Freitas", "link": "http://urlib.net/8JMKD2USNNW34T/4FJG5HP"}, {"a": 2026, "tipo": "Resumo", "t": "Performance of the MONAN Model in Forecasting Cyclone Akar\u00e1 and Associated Precipitation Using Object-Oriented Evaluation", "au": "", "link": "https://doi.org/10.5194/egusphere-egu26-10950", "v": "EGU General Assembly (resumo)"}, {"a": 2026, "tipo": "Artigo", "t": "WP-MIP: An Artificial Intelligence, Hybrid, and Physically Based Model Intercomparison Project for Weather Prediction", "au": "", "link": "https://doi.org/10.1175/bams-d-26-0012.1", "v": "Bulletin of the American Meteorological Society"}, {"a": 2023, "tipo": "Relat\u00f3rio", "t": "Evaluation of global NWP software functionality for MONAN, Part I: qualitative, quantitative and multivariate analysis.", "au": "Ariane Frassoni, Julio Pablo Fernandez, Marcelo Barbio Rosa, Jos\u00e9 Roberto Rozante, B\u00e1rbara A. G. P. Yamada", "link": "https://github.com/monanadmin/monanadmin.github.io/blob/main/publications/publicacao-aval-mpas-fv3.pdf"}, {"a": 2023, "tipo": "Artigo", "t": "Brazilian Annual Precipitation Analysis Simulated by the Brazilian Atmospheric Global Model", "au": "", "link": "https://doi.org/10.3390/w15020256", "v": "Water"}, {"a": 2023, "tipo": "Artigo", "t": "Evaluation of Surface Data Simulation Performance with the Brazilian Global Atmospheric Model (BAM)", "au": "", "link": "https://doi.org/10.3390/atmos14010125", "v": "Atmosphere"}],
    "Processamento de Alto Desempenho": [{"a": 2026, "tipo": "Relat\u00f3rio", "t": "Computational and operational aspects of MONAN-Model v1.4.3-rc.", "au": "E. G. Khamis, C. R. de Souza, D. M. Katsurayama, J. M. A. da Silva, L. F. Rodrigues, M. P. Ramos, S. V. B. Neto", "link": "http://urlib.net/upn:4CUH36S:8JMKD2USNRW34T/4FPGQE8"}, {"a": 2025, "tipo": "Relat\u00f3rio", "t": "Coding standard for MONAN, DTN-01 v0.1.0 (Documento T\u00e9cnico Normativo).", "au": "E. G. Khamis, C. R. de Souza, D. M. de A. Eiras, J. M. A. da Silva, M. P. Ramos, K. Claudio, L. F. Rodrigues", "link": "http://urlib.net/8JMKD2USNRW34T/4EP3N68"}, {"a": 2023, "tipo": "Relat\u00f3rio", "t": "Computational evaluation of candidate dynamical cores for MONAN.", "au": "L. F. Rodrigues, C. R. de Souza, D. M. de A. Eiras, E. G. Khamis, E. L. M. Garcia, J. M. A. da Silva, K. Claudio, R. P. Souto", "link": "http://urlib.net/ibi/8JMKD3MGP3W34T/49MKMSS"}],
    "Assimila\u00e7\u00e3o de Dados": [],
    "Intelig\u00eancia Artificial": [{"a": 2026, "tipo": "Artigo", "t": "WP-MIP: An Artificial Intelligence, Hybrid, and Physically Based Model Intercomparison Project for Weather Prediction", "au": "", "link": "https://doi.org/10.1175/bams-d-26-0012.1", "v": "Bulletin of the American Meteorological Society"}]
  }
};

const TIPOS = ["Artigo","Trabalho em evento","P\u00f4ster","Slides","Resumo","Relat\u00f3rio","Tese"];

const CURSOS = [
  {cod:"MET-975-3", nome:"Modelagem Matem\u00e1tica \u2013 Linguagem de Programa\u00e7\u00e3o Aplicada nos M\u00e9todos Num\u00e9rico", periodo:"2026", d:"Programa\u00e7\u00e3o aplicada \u00e0 implementa\u00e7\u00e3o de m\u00e9todos num\u00e9ricos, com um \u00fanico modelo (o balan\u00e7o de energia da Terra) como fio condutor: ra\u00edzes, sistemas lineares, interpola\u00e7\u00e3o, regress\u00e3o, integra\u00e7\u00e3o e s\u00e9ries. 3 cr\u00e9ditos, 45 h.", link:BASE+"MET-975-3/", tags:["modelagem","m\u00e9todos num\u00e9ricos"],
    ementa:[
      {t:"Carga hor\u00e1ria e descri\u00e7\u00e3o", itens:[
        "3 cr\u00e9ditos: 45 h (15 semanas, 3 h por semana)",
        "Programa\u00e7\u00e3o aplicada \u00e0 implementa\u00e7\u00e3o de m\u00e9todos num\u00e9ricos: ra\u00edzes, sistemas lineares, interpola\u00e7\u00e3o, regress\u00e3o, integra\u00e7\u00e3o num\u00e9rica e expans\u00e3o em s\u00e9ries",
        "Cada m\u00e9todo entra como etapa da constru\u00e7\u00e3o, calibra\u00e7\u00e3o e an\u00e1lise de um modelo matem\u00e1tico de meteorologia e oceanografia, em Python"]},
      {t:"Posi\u00e7\u00e3o frente \u00e0 MET-576-4", itens:[
        "Entrega os fundamentos e as ferramentas que a MET-576-4 assume",
        "N\u00e3o ensina esquemas de EDPs, estabilidade de esquemas, discretiza\u00e7\u00e3o temporal nem parametriza\u00e7\u00f5es"]},
      {t:"Resultados de aprendizagem", itens:[
        "1. Formular um modelo a partir de leis de conserva\u00e7\u00e3o, explicitando hip\u00f3teses, escalas e adimensionaliza\u00e7\u00e3o",
        "2. Implementar em Python (c\u00f3digo versionado, testado e reprodut\u00edvel) os m\u00e9todos de ra\u00edzes, sistemas lineares, interpola\u00e7\u00e3o, regress\u00e3o, integra\u00e7\u00e3o/diferencia\u00e7\u00e3o e s\u00e9ries",
        "3. Escolher o m\u00e9todo adequado e justificar a escolha (custo, converg\u00eancia, precis\u00e3o)",
        "4. Calibrar um modelo com dados e quantificar a incerteza",
        "5. Verificar (converg\u00eancia, conserva\u00e7\u00e3o, solu\u00e7\u00e3o anal\u00edtica) e validar (observa\u00e7\u00f5es) o modelo",
        "6. Chegar \u00e0 MET-576-4 sabendo de onde v\u00eam as equa\u00e7\u00f5es e dominando as ferramentas"]},
      {t:"Como o curso ensina a modelar", itens:[
        "Ciclo de modelagem como lista de verifica\u00e7\u00e3o reutiliz\u00e1vel (o canvas do modelo): pergunta e uso; vari\u00e1veis, par\u00e2metros e fronteira; hip\u00f3teses; leis de conserva\u00e7\u00e3o; an\u00e1lise dimensional e de escala; tipo de modelo; solu\u00e7\u00e3o e m\u00e9todo; calibra\u00e7\u00e3o, verifica\u00e7\u00e3o, valida\u00e7\u00e3o e limites",
        "Dois trilhos por semana: o m\u00e9todo num\u00e9rico do bloco e uma oficina de modelagem em um sistema de outra \u00e1rea (clima, ambiente, hidrologia, biologia, engenharia, f\u00edsica)",
        "Projeto do aluno: o sistema que ele escolhe na semana 1 (de prefer\u00eancia de ci\u00eancias da Terra)",
        "Fio condutor do professor: o modelo de balan\u00e7o de energia da Terra, de 0-D (gelo-albedo, m\u00faltiplos equil\u00edbrios) a 1-D em latitude (Budyko-Sellers e North), com solu\u00e7\u00e3o anal\u00edtica em polin\u00f4mios de Legendre para verificar o c\u00f3digo",
        "Avalia\u00e7\u00e3o de transfer\u00eancia: um sistema novo, n\u00e3o visto no curso"]},
      {t:"Cronograma (15 semanas)", itens:[
        "Semana 1 \u2013 Primeiros passos: O que s\u00e3o m\u00e9todos num\u00e9ricos, hardware e software, ciclo de modelagem, ferramentas",
        "Semana 2 \u2013 Primeiros passos: Erros (ponto flutuante, propaga\u00e7\u00e3o, condicionamento); hip\u00f3teses, leis de conserva\u00e7\u00e3o, an\u00e1lise de escala",
        "Semana 3 \u2013 Ra\u00edzes: Gr\u00e1fico, bisse\u00e7\u00e3o, falsa posi\u00e7\u00e3o, ponto fixo",
        "Semana 4 \u2013 Ra\u00edzes: Newton-Raphson, secante, sistemas n\u00e3o lineares (gelo-albedo: m\u00faltiplos equil\u00edbrios)",
        "Semana 5 \u2013 Sistemas lineares: Cramer, Gauss (pivotamento, escalonamento, tridiagonal), Gauss-Jordan, invers\u00e3o",
        "Semana 6 \u2013 Sistemas lineares: LU, Cholesky, Jacobi, Gauss-Seidel, SOR, gradiente conjugado",
        "Semana 7 \u2013 Interpola\u00e7\u00e3o: Diferen\u00e7as divididas de Newton, Lagrange",
        "Semana 8 \u2013 Interpola\u00e7\u00e3o: Splines e extrapola\u00e7\u00e3o",
        "Semana 9 \u2013 Regress\u00e3o: Linear, polinomial, m\u00faltipla",
        "Semana 10 \u2013 Regress\u00e3o: N\u00e3o linear, calibra\u00e7\u00e3o de modelos, incerteza (bootstrap)",
        "Semana 11 \u2013 Integra\u00e7\u00e3o e diferencia\u00e7\u00e3o: Trap\u00e9zio, Simpson, Newton-Cotes, Romberg",
        "Semana 12 \u2013 Integra\u00e7\u00e3o e diferencia\u00e7\u00e3o: Gauss, integrais m\u00faltiplas, diferencia\u00e7\u00e3o num\u00e9rica",
        "Semana 13 \u2013 S\u00e9ries: Pot\u00eancias, Taylor, Fourier",
        "Semana 14 \u2013 S\u00e9ries: Legendre, Lagrange, Hermite e a ponte para o m\u00e9todo espectral",
        "Semana 15 \u2013 Fechamento: Verifica\u00e7\u00e3o e valida\u00e7\u00e3o, comunica\u00e7\u00e3o e apresenta\u00e7\u00e3o final"]},
      {t:"Avalia\u00e7\u00e3o", itens:[
        "Listas de exerc\u00edcios com notebooks (30%)",
        "Projeto progressivo em reposit\u00f3rio Git com testes (40%)",
        "Avalia\u00e7\u00e3o de transfer\u00eancia: modelar um sistema novo (20%)",
        "Apresenta\u00e7\u00e3o final do projeto (10%)"]},
      {t:"Material de apoio", itens:[
        "Template de reposit\u00f3rio em Python com um m\u00f3dulo por bloco da ementa, o modelo de balan\u00e7o de energia e testes autom\u00e1ticos",
        "Aulas 1 a 15: slides, notebook executado, exerc\u00edcios e gabarito do professor por semana"]}
    ]},
  {"cod": "MET-576-4", "nome": "Modelagem Num\u00e9rica da Atmosfera e Oceanos", "periodo": "2026", "d": "Ementa montada a partir dos nomes das pastas de aula do reposit\u00f3rio.", "tags": ["p\u00f3s-gradua\u00e7\u00e3o", "modelagem num\u00e9rica"], "ementa": [{"t": "Aulas", "itens": ["Pr\u00e9-requisitos \u2013 ferramentas do curso", "Aula 01 \u2013 Vis\u00e3o Geral Modelagem Num\u00e9rica", "Aula 02 \u2013 Ondas Atmosf\u00e9ricas", "Aula 03 \u2013 Parte 1: Interpolation", "Aula 04 \u2013 An\u00e1lise Estabilidade Num\u00e9rica", "Aula 05 \u2013 Time Discretization", "Aula 06 \u2013 Explicit and Implicit Models", "Aula 07 \u2013 Diffusion horizontal and Non Linear System Model", "Aula 08 \u2013 Espectral and Lagrangian Method", "Aula 09 \u2013 Global Sigma ETA vertical Coordenate", "Aula 10 \u2013 Arakawa grid for shallow water model", "Aula 11 \u2013 Atmospheric model", "Aula 12 \u2013 Volume Finito", "Aula 13 \u2013 Elementos Finito", "Aula 14 \u2013 Overview MONAN", "Aula 15 \u2013 Climate model hierarchies", "Aula 16 \u2013 Surface schemes", "Aula 17 \u2013 PBL schemes", "Aula 18 \u2013 GWDD schemes", "Aula 19 \u2013 Deep convection schemes", "Aula 20 \u2013 Clouds schemes", "Aula 21 \u2013 Microphysics schemes", "Aula 22 \u2013 Radiation schemes"]}, {"t": "Atividades e bibliografia", "itens": ["Listas de exerc\u00edcios 01, 02 e 03", "Grupos de Trabalho", "Livro: Basic Numerical Methods in Meteorology and Oceanography (PDF no reposit\u00f3rio)"]}], "link":BASE+"MET-576-4/", "repo":"https://github.com/pkubota/pgmet_2026_MET-576-4"},
  {"cod": "MET-348-3", "nome": "Previs\u00e3o Num\u00e9rica de Tempo e Clima", "periodo": "2026", "d": "Ementa montada a partir dos nomes das pastas de aula do reposit\u00f3rio.", "tags": ["p\u00f3s-gradua\u00e7\u00e3o", "PNTC"], "ementa": [{"t": "Aulas", "itens": ["Pr\u00e9-requisitos \u2013 ferramentas do curso", "Aula 00 \u2013 Introdu\u00e7\u00e3o", "Aula 01 \u2013 Vis\u00e3o Geral", "Aula 02 \u2013 Chaos and weather prediction", "Aula 03 \u2013 Chaos versus Equa\u00e7\u00f5es Primitivas versus Equa\u00e7\u00f5es Governantes", "Aula 04 \u2013 Oscila\u00e7\u00f5es Atmosf\u00e9ricas: Teoria da perturba\u00e7\u00e3o linear", "Aula 05 \u2013 Evolu\u00e7\u00e3o da Modelagem para Previs\u00e3o Num\u00e9rica de Tempo", "Aula 06 \u2013 Modelo Aproxima\u00e7\u00e3o Quase Geostr\u00f3fica PNT", "Aula 07 \u2013 Modelo barotr\u00f3pico PNT", "Aula 08 \u2013 Modelo barotr\u00f3pico de bloqueio PNT", "Aula 10 \u2013 Condi\u00e7\u00e3o de Contorno dos Modelos PNT", "Aula 10 \u2013 Din\u00e2mica Completa Modelos", "Aula 11 \u2013 Filtragem de Ondas das Equa\u00e7\u00f5es, Proje\u00e7\u00f5es e Coordenada Vertical dos Modelos", "Aula 14 \u2013 Parametriza\u00e7\u00f5es F\u00edsicas PNTC", "Aula 15 \u2013 Modelo Atmosf\u00e9rico Completo PNTC", "Aula 16 \u2013 Modelo Acoplado parte 01 PNTC", "Aula 19 \u2013 M\u00e9todo de Assimila\u00e7\u00e3o de Dados usados nos Modelos de PNTC, parte I", "Aula 20 \u2013 M\u00e9todo de Assimila\u00e7\u00e3o de Dados usados nos Modelos de PNTC, parte II", "Aula 21 \u2013 M\u00e9todo de Assimila\u00e7\u00e3o de Dados usados nos Modelos de PNTC, parte III", "Aula 21 \u2013 M\u00e9todo de Assimila\u00e7\u00e3o de Dados usados nos Modelos de PNTC, parte IV", "Aula 22 \u2013 M\u00e9todo de Inicializa\u00e7\u00e3o de Modelos para PNTC", "Aula 22 \u2013 Previsibilidade Tempo", "Aula 25 \u2013 M\u00e9tricas Estat\u00edsticas 1", "Aula 26 \u2013 M\u00e9tricas Estat\u00edsticas 2"]}, {"t": "Atividades", "itens": ["Aula 25 \u2013 Lista de exerc\u00edcios", "Lista 01", "Final course project"]}], "link":BASE+"MET-348-3/", "repo":"https://github.com/pkubota/pgmet_2026_MET-348-3"}
];

// Sequencia das disciplinas: cada etapa depende da anterior (pre-requisito)
const SEQUENCIA = [
  {cod:"MET-975-3", curto:"Modelagem Matem\u00e1tica", req:""},
  {cod:"MET-576-4", curto:"M\u00e9todos Num\u00e9ricos Aplicados", req:"MET-975-3"},
  {cod:"MET-348-3", curto:"Previs\u00e3o Num\u00e9rica de Tempo e Clima (PNTC)", req:"MET-576-4"}
];

const ATUALIZADO = "24/12/2026";
/* ================================== */

GRUPO.detalhes = {"Sistema Acoplado": {"resumo": "O macro grupo desenvolve um software de acoplamento de modelos para a modelagem do Sistema Terrestre. O projeto atual acopla o modelo atmosf\u00e9rico MONAN-A, baseado no MPAS-A, ao modelo de oceano e gelo marinho MOM6+SIS2, usando o framework NUOPC/ESMF no supercomputador Jaci do INPE.", "arq": ["Tr\u00eas pe\u00e7as separadas: atmosfera (MONAN-A, malha de Voronoi), mediador e oceano (MOM6+SIS2, malha tripolar).", "O mediador \u00e9 expl\u00edcito: faz a interpola\u00e7\u00e3o entre as duas malhas e calcula os fluxos de superf\u00edcie em um s\u00f3 lugar, de forma vis\u00edvel e audit\u00e1vel.", "Os c\u00f3digos originais do MPAS e do MOM6 permanecem intactos, e por isso podem ser atualizados pelos mantenedores sem quebrar o acoplamento.", "O NUOPC/ESMF segue a tend\u00eancia dos grandes centros de modelagem, como o UFS (NOAA), o E3SM (DOE) e o CESM (NCAR)."], "etapas": ["Defini\u00e7\u00e3o do grupo e do m\u00e9todo de trabalho", "Acoplamento de componentes independentes", "Defini\u00e7\u00e3o do m\u00e9todo de acoplamento", "Acoplamento das componentes oceano e atmosfera", "Formaliza\u00e7\u00e3o do prot\u00f3tipo do software de acoplamento e do reposit\u00f3rio oficial", "Execu\u00e7\u00e3o sequencial e concorrente"], "equipe": [["Coordena\u00e7\u00e3o", "Paulo Yoshio Kubota"], ["Oceano e criosfera", "Emanuel Giarolla, Rosio Camayo"], ["Computa\u00e7\u00e3o cient\u00edfica", "Eduardo Khamis, Daniel Massaru, Carlos Renato, Jo\u00e3o Messias"]], "status": ["Sistema est\u00e1vel, com troca de campos entre o MONAN-A e o MOM6+SIS2 fisicamente correta.", "Configura\u00e7\u00e3o atual: atmosfera em malha de Voronoi de cerca de 120 km e oceano em grade tripolar de 1 grau.", "Em aberto: ajustes finos em campos do gelo marinho e em alguns campos de superf\u00edcie do oceano."], "frentes": [["Interpola\u00e7\u00e3o conservativa", "Conservar massa e energia na troca entre as malhas, requisito para integra\u00e7\u00f5es longas."], ["Fonte \u00fanica dos fluxos", "Consolidar onde os fluxos de superf\u00edcie s\u00e3o calculados."], ["Aumento de resolu\u00e7\u00e3o", "Malha de 50 a 60 km, com cerca de quatro vezes mais c\u00e9lulas."], ["Testes de regress\u00e3o", "Comparar a execu\u00e7\u00e3o acoplada com a isolada de cada modelo, para detectar mudan\u00e7as vindas de atualiza\u00e7\u00f5es dos modelos."]], "extra": "Tamb\u00e9m est\u00e1 prevista a avalia\u00e7\u00e3o do MPAS-ESM, do NCAR, que usa ESMF, NUOPC e CMEPS, como refer\u00eancia para o MONAN.", "fonte": "Situa\u00e7\u00e3o apresentada na reuni\u00e3o do Comit\u00ea Cient\u00edfico do MONAN, em 19/08/2026."}};

GRUPO.detalhes["Intelig\u00eancia Artificial"] = {
  objetivos: ["Desenvolver e avaliar m\u00e9todos de intelig\u00eancia artificial para obter a condi\u00e7\u00e3o inicial da previs\u00e3o, que \u00e9 hoje a etapa de maior custo computacional na previs\u00e3o operacional.",
    "Investigar a assimila\u00e7\u00e3o direta de dados: mapear as observa\u00e7\u00f5es nos pontos de grade do modelo, sem combin\u00e1-las com uma previs\u00e3o pr\u00e9via, evitando o choque que o mapeamento sem tratamento causa no modelo.",
    "Avaliar redes de difus\u00e3o (de origem na restaura\u00e7\u00e3o de imagens) para esse mapeamento, treinadas com observa\u00e7\u00f5es e com dados de rean\u00e1lise, como a ERA5.",
    "Comparar modelos de previs\u00e3o baseados em dados com os baseados em f\u00edsica, em precis\u00e3o e em custo, incluindo a escala de quil\u00f4metro com tempo de processamento adequado \u00e0 opera\u00e7\u00e3o.",
    "Estimar a incerteza da previs\u00e3o com conjuntos (ensembles) de tamanho compat\u00edvel com o de um centro operacional.",
    "Acompanhar os avan\u00e7os da literatura e da computa\u00e7\u00e3o de alto desempenho em previs\u00e3o de tempo e clima com IA."],
  fonteObj: "Objetivos em elabora\u00e7\u00e3o, a partir de discuss\u00f5es do grupo; metas e prazos a definir."
};
