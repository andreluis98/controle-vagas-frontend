import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilterState, ALL_STAGES } from '../../models/types';

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-bar.component.html',
})
export class FilterBarComponent {
  filters = input.required<FilterState>();
  filteredCount = input.required<number>();
  totalCount = input.required<number>();
  filterChange = output<Partial<FilterState>>();
  clearFilters = output<void>();

  readonly ALL_STAGES = ALL_STAGES;

  get hasActiveFilters(): boolean {
    const f = this.filters();
    return f.search.trim() !== '' || f.stage !== 'TODOS';
  }
}
