export type JobStage =
  | 'Inscrito'
  | 'Triagem'
  | 'Teste técnico'
  | 'Entrevista RH'
  | 'Entrevista técnica'
  | 'Entrevista final'
  | 'Oferta recebida'
  | 'Aprovado'
  | 'Reprovado'
  | 'Desistência';

export interface StageConfig {
  label: JobStage;
  color: string;
  bgLight: string;
  badgeBg: string;
  textColor: string;
  borderColor: string;
  dotColor: string;
  category: 'active' | 'success' | 'danger' | 'neutral';
}

export const STAGE_CONFIGS: Record<JobStage, StageConfig> = {
  'Inscrito': {
    label: 'Inscrito',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    bgLight: 'bg-blue-50/50',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    textColor: 'text-blue-700',
    borderColor: 'border-blue-200',
    dotColor: 'bg-blue-500',
    category: 'active',
  },
  'Triagem': {
    label: 'Triagem',
    color: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    bgLight: 'bg-indigo-50/50',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    textColor: 'text-indigo-700',
    borderColor: 'border-indigo-200',
    dotColor: 'bg-indigo-500',
    category: 'active',
  },
  'Teste técnico': {
    label: 'Teste técnico',
    color: 'bg-sky-100 text-sky-800 border-sky-200',
    bgLight: 'bg-sky-50/50',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
    textColor: 'text-sky-700',
    borderColor: 'border-sky-200',
    dotColor: 'bg-sky-500',
    category: 'active',
  },
  'Entrevista RH': {
    label: 'Entrevista RH',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    bgLight: 'bg-purple-50/50',
    badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
    textColor: 'text-purple-700',
    borderColor: 'border-purple-200',
    dotColor: 'bg-purple-500',
    category: 'active',
  },
  'Entrevista técnica': {
    label: 'Entrevista técnica',
    color: 'bg-violet-100 text-violet-800 border-violet-200',
    bgLight: 'bg-violet-50/50',
    badgeBg: 'bg-violet-50 text-violet-700 border-violet-200',
    textColor: 'text-violet-700',
    borderColor: 'border-violet-200',
    dotColor: 'bg-violet-500',
    category: 'active',
  },
  'Entrevista final': {
    label: 'Entrevista final',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    bgLight: 'bg-amber-50/50',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
    textColor: 'text-amber-700',
    borderColor: 'border-amber-200',
    dotColor: 'bg-amber-500',
    category: 'active',
  },
  'Oferta recebida': {
    label: 'Oferta recebida',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    bgLight: 'bg-emerald-50/50',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    textColor: 'text-emerald-800',
    borderColor: 'border-emerald-300',
    dotColor: 'bg-emerald-500',
    category: 'success',
  },
  'Aprovado': {
    label: 'Aprovado',
    color: 'bg-green-100 text-green-800 border-green-300',
    bgLight: 'bg-green-50/50',
    badgeBg: 'bg-green-100 text-green-800 border-green-300',
    textColor: 'text-green-800',
    borderColor: 'border-green-300',
    dotColor: 'bg-green-600',
    category: 'success',
  },
  'Reprovado': {
    label: 'Reprovado',
    color: 'bg-rose-100 text-rose-800 border-rose-200',
    bgLight: 'bg-rose-50/50',
    badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
    textColor: 'text-rose-700',
    borderColor: 'border-rose-200',
    dotColor: 'bg-rose-500',
    category: 'danger',
  },
  'Desistência': {
    label: 'Desistência',
    color: 'bg-slate-100 text-slate-700 border-slate-200',
    bgLight: 'bg-slate-50/50',
    badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
    textColor: 'text-slate-700',
    borderColor: 'border-slate-200',
    dotColor: 'bg-slate-400',
    category: 'neutral',
  },
};

export const ALL_STAGES: JobStage[] = [
  'Inscrito',
  'Triagem',
  'Teste técnico',
  'Entrevista RH',
  'Entrevista técnica',
  'Entrevista final',
  'Oferta recebida',
  'Aprovado',
  'Reprovado',
  'Desistência',
];

export interface JobItem {
  id: string;
  title: string;
  company: string;
  appliedDate: string; // YYYY-MM-DD
  description: string;
  link: string;
  stage: JobStage;
  createdAt: string;
  updatedAt: string;
  salary?: string;
  location?: string;
  workMode?: 'Remoto' | 'Híbrido' | 'Presencial';
}

export interface EmploymentStatus {
  isEmployed: boolean;
  lastExperienceDate: string; // YYYY-MM-DD — data saída do último emprego
  employedSinceDate?: string; // YYYY-MM-DD — data entrada no emprego atual
  currentCompany?: string;
  currentRole?: string;
}

export interface FilterState {
  search: string;
  stage: string;
  sortBy: 'date_desc' | 'date_asc' | 'company' | 'title';
  viewMode: 'cards' | 'table';
}
