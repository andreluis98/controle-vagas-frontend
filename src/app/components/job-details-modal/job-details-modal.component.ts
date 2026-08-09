import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobItem, JobStage, ALL_STAGES, STAGE_CONFIGS } from '../../models/types';
import { formatDateToBR, getRelativeTimeLabel, sanitizeUrl } from '../../utils/date.utils';

@Component({
  selector: 'app-job-details-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './job-details-modal.component.html',
})
export class JobDetailsModalComponent {
  isOpen = input.required<boolean>();
  job = input<JobItem | null>(null);
  closeModal = output<void>();
  editJob = output<JobItem>();
  deleteJob = output<JobItem>();
  changeStage = output<{ id: string; stage: JobStage }>();

  readonly ALL_STAGES = ALL_STAGES;
  readonly STAGE_CONFIGS = STAGE_CONFIGS;

  formatDate = formatDateToBR;
  relativeTime = getRelativeTimeLabel;
  safeUrl = sanitizeUrl;

  onChangeStage(event: Event): void {
    const job = this.job();
    if (!job) return;
    const value = (event.target as HTMLSelectElement).value as JobStage;
    this.changeStage.emit({ id: job.id, stage: value });
  }

  onEdit(): void {
    const job = this.job();
    if (job) {
      this.closeModal.emit();
      this.editJob.emit(job);
    }
  }

  onDelete(): void {
    const job = this.job();
    if (job) {
      this.closeModal.emit();
      this.deleteJob.emit(job);
    }
  }
}
