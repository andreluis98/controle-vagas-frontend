/**
 * Modelos que espelham EXATAMENTE o contrato da API REST.
 * Separados dos tipos internos do front para isolar o mapeamento.
 */

// ── Enums da API ─────────────────────────────────────────────────────────────

export type ApiJobStage =
  | 'INSCRITO'
  | 'TRIAGEM'
  | 'TESTE_TECNICO'
  | 'ENTREVISTA_RH'
  | 'ENTREVISTA_TECNICA'
  | 'ENTREVISTA_FINAL'
  | 'OFERTA_RECEBIDA'
  | 'APROVADO'
  | 'REPROVADO'
  | 'DESISTENCIA';

export type ApiWorkMode = 'REMOTO' | 'HIBRIDO' | 'PRESENCIAL';

// ── Corpo do POST/PUT /jobs ───────────────────────────────────────────────────

export interface ApiJobPayload {
  title: string;
  company: string;
  appliedDate: string;       // YYYY-MM-DD
  description: string;
  link: string;
  stage: ApiJobStage;
  salary?: string | null;
  location?: string | null;
  workMode?: ApiWorkMode | null;
}

// ── Resposta GET/POST/PUT /jobs ───────────────────────────────────────────────

export interface ApiJobResponse extends ApiJobPayload {
  id: string;
  createdAt: string;         // ISO 8601
  updatedAt: string;         // ISO 8601
}

// ── PATCH /jobs/{id}/stage ───────────────────────────────────────────────────

export interface ApiStagePatch {
  stage: ApiJobStage;
}

// ── GET/PUT /employment-status ───────────────────────────────────────────────

export interface ApiEmploymentStatusPayload {
  isEmployed: boolean;
  lastExperienceDate: string;        // sempre obrigatório
  employedSinceDate?: string | null; // obrigatório quando isEmployed = true
  currentCompany?: string | null;
  currentRole?: string | null;
}

export interface ApiEmploymentStatusResponse extends ApiEmploymentStatusPayload {
  daysUnemployed: number | null;     // calculado pelo servidor, só leitura
}

// ── Resposta de erro padrão ───────────────────────────────────────────────────

export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  fields?: Record<string, string>;  // presente apenas em 400 de validação
}
