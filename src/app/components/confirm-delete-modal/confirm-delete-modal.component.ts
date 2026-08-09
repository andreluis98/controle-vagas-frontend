import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobItem } from '../../models/types';

@Component({
  selector: 'app-confirm-delete-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-delete-modal.component.html',
})
export class ConfirmDeleteModalComponent {
  isOpen = input.required<boolean>();
  job = input<JobItem | null>(null);
  closeModal = output<void>();
  confirmDelete = output<void>();

  onConfirm(): void {
    this.confirmDelete.emit();
    this.closeModal.emit();
  }
}
