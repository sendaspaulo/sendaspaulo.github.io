/* =========================================================
   Portfólio — Paulo Henrique Sendas
   ---------------------------------------------------------
   ONDE EDITAR:
   1. `projects` → seus projetos (os cards são gerados sozinhos)
   1b. `research` → pesquisa e trabalhos acadêmicos
   2. `skills`   → grupos e tecnologias
   3. `icons`    → ícones SVG (adicione um novo e use a chave em `skills`)
   O resto do arquivo é a lógica do site; não precisa mexer.
   ========================================================= */

/* ---------- 1. PROJETOS ----------
   Para adicionar um projeto, copie um objeto e cole no fim do array.
   - featured: true → card grande "em destaque", no topo da seção.
   - tagline / highlights: opcionais (usados nos cards em destaque).
   - repo / demo: deixe "" (vazio) para esconder o link.
   - private: true → mostra "Repositório privado" no lugar do link de código.
   - icon: qualquer chave do objeto `icons` (ex.: "code", "java").
   - page: link para uma página própria do projeto (ex.: "projetos/tennix.html").
     Com `page`, o card vira link; sem `page`, o card abre o modal de `details`.
   - cover / coverAlt: imagem de capa do card (opcional) e sua descrição.
   - details: conteúdo do modal que abre ao clicar no card (tudo opcional):
       about    → array de parágrafos
       features → lista "Funcionalidades"
       tech     → lista "Arquitetura e decisões"
       role     → texto "Meu papel"
     Sem `details`, o modal mostra a descrição e os highlights.
*/
const projects = [
  {
    featured: true,
    title: "Tennix",
    tagline: "Gestão para escolas e quadras de tênis",
    description:
      "Plataforma full-stack que organiza grade de aulas, turmas por nível, reposições, aulas experimentais, locações, financeiro e o app do aluno.",
    highlights: [
      "Grade semanal com turmas por nível, horários livres e reposições",
      "Funil de aulas experimentais, do interessado à matrícula",
      "Financeiro do mês por quadra e por origem",
      "App do aluno: desmarcar, remarcar e reservar quadra pelo celular",
    ],
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind"],
    repo: "",
    private: true,
    demo: "", // EDITAR: URL pública, se houver
    icon: "tennis",
    page: "projetos/tennix.html",
    cover: "assets/projetos/tennix/grade-aula-sm.webp",
    coverAlt: "Tela de gerenciamento de uma aula na grade semanal do Tennix",
  },
  {
    featured: true,
    title: "Vivanti",
    tagline: "Camada operacional de uma distribuidora de sucos",
    description:
      "Sistema que acompanha cada pedido da visita ao pagamento: prospecção em campo, kanban de pedidos, produção do dia, cargas e entregas, integrado ao ERP.",
    highlights: [
      "Um app para cada função: admin, representante, feira, fábrica e motoboy",
      "Kanban em que arrastar o card executa a etapa de verdade",
      "Check-in em campo por geolocalização",
      "Preço por canal com histórico, sem sobrescrever",
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind", "Vercel"],
    repo: "",
    private: true,
    demo: "", // EDITAR: URL pública, se houver
    icon: "drop",
    page: "projetos/vivanti.html",
    cover: "assets/projetos/vivanti/kanban-sm.webp",
    coverAlt: "Kanban de pedidos do Vivanti, do pedido novo ao pago",
  },
  {
    featured: true,
    title: "Nazza Imóveis",
    tagline: "Reconstrução do sistema de locação de uma imobiliária",
    description:
      "Aplicação web que substitui um programa desktop em Delphi e Firebird, sem código-fonte: cadastros, contratos, aluguéis, repasses, caixa e relatórios, com todo o histórico migrado.",
    highlights: [
      "Migração de 26 tabelas e cerca de 937 mil registros, conciliada com o legado",
      "Motor financeiro com regras versionadas: só regra comprovada grava",
      "Receber aluguel, repasses e caixa com simulação antes de efetivar",
      "Mais de 2.200 testes e E2E em Chromium, Firefox e Edge",
    ],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Kysely", "Playwright"],
    repo: "",
    private: true,
    demo: "",
    icon: "building",
    page: "projetos/nazza.html",
    cover: "assets/projetos/nazza/painel-sm.webp",
    coverAlt: "Painel inicial do Nazza com totais de imóveis, contratos e aluguéis",
  },
  {
    featured: true,
    title: "Painel de frota",
    tagline: "Protótipo de monitoramento veicular para a Eu Te Acho",
    description:
      "Painel navegável que transforma os dados do rastreador em mapa ao vivo, telemetria, trajetos, nota de direção e alertas para o gestor de frota.",
    highlights: [
      "Mapa ao vivo com a ficha e o trajeto do dia de cada veículo",
      "Telemetria: velocidade, ignição, tensão e quedas bruscas",
      "Resumo da rota escrito a partir das posições, pronto para enviar",
      "Um arquivo HTML só, com mapa e gráficos sem serviço externo",
    ],
    tags: ["JavaScript", "Leaflet", "SVG", "Python", "API REST"],
    repo: "",
    private: true,
    demo: "",
    icon: "truck",
    page: "projetos/frota.html",
    cover: "assets/projetos/frota/mapa-sm.webp",
    coverAlt: "Mapa ao vivo do painel de frota com o trajeto e a ficha de um veículo",
  },
];

/* ---------- 1b. PESQUISA E TRABALHOS ACADÊMICOS ----------
   Cada item vira um card na seção "Pesquisa" e leva à página do trabalho.
   - artifacts: o que existe do trabalho ("video", "paper", "code"), mostrado como selos.
   - icon: qualquer chave do objeto `icons`.
   - cover / coverAlt: imagem de capa do card e sua descrição.
     coverFit: "contain" mostra a imagem inteira (bom para gráficos).
*/
const research = [
  {
    title: "Otimização do calendário do Brasileirão",
    meta: "TCC · Ciência da Computação · PUC Minas · 2025",
    description:
      "Modelo do calendário como Mirrored Traveling Tournament Problem resolvido por Simulated Annealing: −23,3% na distância total percorrida pelos 20 clubes da Série A 2018.",
    artifacts: ["video", "paper", "code"],
    tags: ["Python", "Simulated Annealing", "Otimização combinatória"],
    icon: "route",
    page: "projetos/tcc.html",
    cover: "assets/projetos/academicos/tcc-video-sm.webp",
    coverAlt: "Defesa do TCC por videochamada, com o slide de metodologia da geração do calendário",
  },
  {
    title: "Expected Goals (xG) com StatsBomb",
    meta: "Ciência de Dados no Esporte · Tópicos 4 · PUC Minas",
    description:
      "Dois modelos de probabilidade de gol a partir de dados abertos de chutes: regressão logística e XGBoost, comparados com o xG oficial da StatsBomb.",
    artifacts: ["video", "code"],
    tags: ["Python", "scikit-learn", "XGBoost", "StatsBomb"],
    icon: "ball",
    page: "projetos/xg.html",
    cover: "assets/projetos/academicos/xg-video-sm.webp",
    coverAlt: "Paulo apresentando em sala de aula, com um slide sobre Moneyball projetado",
  },
  {
    title: "Hackathon Footure: mercado de transferências",
    meta: "Footure Academy · Ciência de Dados no Futebol · 2025",
    description:
      "Pipeline de scraping e integração de Transfermarkt e FBref (~10 mil jogadores), similaridade de perfis e XGBoost para prever a liga de destino de uma venda.",
    artifacts: ["paper"],
    tags: ["Python", "Selenium", "RapidFuzz", "XGBoost"],
    icon: "chart",
    page: "projetos/footure.html",
    cover: "assets/projetos/academicos/footure-premier.webp",
    coverAlt: "Gráfico de barras com os jogadores do Brasileirão 2024 mais prováveis de ir para a Premier League",
    coverFit: "contain",
  },
  {
    title: "Escalonamento de tarefas com o Caminho Crítico",
    meta: "Otimização de Sistemas · PUC Minas · 2025",
    description:
      "CPM com capacidade real de cada setor: duração calculada em horas-homem, passes forward e backward, folgas e simulação dia a dia respeitando a equipe disponível.",
    artifacts: ["paper", "code"],
    tags: ["Python", "Grafos (DAG)", "pandas"],
    icon: "gantt",
    page: "projetos/cpm.html",
    cover: "assets/projetos/academicos/cpm-capa.webp",
    coverAlt: "Cronograma em barras das cinco fases, com o caminho crítico em destaque",
    coverFit: "contain",
  },
  {
    title: "K-Means paralelo: OpenMP e CUDA",
    meta: "Computação Paralela · PUC Minas · 2025",
    description:
      "O mesmo K-Means em C++ sequencial, OpenMP na CPU, OpenMP offload e CUDA na GPU, sobre 581 mil pontos: até 3,7× mais rápido e uma análise dos gargalos.",
    artifacts: ["paper", "code"],
    tags: ["C++", "OpenMP", "CUDA"],
    icon: "cpu",
    page: "projetos/paralela.html",
    cover: "assets/projetos/academicos/paralela-capa.webp",
    coverAlt: "Barras com o tempo de execução das versões sequencial, OpenMP e CUDA do K-Means",
    coverFit: "contain",
  },
];

/* ---------- 2. HABILIDADES ----------
   Cada item: { name: "Nome exibido", icon: "chave-em-icons" }.
   Sem ícone específico? Use icon: "code".
*/
const skills = [
  {
    group: "Linguagens",
    items: [
      { name: "Python", icon: "python" },
      { name: "TypeScript / JavaScript", icon: "js" },
      { name: "SQL", icon: "database" },
      { name: "Java", icon: "java" },
      { name: "C++", icon: "code" },
      { name: "R", icon: "code" },
    ],
  },
  {
    group: "Front-end",
    items: [
      { name: "React", icon: "code" },
      { name: "Vite", icon: "code" },
      { name: "Tailwind CSS", icon: "css" },
      { name: "TanStack Query", icon: "code" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
    ],
  },
  {
    group: "Back-end e dados",
    items: [
      { name: "FastAPI", icon: "server" },
      { name: "PostgreSQL", icon: "database" },
      { name: "Supabase", icon: "database" },
      { name: "SQL Server", icon: "database" },
      { name: "MongoDB", icon: "database" },
      { name: "N8N", icon: "server" },
    ],
  },
  {
    group: "IA e ferramentas",
    items: [
      { name: "OpenCV", icon: "code" },
      { name: "scikit-learn", icon: "python" },
      { name: "RAG / LLMs", icon: "code" },
      { name: "Docker", icon: "tool" },
      { name: "Git", icon: "git" },
      { name: "Power BI", icon: "chart" },
    ],
  },
];

/* ---------- 3. ÍCONES SVG ----------
   SVGs inline simplificados (leves, sem requisições extras).
*/
const icons = {
  java: `<svg viewBox="0 0 24 24" fill="none" stroke="#e76f00" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h12v3a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M17 13h1.5a2 2 0 0 1 0 4H17"/><path d="M9 3c-1 1.2 1 2-.2 3.5M12.5 3c-1 1.2 1 2-.2 3.5" stroke="#5382a1"/></svg>`,
  js: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="3" fill="#f7df1e"/><text x="12.5" y="18.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="11" fill="#000">JS</text></svg>`,
  python: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.9 2C7 2 7.3 4.1 7.3 4.1v2.2h4.7V7H5.4S2 6.6 2 11.9s3 5.1 3 5.1h1.8v-2.5s-.1-3 2.9-3h4.9s2.8 0 2.8-2.7V4.5S17.8 2 11.9 2zM9.3 3.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" fill="#3776ab"/><path d="M12.1 22c4.9 0 4.6-2.1 4.6-2.1v-2.2H12V17h6.6s3.4.4 3.4-4.9-3-5.1-3-5.1h-1.8v2.5s.1 3-2.9 3H9.4s-2.8 0-2.8 2.7v4.3S6.2 22 12.1 22zm2.6-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" fill="#ffd43b"/></svg>`,
  html: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2h18l-1.6 18L12 22l-7.4-2z" fill="#e34f26"/><path d="M12 4v16.2l6-1.7L19.3 4z" fill="#ef652a"/><path d="M7.5 7h9l-.2 2.2H9.9l.2 2.3h6l-.5 5.2L12 17.8l-3.6-1-.2-2.6h2.2l.1 1.1 1.5.4 1.5-.4.2-1.8H8.3z" fill="#fff"/></svg>`,
  css: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2h18l-1.6 18L12 22l-7.4-2z" fill="#1572b6"/><path d="M12 4v16.2l6-1.7L19.3 4z" fill="#33a9dc"/><path d="M16.6 7H7.5l.2 2.2h6.5l-.2 2.3H8l.2 2.2h5.3l-.3 2.2-1.2.4-1.3-.4-.1-1.1H8.4l.2 2.6 3.4 1 3.5-1z" fill="#fff"/></svg>`,
  git: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 11 13 .5a1.6 1.6 0 0 0-2.2 0L8.6 2.7l2.8 2.8a1.9 1.9 0 0 1 2.4 2.4l2.7 2.7a1.9 1.9 0 1 1-1.1 1.1l-2.5-2.5v6.6a1.9 1.9 0 1 1-1.6-.1V9a1.9 1.9 0 0 1-1-2.5L7.5 3.7.5 10.8a1.6 1.6 0 0 0 0 2.2L11 23.5a1.6 1.6 0 0 0 2.2 0l10.4-10.4a1.6 1.6 0 0 0 0-2.2z" fill="#f05032"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>`,
  server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg>`,
  database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>`,
  tool: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/></svg>`,
  tennis: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 4.9a10 10 0 0 1 0 14.2M19 4.9a10 10 0 0 0 0 14.2"/></svg>`,
  drop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.7S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.7 12 2.7z"/><path d="M9 15a3 3 0 0 0 3 3"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  route: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/></svg>`,
  ball: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m12 7 4.3 3.1-1.6 5h-5.4l-1.6-5z"/><path d="M12 7V2.5M16.3 10.1l4.3-1.4M14.7 15.1l2.7 3.7M9.3 15.1l-2.7 3.7M7.7 10.1 3.4 8.7"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15v3M11 10v8M15 12v6M19 6v12"/></svg>`,
  gantt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h8M8 12h9M14 18h6"/><path d="M3 3v18"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>`,
  external: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
};

/* =========================================================
   Lógica do site (não precisa editar abaixo)
   ========================================================= */

const getIcon = (key) => icons[key] || icons.code;

// Escapa texto para evitar HTML indesejado vindo dos arrays
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;
  grid.innerHTML = skills
    .map(
      (g) => `
      <div class="skill-group reveal">
        <h3>${esc(g.group)}</h3>
        <ul class="skill-list">
          ${g.items.map((s) => `<li class="skill">${getIcon(s.icon)}${esc(s.name)}</li>`).join("")}
        </ul>
      </div>`
    )
    .join("");
}

// Links de código/demo (usados no card e no modal)
function projectLinks(p) {
  return [
    p.repo &&
      `<a href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer" aria-label="Repositório de ${esc(p.title)} (abre em nova aba)">${icons.github.replace("<svg", '<svg width="18" height="18"')} Código</a>`,
    !p.repo && p.private && `<span class="private-note">${icons.lock} Repositório privado</span>`,
    p.demo &&
      `<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer" aria-label="Demo de ${esc(p.title)} (abre em nova aba)">${icons.external} Demo</a>`,
  ]
    .filter(Boolean)
    .join("");
}

const listHtml = (items, cls) =>
  items && items.length ? `<ul class="${cls}">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "";

const tagsHtml = (tags) =>
  `<ul class="tags" aria-label="Tecnologias">${tags.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>`;

const iconBox = (p) =>
  `<div class="project-icon">${getIcon(p.icon).replace("<svg", '<svg width="24" height="24"')}</div>`;

/* O título é um <button> cujo ::after cobre o card inteiro,
   então clicar em qualquer parte do card abre o modal. */
function projectCard(p) {
  const index = projects.indexOf(p);
  const links = projectLinks(p);
  const opener = p.page
    ? `<a class="card-open" href="${esc(p.page)}">${esc(p.title)}</a>`
    : `<button type="button" class="card-open" data-project="${index}" aria-haspopup="dialog">${esc(p.title)}</button>`;
  const cover = p.cover
    ? `<div class="project-cover"><img src="${esc(p.cover)}" alt="${esc(p.coverAlt || "")}" width="720" height="450" loading="lazy" decoding="async" /></div>`
    : "";
  return `
  <article class="project-card reveal${p.featured ? " featured" : ""}${p.cover ? " has-cover" : ""}">
    ${cover}
    <div class="project-head">
      ${iconBox(p)}
      ${p.featured ? '<span class="badge">Destaque</span>' : ""}
    </div>
    <h3>${opener}</h3>
    ${p.tagline ? `<p class="tagline">${esc(p.tagline)}</p>` : ""}
    <p>${esc(p.description)}</p>
    ${listHtml(p.highlights, "highlights")}
    ${tagsHtml(p.tags)}
    <div class="project-links">
      ${links}
      <span class="details-hint" aria-hidden="true">${p.page ? "Ver estudo de caso →" : "Ver detalhes →"}</span>
    </div>
  </article>`;
}

// Projetos com featured: true vão para a grade de destaque; o resto, para a grade normal
function renderProjects() {
  const featuredGrid = document.getElementById("projects-featured");
  const grid = document.getElementById("projects-grid");
  if (featuredGrid) featuredGrid.innerHTML = projects.filter((p) => p.featured).map(projectCard).join("");
  if (grid) grid.innerHTML = projects.filter((p) => !p.featured).map(projectCard).join("");
}

/* Modal de detalhes do projeto (<dialog> nativo: Esc fecha e o foco fica preso dentro) */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const content = document.getElementById("modal-content");
  if (!modal || typeof modal.showModal !== "function") return;
  let opener = null;

  const section = (title, body) => (body ? `<section class="modal-section"><h3>${title}</h3>${body}</section>` : "");

  const open = (p, trigger) => {
    const d = p.details || {};
    const about = (d.about && d.about.length ? d.about : [p.description]).map((t) => `<p>${esc(t)}</p>`).join("");
    const links = projectLinks(p);

    content.innerHTML = `
      <header class="modal-header">
        ${iconBox(p)}
        <div>
          <h2 id="modal-title">${esc(p.title)}</h2>
          ${p.tagline ? `<p class="tagline">${esc(p.tagline)}</p>` : ""}
        </div>
      </header>
      ${section("Sobre o projeto", about)}
      ${section("Funcionalidades", listHtml(d.features || p.highlights, "highlights"))}
      ${section("Arquitetura e decisões", listHtml(d.tech, "highlights"))}
      ${section("Meu papel", d.role ? `<p>${esc(d.role)}</p>` : "")}
      ${section("Tecnologias", tagsHtml(p.tags))}
      ${links ? `<div class="project-links modal-links">${links}</div>` : ""}`;

    opener = trigger;
    modal.showModal();
    modal.scrollTop = 0;
    document.body.classList.add("modal-open");
  };

  document.getElementById("projetos")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".card-open");
    if (btn) open(projects[Number(btn.dataset.project)], btn);
  });

  modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
  // Clique fora da caixa (no fundo escurecido) fecha o modal
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (opener) opener.focus();
  });
}

/* Tema claro/escuro com preferência salva no localStorage */
function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="theme-color"]');

  const apply = (theme) => {
    root.setAttribute("data-theme", theme);
    const next = theme === "dark" ? "claro" : "escuro";
    btn.setAttribute("aria-label", `Alternar para tema ${next}`);
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0b0d12" : "#f7f8fb");
  };

  apply(root.getAttribute("data-theme") || "dark");

  btn.addEventListener("click", () => {
    const theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(theme);
    try { localStorage.setItem("theme", theme); } catch (e) {}
  });
}

/* Menu hambúrguer (mobile) */
function initMenu() {
  const btn = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-links");

  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };

  btn.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) { setOpen(false); btn.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("open") && !e.target.closest(".nav")) setOpen(false);
  });
}

/* Borda na navegação ao rolar + link ativo da seção visível */
function initScrollSpy() {
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Só links para âncoras desta página (nas páginas de projeto eles apontam para ../index.html#...)
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          const active = a.getAttribute("href") === `#${entry.target.id}`;
          a.classList.toggle("active", active);
          if (active) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

/* Fade-in ao rolar */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* Zoom das capturas nas páginas de projeto: <button class="zoom" data-full="..."> abre o lightbox */
function initLightbox() {
  const box = document.getElementById("lightbox");
  if (!box || typeof box.showModal !== "function") return;
  const img = box.querySelector("img");
  const cap = box.querySelector("figcaption");
  let opener = null;

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".zoom");
    if (!btn) return;
    const thumb = btn.querySelector("img");
    img.src = btn.dataset.full;
    img.alt = thumb ? thumb.alt : "";
    cap.textContent = btn.dataset.caption || (thumb ? thumb.alt : "");
    opener = btn;
    box.showModal();
    document.body.classList.add("modal-open");
  });
  box.addEventListener("click", (e) => { if (e.target === box || e.target.closest(".modal-close")) box.close(); });
  box.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    img.removeAttribute("src");
    if (opener) opener.focus();
  });
}

/* Vídeo leve: troca a capa pelo player do YouTube só quando a pessoa clica */
function initVideos() {
  document.querySelectorAll(".video[data-yt]").forEach((box) => {
    const btn = box.querySelector(".video-play");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const start = box.dataset.start ? `&start=${box.dataset.start}` : "";
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1&rel=0${start}`;
      iframe.title = box.dataset.title || "Vídeo";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      box.replaceChildren(iframe);
      iframe.focus();
    });
  });
}

/* Dica dos gráficos: qualquer elemento com data-tip mostra o texto ao passar o mouse ou focar */
function initChartTips() {
  const marks = document.querySelectorAll(".chart [data-tip]");
  if (!marks.length) return;
  const tip = document.createElement("div");
  tip.className = "chart-tip";
  tip.setAttribute("role", "status");
  document.body.appendChild(tip);

  const place = (x, y) => {
    const r = tip.getBoundingClientRect();
    const left = Math.min(Math.max(8, x + 14), window.innerWidth - r.width - 8);
    const top = y - r.height - 14 < 8 ? y + 18 : y - r.height - 14;
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  };
  const show = (el, x, y) => {
    tip.textContent = el.dataset.tip;
    tip.classList.add("show");
    place(x, y);
  };
  const hide = () => tip.classList.remove("show");

  marks.forEach((el) => {
    el.addEventListener("pointermove", (e) => show(el, e.clientX, e.clientY));
    el.addEventListener("pointerleave", hide);
    el.addEventListener("focus", () => {
      const r = el.getBoundingClientRect();
      show(el, r.left + r.width / 2, r.top);
    });
    el.addEventListener("blur", hide);
  });
  window.addEventListener("scroll", hide, { passive: true });
}

/* Pesquisa e trabalhos acadêmicos: cards da home a partir do array `research` */
function renderResearch() {
  const grid = document.getElementById("research-grid");
  if (!grid) return;
  const chip = { video: ["Vídeo", "play"], paper: ["Artigo", "doc"], code: ["Código", "github"] };
  grid.innerHTML = research
    .map((r) => `
      <article class="project-card research-card reveal${r.cover ? " has-cover" : ""}">
        ${r.cover ? `<div class="project-cover${r.coverFit === "contain" ? " contain" : ""}"><img src="${esc(r.cover)}" alt="${esc(r.coverAlt || "")}" width="720" height="450" loading="lazy" decoding="async" /></div>` : ""}
        <div class="project-head">${iconBox(r)}</div>
        <h3><a class="card-open" href="${esc(r.page)}">${esc(r.title)}</a></h3>
        <p class="research-meta">${esc(r.meta)}</p>
        <p>${esc(r.description)}</p>
        <ul class="artifacts" aria-label="O que tem neste trabalho">
          ${r.artifacts.map((a) => `<li class="artifact">${getIcon(chip[a][1])}${chip[a][0]}</li>`).join("")}
        </ul>
        ${tagsHtml(r.tags)}
        <div class="project-links"><span class="details-hint" aria-hidden="true">Ver trabalho →</span></div>
      </article>`)
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  renderProjects();
  renderResearch();
  initProjectModal();
  initLightbox();
  initVideos();
  initChartTips();
  initTheme();
  initMenu();
  initScrollSpy();
  initReveal();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
