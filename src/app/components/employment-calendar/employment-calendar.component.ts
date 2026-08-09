import { Component, input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmploymentStatus } from '../../models/types';
import { todayStr } from '../../utils/date.utils';

interface CalendarDay {
  date: string;       // YYYY-MM-DD
  dayNum: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  status: 'unemployed' | 'employed' | 'future' | 'neutral';
}

@Component({
  selector: 'app-employment-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employment-calendar.component.html',
})
export class EmploymentCalendarComponent {
  status = input.required<EmploymentStatus>();

  today = todayStr();
  viewYear = signal(new Date().getFullYear());
  viewMonth = signal(new Date().getMonth()); // 0-indexed

  readonly WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  readonly MONTHS = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  monthLabel = computed(() => `${this.MONTHS[this.viewMonth()]} ${this.viewYear()}`);

  calendarDays = computed((): CalendarDay[] => {
    const year = this.viewYear();
    const month = this.viewMonth();
    const st = this.status();
    const today = this.today;

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startPad = firstDay.getDay(); // 0 = Sunday

    const days: CalendarDay[] = [];

    // Previous month padding
    for (let i = startPad - 1; i >= 0; i--) {
      const d = new Date(year, month, -i);
      days.push(this.buildDay(d, false, st, today));
    }

    // Current month days
    for (let d = 1; d <= lastDay.getDate(); d++) {
      days.push(this.buildDay(new Date(year, month, d), true, st, today));
    }

    // Next month padding to complete last row
    const remaining = 7 - (days.length % 7);
    if (remaining < 7) {
      for (let d = 1; d <= remaining; d++) {
        days.push(this.buildDay(new Date(year, month + 1, d), false, st, today));
      }
    }

    return days;
  });

  private buildDay(date: Date, isCurrentMonth: boolean, st: EmploymentStatus, today: string): CalendarDay {
    const dateStr = date.toISOString().split('T')[0];
    const isToday = dateStr === today;

    let status: CalendarDay['status'] = 'neutral';

    if (dateStr > today) {
      status = 'future';
    } else if (!st.isEmployed) {
      // Unemployed range: from lastExperienceDate to today
      if (st.lastExperienceDate && dateStr >= st.lastExperienceDate && dateStr <= today) {
        status = 'unemployed';
      }
    } else {
      // Employed: employedSinceDate → today = green; lastExperienceDate → day before employedSinceDate = red
      const empSince = st.employedSinceDate;
      if (empSince && dateStr >= empSince && dateStr <= today) {
        status = 'employed';
      } else if (st.lastExperienceDate && dateStr >= st.lastExperienceDate && (!empSince || dateStr < empSince)) {
        status = 'unemployed';
      }
    }

    return {
      date: dateStr,
      dayNum: date.getDate(),
      isCurrentMonth,
      isToday,
      status,
    };
  }

  prevMonth(): void {
    if (this.viewMonth() === 0) {
      this.viewMonth.set(11);
      this.viewYear.update(y => y - 1);
    } else {
      this.viewMonth.update(m => m - 1);
    }
  }

  nextMonth(): void {
    if (this.viewMonth() === 11) {
      this.viewMonth.set(0);
      this.viewYear.update(y => y + 1);
    } else {
      this.viewMonth.update(m => m + 1);
    }
  }

  goToToday(): void {
    this.viewYear.set(new Date().getFullYear());
    this.viewMonth.set(new Date().getMonth());
  }
}
