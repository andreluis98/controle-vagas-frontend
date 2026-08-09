import { Component, input, output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobItem, EmploymentStatus, ALL_STAGES, STAGE_CONFIGS, JobStage } from '../../models/types';
import { calculateDaysUnemployed } from '../../utils/date.utils';

@Component({
  selector: 'app-dashboard-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-stats.component.html',
})
export class DashboardStatsComponent {
  jobs = input.required<JobItem[]>();
  employmentStatus = input.required<EmploymentStatus>();
  selectedStageFilter = input.required<string>();
  selectStageFilter = output<string>();

  readonly ALL_STAGES = ALL_STAGES;
  readonly STAGE_CONFIGS = STAGE_CONFIGS;

  totalJobs = computed(() => this.jobs().length);

  stageCounts = computed(() => {
    const counts: Record<string, number> = {};
    for (const s of ALL_STAGES) {
      counts[s] = this.jobs().filter(j => j.stage === s).length;
    }
    return counts;
  });

  activeProcessCount = computed(() =>
    this.jobs().filter(j => {
      const cat = STAGE_CONFIGS[j.stage].category;
      return cat === 'active' || j.stage === 'Oferta recebida';
    }).length
  );

  successCount = computed(() =>
    this.jobs().filter(j => j.stage === 'Oferta recebida' || j.stage === 'Aprovado').length
  );

  daysInfo = computed(() => calculateDaysUnemployed(this.employmentStatus().lastExperienceDate));
}
