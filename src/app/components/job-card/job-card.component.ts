import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobItem, JobStage, ALL_STAGES, STAGE_CONFIGS } from '../../models/types';
import { formatDateToBR, getRelativeTimeLabel, sanitizeUrl } from '../../utils/date.utils';

@Component({
  selector: 'app-job-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './job-card.component.html',
})
export class JobCardComponent {
  job = input.required<JobItem>();
  viewDetails = output<JobItem>();
  editJob = output<JobItem>();
  deleteJob = output<JobItem>();
  changeStage = output<{ id: string; stage: JobStage }>();

  readonly ALL_STAGES = ALL_STAGES;
  readonly STAGE_CONFIGS = STAGE_CONFIGS;

  get stageConfig() { return STAGE_CONFIGS[this.job().stage] || STAGE_CONFIGS['Inscrito']; }
  get relativeTime() { return getRelativeTimeLabel(this.job().appliedDate); }
  get formattedDate() { return formatDateToBR(this.job().appliedDate); }
  get safeLink() { return sanitizeUrl(this.job().link); }

  onChangeStage(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as JobStage;
    this.changeStage.emit({ id: this.job().id, stage: value });
  }
}
