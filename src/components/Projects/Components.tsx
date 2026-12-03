export interface Project {
  num: string
  name: string
  description: string
  stack: string[]
  github?: string
  demo?: string
  highlight?: boolean
}
 
export const projects: Project[] = [
   {
    num: '01',
    name: '1KMzinho - Inscrições em Corridas',
    description:
      'Plataforma de inscrições em corridas com checkout integrado ao Mercado Pago. API para controle de lotes e vagas, cupons, consulta de pedidos, solicitações de reembolso e relatórios.',
    stack: ['Node.js', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'Mercado Pago'],
    demo: 'https://1kmzinho.com.br',
    github: 'https://github.com/1kmzinhogit/api_1kmzinho',
    highlight: true,
  },
  {
    num: '02',
    name: 'agendaDev - Agenda Offline',
    description:
      'Aplicação Python offline que transforma arquivos TXT em cadernos, seções e páginas. Editor de notas com pesquisa, relatórios, persistência em JSON e backup com validação de integridade.',
    stack: ['Python', 'Flask', 'pywebview', 'PyInstaller', 'JSON'],
    github: 'https://github.com/brunokemel/agendaDev',
    highlight: true,
  },
  {
    num: '03',
    name: 'API de Usuários - FastAPI',
    description:
      'API REST para cadastro e gerenciamento de usuários, com CRUD, validação via Pydantic, persistência em MySQL com SQLAlchemy e documentação Swagger. Infraestrutura JWT preparada; login e proteção de rotas em desenvolvimento.',
    stack: ['Python', 'FastAPI', 'MySQL', 'SQLAlchemy', 'Pydantic'],
    github: 'https://github.com/brunokemel/api_crud',
  },
  {
    num: '04',
    name: 'Hermes Bridge - Integração de Agente',
    description:
      'API e conector Windows para integrar um chat web ao Hermes Agent, com fila, histórico em PostgreSQL e assinatura HMAC. A integração com a CLI do agente está em validação.',
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Drizzle', 'Vitest'],
    github: 'https://github.com/brunokemel/hermes_api',
  },
  {
    num: '05',
    name: 'Gerador de Planos de Aula',
    description:
      'Backend em TypeScript que integra a API Gemini para gerar planos de aula e salvar os resultados no Supabase, conectando IA generativa à persistência de dados.',
    stack: ['Node.js', 'TypeScript', 'Gemini API', 'Supabase'],
    github: 'https://github.com/brunokemel/Gerador-de-Planos',
  },
  {
    num: '06',
    name: 'PlayMusica - Player Desktop',
    description:
      'Reprodutor de áudio local para Windows com Python e PySide6. Organiza a biblioteca por pastas, oferece busca em tempo real e indexação em thread separada para manter a interface responsiva.',
    stack: ['Python', 'PySide6', 'Qt Multimedia', 'QThread', 'PyInstaller'],
    github: 'https://github.com/brunokemel/PlayerMusica',
  },
]
