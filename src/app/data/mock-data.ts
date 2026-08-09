import { JobItem, EmploymentStatus } from '../models/types';

export const INITIAL_JOBS: JobItem[] = [
  {
    id: 'job-1',
    title: 'Desenvolvedor Frontend React Senior',
    company: 'TechVita Soluções',
    appliedDate: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    description: 'Atuação na construção de interfaces modernas com React 19, TypeScript e Tailwind CSS. Foco em alta performance, acessibilidade e consumo de APIs REST/GraphQL.',
    link: 'https://linkedin.com/jobs/view/1234567890',
    stage: 'Entrevista técnica',
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    workMode: 'Remoto',
    salary: 'R$ 10.000 - R$ 13.000',
    location: 'São Paulo, SP (Remoto)'
  },
  {
    id: 'job-2',
    title: 'Desenvolvedor Full Stack Node.js/React',
    company: 'Fintech NeonPay',
    appliedDate: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    description: 'Desenvolvimento de microsserviços em Node.js e dashboards financeiros em React. Testes unitários com Vitest/Jest.',
    link: 'https://gupy.io/job/987654321',
    stage: 'Oferta recebida',
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    workMode: 'Híbrido',
    salary: 'R$ 12.500',
    location: 'Campinas, SP'
  },
  {
    id: 'job-3',
    title: 'Engenheiro de Software Frontend',
    company: 'Global Digital Labs',
    appliedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    description: 'Vaga para time internacional. Necessário inglês avançado e domínio em arquitetura de micromanifestos e design system.',
    link: 'https://glassdoor.com.br/job/11223344',
    stage: 'Triagem',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    workMode: 'Remoto',
    location: 'Global (Remoto)'
  },
  {
    id: 'job-4',
    title: 'Tech Lead Frontend',
    company: 'Sistemas Inovadores',
    appliedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    description: 'Liderança técnica de squad com 6 desenvolvedores, definição de padrões de arquitetura e code review.',
    link: 'https://catho.com.br/vagas/tech-lead-123',
    stage: 'Entrevista RH',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    workMode: 'Presencial',
    location: 'Curitiba, PR'
  },
  {
    id: 'job-5',
    title: 'Desenvolvedor Web Pleno',
    company: 'Agência Criativa Digital',
    appliedDate: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    description: 'Criação de e-commerces e landing pages institucionais.',
    link: 'https://vagas.com.br/vaga-12345',
    stage: 'Reprovado',
    createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    workMode: 'Remoto',
    location: 'Remoto'
  }
];

export const INITIAL_EMPLOYMENT_STATUS: EmploymentStatus = {
  isEmployed: false,
  lastExperienceDate: new Date(Date.now() - 42 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
};
