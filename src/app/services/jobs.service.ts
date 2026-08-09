import { Injectable, inject, signal, computed } from '@angular/core';
import { JobItem, JobStage, EmploymentStatus, FilterState } from '../models/types';
import { JobApiService } from './job-api.service';
import { EmploymentStatusApiService } from './employment-status-api.service';
import { AppError } from './api-error.service';

export type LoadingState = 'idle' | 'loading' | 'error';

@Injectable({ providedIn: 'root' })
export class JobsService {
  private jobApi    = inject(JobApiService);
  private statusApi = inject(EmploymentStatusApiService);

  // ── UI State (signals) ───────────────────────────────────────────────────
  readonly jobs             = signal<JobItem[]>([]);
  readonly employmentStatus = signal<EmploymentStatus | null>(null);
  readonly loadingJobs      = signal<LoadingState>('idle');
  readonly loadingStatus    = signal<LoadingState>('idle');
  readonly filters          = signal<FilterState>({
    search:   '',
    stage:    'TODOS',
    sortBy:   'date_desc',
    viewMode: 'cards',
  });

  // ── Derived ──────────────────────────────────────────────────────────────
  readonly filteredJobs = computed(() => {
    const f = this.filters();
    return this.jobs()
      .filter(job => {
        if (f.search.trim()) {
          const q = f.search.toLowerCase();
          if (
            !job.title.toLowerCase().includes(q) &&
            !job.company.toLowerCase().includes(q) &&
            !job.description?.toLowerCase().includes(q) &&
            !job.location?.toLowerCase().includes(q)
          ) return false;
        }
        if (f.stage !== 'TODOS' && job.stage !== f.stage) return false;
        return true;
      })
      .sort((a, b) => {
        const f2 = this.filters();
        if (f2.sortBy === 'date_desc') return new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime();
        if (f2.sortBy === 'date_asc')  return new Date(a.appliedDate).getTime() - new Date(b.appliedDate).getTime();
        if (f2.sortBy === 'company')   return a.company.localeCompare(b.company);
        if (f2.sortBy === 'title')     return a.title.localeCompare(b.title);
        return 0;
      });
  });

  // ── Bootstrap: carrega dados da API ao iniciar ────────────────────────────
  loadAll(): void {
    this.loadJobs();
    this.loadStatus();
  }

  loadJobs(): void {
    this.loadingJobs.set('loading');
    this.jobApi.getAll().subscribe({
      next: list => {
        this.jobs.set(list);
        this.loadingJobs.set('idle');
      },
      error: () => this.loadingJobs.set('error'),
    });
  }

  loadStatus(): void {
    this.loadingStatus.set('loading');
    this.statusApi.get().subscribe({
      next: s => {
        this.employmentStatus.set(s);
        this.loadingStatus.set('idle');
      },
      error: () => this.loadingStatus.set('error'),
    });
  }

  // ── CRUD com callback de resultado ───────────────────────────────────────
  addJob(
    data: Omit<JobItem, 'id' | 'createdAt' | 'updatedAt'>,
    onSuccess: (job: JobItem) => void,
    onError: (err: AppError) => void,
  ): void {
    this.jobApi.create(data).subscribe({
      next: created => {
        this.jobs.update(prev => [created, ...prev]);
        onSuccess(created);
      },
      error: onError,
    });
  }

  updateJob(
    id: string,
    data: Omit<JobItem, 'id' | 'createdAt' | 'updatedAt'>,
    onSuccess: (job: JobItem) => void,
    onError: (err: AppError) => void,
  ): void {
    this.jobApi.update(id, data).subscribe({
      next: updated => {
        this.jobs.update(prev => prev.map(j => j.id === id ? updated : j));
        onSuccess(updated);
      },
      error: onError,
    });
  }

  deleteJob(
    id: string,
    onSuccess: () => void,
    onError: (err: AppError) => void,
  ): void {
    this.jobApi.delete(id).subscribe({
      next: () => {
        this.jobs.update(prev => prev.filter(j => j.id !== id));
        onSuccess();
      },
      error: onError,
    });
  }

  changeStage(
    id: string,
    stage: JobStage,
    onSuccess: (job: JobItem) => void,
    onError: (err: AppError) => void,
  ): void {
    this.jobApi.updateStage(id, stage).subscribe({
      next: updated => {
        this.jobs.update(prev => prev.map(j => j.id === id ? updated : j));
        onSuccess(updated);
      },
      error: onError,
    });
  }

  updateEmploymentStatus(
    status: EmploymentStatus,
    onSuccess: (s: EmploymentStatus) => void,
    onError: (err: AppError) => void,
  ): void {
    this.statusApi.update(status).subscribe({
      next: updated => {
        this.employmentStatus.set(updated);
        onSuccess(updated);
      },
      error: onError,
    });
  }

  // ── Filtros (local, sem HTTP) ─────────────────────────────────────────────
  updateFilters(partial: Partial<FilterState>): void {
    this.filters.update(prev => ({ ...prev, ...partial }));
  }
}
