import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobItem, JobStage, ALL_STAGES, STAGE_CONFIGS } from '../../models/types';
import { formatDateToBR, sanitizeUrl } from '../../utils/date.utils';

@Component({
  selector: 'app-job-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './job-table.component.html',
})
export class JobTableComponent {
  jobs = input.required<JobItem[]>();
  viewDetails = output<JobItem>();
  editJob = output<JobItem>();
  deleteJob = output<JobItem>();
  changeStage = output<{ id: string; stage: JobStage }>();

  readonly ALL_STAGES = ALL_STAGES;
  readonly STAGE_CONFIGS = STAGE_CONFIGS;

  formatDate = formatDateToBR;
  safeUrl = sanitizeUrl;

  onChangeStage(event: Event, jobId: string): void {
    const value = (event.target as HTMLSelectElement).value as JobStage;
    this.changeStage.emit({ id: jobId, stage: value });
  }
}
