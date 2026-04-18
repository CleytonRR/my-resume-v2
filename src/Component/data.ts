export type Profile = {
  name: string;
  bio: string;
  avatar: string;
  githubUrl: string;
  linkedinUrl: string;
};

export type Project = {
  name: string;
  description: string;
  language: string;
  url: string;
  image: string;
};

export const profile: Profile = {
  name: "Cleyton Furtado",
  bio: "JavaScript | React.js | Next.js | TypeScript | Node.js | Tailwind | NestJS | React Native | Jest | Docker | GCP | AWS",
  avatar: "https://avatars.githubusercontent.com/u/15960777?v=4",
  githubUrl: "https://github.com/CleytonRR",
  linkedinUrl: "https://www.linkedin.com/in/cleyton-furtado/",
};

export const projects: Project[] = [
  {
    name: "nextjs-authentication",
    description: "Fluxo de autenticacao com Next.js e TypeScript.",
    language: "TypeScript",
    url: "https://github.com/CleytonRR/nextjs-authentication",
    image:
      "https://opengraph.githubassets.com/1/CleytonRR/nextjs-authentication",
  },
  {
    name: "my-contacts",
    description:
      "Gerenciador de contatos com Node.js, Postgres, Docker e React.",
    language: "JavaScript",
    url: "https://github.com/CleytonRR/my-contacts",
    image: "https://opengraph.githubassets.com/1/CleytonRR/my-contacts",
  },
  {
    name: "query-the-stranger",
    description: "Aplicacao de catalogo de filmes com interface intuitiva.",
    language: "TypeScript",
    url: "https://github.com/CleytonRR/query-the-stranger",
    image: "https://opengraph.githubassets.com/1/CleytonRR/query-the-stranger",
  },
  {
    name: "ecommerce",
    description: "Projeto de e-commerce com Vue.js, Nuxt.js, Jest e Cypress.",
    language: "JavaScript",
    url: "https://github.com/CleytonRR/ecommerce",
    image: "https://opengraph.githubassets.com/1/CleytonRR/ecommerce",
  },
  {
    name: "security-",
    description: "Backend da aplicacao Security Plus usando Node.js e Express.",
    language: "JavaScript",
    url: "https://github.com/CleytonRR/security-",
    image: "https://opengraph.githubassets.com/1/CleytonRR/security-",
  },
  {
    name: "chat-flask-socketio",
    description: "Sistema de chat em tempo real com Flask e Socket.IO.",
    language: "Python",
    url: "https://github.com/CleytonRR/chat-flask-socketio",
    image: "https://opengraph.githubassets.com/1/CleytonRR/chat-flask-socketio",
  },
];
