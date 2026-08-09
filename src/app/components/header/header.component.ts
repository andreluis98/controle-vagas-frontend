import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  jobCount = input.required<number>();
  openNewJob = output<void>();
  exportData = output<void>();
  importData = output<void>();
  resetData = output<void>();
}
