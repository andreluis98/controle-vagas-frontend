import { Component, inject, signal, OnInit, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobsService } from './services/jobs.service';
import { AppError } from './services/api-error.service';
import { JobItem, JobStage, EmploymentStatus, FilterState } from './models/types';

import { HeaderComponent } from './components/header/header.component';
import { EmploymentStatusComponent } from './components/employment-status/employment-status.component';
import { DashboardStatsComponent } from './components/dashboard-stats/dashboard-stats.component';
import { FilterBarComponent } from './components/filter-bar/filter-bar.component';
import { JobCardComponent } from './components/job-card/job-card.component';
import { JobTableComponent } from './components/job-table/job-table.component';
import { JobFormModalComponent } from './components/job-form-modal/job-form-modal.component';
import { JobDetailsModalComponent } from './components/job-details-modal/job-details-modal.component';
import { ConfirmDeleteModalComponent } from './components/confirm-delete-modal/confirm-delete-modal.component';
import { ImportExportModalComponent } from './components/import-export-modal/import-export-modal.component';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    EmploymentStatusComponent,
    DashboardStatsComponent,
    FilterBarComponent,
    JobCardComponent,
    JobTableComponent,
    JobFormModalComponent,
    JobDetailsModalComponent,
    ConfirmDeleteModalComponent,
    ImportExportModalComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  readonly svc = inject(JobsService);

  // Referência ao modal de formulário para injetar erros de campo da API
  formModal = viewChild(JobFormModalComponent);

  // ── Modal state ───────────────────────────────────────────────────────────
  isFormOpen    = signal(false);
  isSavingJob   = signal(false);
  editingJob    = signal<JobItem | null>(null);
  selectedJob   = signal<JobItem | null>(null);
  jobToDelete   = signal<JobItem | null>(null);
  isDeletingJob = signal(false);
  importExportMode = signal<'export' | 'import' | null>(null);

  // ── Toasts ────────────────────────────────────────────────────────────────
  toasts = signal<Toast[]>([]);
  private toastCounter = 0;

  readonly currentYear = new Date().getFullYear();

  ngOnInit(): void {
    this.svc.loadAll();
  }

  // ── Toast helpers ─────────────────────────────────────────────────────────
  private toast(message: string, type: Toast['type'] = 'success'): void {
    const id = ++this.toastCounter;
    this.toasts.update(t => [...t, { id, message, type }]);
    setTimeout(() => this.dismissToast(id), 4000);
  }

  dismissToast(id: number): void {
    this.toasts.update(t => t.filter(x => x.id !== id));
  }

  private toastError(err: AppError): void {
    this.toast(err.message, 'error');
  }

  // ── Job handlers ──────────────────────────────────────────────────────────
  openNewJob(): void {
    this.editingJob.set(null);
    this.isFormOpen.set(true);
  }

  onSaveJob(event: { data: Omit<JobItem, 'id' | 'createdAt' | 'updatedAt'>; editingId?: string }): void {
    this.isSavingJob.set(true);

    const onError = (err: AppError) => {
      this.isSavingJob.set(false);
      // Mapeia erros de campo para o formulário
      if (err.fields && Object.keys(err.fields).length > 0) {
        this.formModal()?.applyApiFieldErrors(err.fields);
      } else {
        this.toastError(err);
      }
    };

    if (event.editingId) {
      this.svc.updateJob(event.editingId, event.data,
        (updated) => {
          this.isSavingJob.set(false);
          this.isFormOpen.set(false);
          this.editingJob.set(null);
          // Atualiza job no modal de detalhes se estiver aberto
          if (this.selectedJob()?.id === updated.id) {
            this.selectedJob.set(updated);
          }
          this.toast('Candidatura atualizada com sucesso!');
        },
        onError,
      );
    } else {
      this.svc.addJob(event.data,
        () => {
          this.isSavingJob.set(false);
          this.isFormOpen.set(false);
          this.toast('Nova vaga cadastrada com sucesso!');
        },
        onError,
      );
    }
  }

  onEditJob(job: JobItem): void {
    this.editingJob.set(job);
    this.isFormOpen.set(true);
  }

  onDeleteJob(job: JobItem): void {
    this.jobToDelete.set(job);
  }

  onConfirmDelete(): void {
    const job = this.jobToDelete();
    if (!job) return;

    this.isDeletingJob.set(true);
    this.svc.deleteJob(
      job.id,
      () => {
        this.isDeletingJob.set(false);
        this.jobToDelete.set(null);
        if (this.selectedJob()?.id === job.id) this.selectedJob.set(null);
        this.toast('Vaga excluída com sucesso.');
      },
      (err) => {
        this.isDeletingJob.set(false);
        this.jobToDelete.set(null);
        this.toastError(err);
      },
    );
  }

  onChangeStage(event: { id: string; stage: JobStage }): void {
    this.svc.changeStage(
      event.id,
      event.stage,
      (updated) => {
        if (this.selectedJob()?.id === updated.id) {
          this.selectedJob.set(updated);
        }
        this.toast(`Etapa alterada para "${event.stage}"!`);
      },
      (err) => this.toastError(err),
    );
  }

  onUpdateEmploymentStatus(status: EmploymentStatus): void {
    this.svc.updateEmploymentStatus(
      status,
      () => this.toast('Status profissional atualizado!'),
      (err) => this.toastError(err),
    );
  }

  // ── Filtros ───────────────────────────────────────────────────────────────
  onFilterChange(partial: Partial<FilterState>): void {
    this.svc.updateFilters(partial);
  }

  onClearFilters(): void {
    this.svc.updateFilters({ search: '', stage: 'TODOS', sortBy: 'date_desc' });
  }
}
