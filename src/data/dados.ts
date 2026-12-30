const github = "https://github.com/GabrielAlb155";


export const perfil = {
  nome: "Gabriel Albuquerque Silva",
  cargo: "Desenvolvedor Front-end",
  resumo:
    "Crio aplicações responsivas com React, Next.js e TypeScript e sigo avançando para o back-end com Java. Busco minha primeira oportunidade na área.",
  sobre:
    "Estudo Full Stack Java na EBAC. No front-end, construí projetos como uma PWA, um sistema em micro frontends e uma aplicação com testes automatizados e CI/CD. Agora começo minha jornada no back-end.",
  foto: "foto.jpg", // coloque a foto em public/
  email: "gabrielalbuquerquesilva6@gmail.com",
  linkedin: "https://www.linkedin.com/in/gabriel-albuquerque-642782279/",
  github,
};

export const projetos = [
  {
    titulo: "Sistema de Pedidos",
    descricao: "Aplicação de pedidos dividida em micro frontends.",
    tecnologias: ["React", "Micro Frontends"],
    imagem: "projetos/pedidos.png",
    repo: `${github}/sistema-pedidos`,
    demo: "",
  },
  {
    titulo: "Diário de Bordo",
    descricao: "Diário em formato PWA, instalável no celular e no PC.",
    tecnologias: ["PWA", "JavaScript"],
    imagem: "projetos/diario.png",
    repo: `${github}/diario-de-bordo`,
    demo: "https://gabrielalb155.github.io/diario-de-bordo/",
  },
  {
    titulo: "Lista de Tarefas",
    descricao: "Lista de tarefas com testes unitários e pipeline de CI/CD.",
    tecnologias: ["Next.js", "TypeScript", "Jest", "GitHub Actions"],
    imagem: "projetos/tarefas.png",
    repo: `${github}/lista-tarefas-cicd`,
    demo: "",
  },
  {
    titulo: "Portal de Viagens",
    descricao: "Portal de viagens com foco em otimização de performance.",
    tecnologias: ["Performance Web"],
    imagem: "projetos/viagens.png",
    repo: `${github}/portal-viagens-performance`,
    demo: "",
  },
];

export const habilidades = {
  "Fundamentos": ["HTML5", "CSS3", "JavaScript", "TypeScript"],
  "Front-end": ["React", "Next.js", "Sass", "Tailwind", "Bootstrap"],
  "Qualidade e entrega": ["Jest", "Testing Library", "Git", "GitHub Actions"],
  "Competências": ["[ex.: Trabalho em equipe]", "Metodologias ágeis"],
};