import {
  ApiJobResponse,
  ApiJobPayload,
  ApiJobStage,
  ApiWorkMode,
  ApiEmploymentStatusResponse,
  ApiEmploymentStatusPayload,
} from './api.models';
import { JobItem, JobStage, EmploymentStatus } from './types';

// ── JobStage: front → API ────────────────────────────────────────────────────

const FRONT_TO_API_STAGE: Record<JobStage, ApiJobStage> = {
  'Inscrito':            'INSCRITO',
  'Triagem':             'TRIAGEM',
  'Teste técnico':       'TESTE_TECNICO',
  'Entrevista RH':       'ENTREVISTA_RH',
  'Entrevista técnica':  'ENTREVISTA_TECNICA',
  'Entrevista final':    'ENTREVISTA_FINAL',
  'Oferta recebida':     'OFERTA_RECEBIDA',
  'Aprovado':            'APROVADO',
  'Reprovado':           'REPROVADO',
  'Desistência':         'DESISTENCIA',
};

const API_TO_FRONT_STAGE: Record<ApiJobStage, JobStage> = {
  'INSCRITO':           'Inscrito',
  'TRIAGEM':            'Triagem',
  'TESTE_TECNICO':      'Teste técnico',
  'ENTREVISTA_RH':      'Entrevista RH',
  'ENTREVISTA_TECNICA': 'Entrevista técnica',
  'ENTREVISTA_FINAL':   'Entrevista final',
  'OFERTA_RECEBIDA':    'Oferta recebida',
  'APROVADO':           'Aprovado',
  'REPROVADO':          'Reprovado',
  'DESISTENCIA':        'Desistência',
};

// ── WorkMode: front → API ────────────────────────────────────────────────────

const FRONT_TO_API_WORKMODE: Record<string, ApiWorkMode> = {
  'Remoto':     'REMOTO',
  'Híbrido':    'HIBRIDO',
  'Presencial': 'PRESENCIAL',
};

const API_TO_FRONT_WORKMODE: Record<ApiWorkMode, 'Remoto' | 'Híbrido' | 'Presencial'> = {
  'REMOTO':     'Remoto',
  'HIBRIDO':    'Híbrido',
  'PRESENCIAL': 'Presencial',
};

// ── JobItem ──────────────────────────────────────────────────────────────────

export function apiJobToFront(api: ApiJobResponse): JobItem {
  return {
    id:          api.id,
    title:       api.title,
    company:     api.company,
    appliedDate: api.appliedDate,
    description: api.description ?? '',
    link:        api.link ?? '',
    stage:       API_TO_FRONT_STAGE[api.stage] ?? 'Inscrito',
    createdAt:   api.createdAt,
    updatedAt:   api.updatedAt,
    salary:      api.salary ?? undefined,
    location:    api.location ?? undefined,
    workMode:    api.workMode ? API_TO_FRONT_WORKMODE[api.workMode] : undefined,
  };
}

export function frontJobToApi(
  job: Omit<JobItem, 'id' | 'createdAt' | 'updatedAt'>
): ApiJobPayload {
  return {
    title:       job.title,
    company:     job.company,
    appliedDate: job.appliedDate,
    description: job.description,
    link:        job.link,
    stage:       FRONT_TO_API_STAGE[job.stage],
    salary:      job.salary ?? null,
    location:    job.location ?? null,
    workMode:    job.workMode ? FRONT_TO_API_WORKMODE[job.workMode] : null,
  };
}

export function frontStageToApi(stage: JobStage): ApiJobStage {
  return FRONT_TO_API_STAGE[stage];
}

// ── EmploymentStatus ─────────────────────────────────────────────────────────

export function apiStatusToFront(api: ApiEmploymentStatusResponse): EmploymentStatus {
  return {
    isEmployed:         api.isEmployed,
    lastExperienceDate: api.lastExperienceDate,
    employedSinceDate:  api.employedSinceDate ?? undefined,
    currentCompany:     api.currentCompany ?? undefined,
    currentRole:        api.currentRole ?? undefined,
  };
}

export function frontStatusToApi(
  status: EmploymentStatus
): ApiEmploymentStatusPayload {
  return {
    isEmployed:         status.isEmployed,
    lastExperienceDate: status.lastExperienceDate,
    employedSinceDate:  status.employedSinceDate ?? null,
    currentCompany:     status.currentCompany ?? null,
    currentRole:        status.currentRole ?? null,
  };
}
