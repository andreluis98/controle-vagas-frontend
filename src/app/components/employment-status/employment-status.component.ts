import { Component, input, output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmploymentStatus } from '../../models/types';
import { calculateDaysUnemployed, formatDateToBR } from '../../utils/date.utils';
import { EmploymentCalendarComponent } from '../employment-calendar/employment-calendar.component';

@Component({
  selector: 'app-employment-status',
  standalone: true,
  imports: [CommonModule, FormsModule, EmploymentCalendarComponent],
  templateUrl: './employment-status.component.html',
})
export class EmploymentStatusComponent {
  status = input.required<EmploymentStatus>();
  statusChange = output<EmploymentStatus>();

  showCalendar = false;

  daysInfo = computed(() => calculateDaysUnemployed(this.status().lastExperienceDate));
  formattedDate = computed(() => formatDateToBR(this.status().lastExperienceDate));
  todayStr = new Date().toISOString().split('T')[0];

  toggleEmployed(isEmployed: boolean): void {
    const updated: EmploymentStatus = { ...this.status(), isEmployed };
    if (isEmployed && !updated.employedSinceDate) {
      updated.employedSinceDate = this.todayStr;
    }
    this.statusChange.emit(updated);
  }

  onLastDateChange(value: string): void {
    this.statusChange.emit({ ...this.status(), lastExperienceDate: value });
  }

  onEmployedSinceDateChange(value: string): void {
    this.statusChange.emit({ ...this.status(), employedSinceDate: value });
  }

  onCurrentCompanyChange(value: string): void {
    this.statusChange.emit({ ...this.status(), currentCompany: value });
  }

  onCurrentRoleChange(value: string): void {
    this.statusChange.emit({ ...this.status(), currentRole: value });
  }

  employedDays = computed(() => {
    const since = this.status().employedSinceDate;
    if (!since) return null;
    return calculateDaysUnemployed(since);
  });
}
