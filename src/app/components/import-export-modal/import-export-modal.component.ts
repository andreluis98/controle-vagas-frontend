import { Component, input, output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JobItem, EmploymentStatus } from '../../models/types';

@Component({
  selector: 'app-import-export-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './import-export-modal.component.html',
})
export class ImportExportModalComponent implements OnChanges {
  isOpen = input.required<boolean>();
  mode = input<'export' | 'import' | null>(null);
  jobs = input.required<JobItem[]>();
  employmentStatus = input.required<EmploymentStatus>();
  closeModal = output<void>();
  importSuccess = output<{ jobs: JobItem[]; status?: EmploymentStatus }>();

  jsonInput = '';
  copied = false;
  errorMsg = '';

  get exportData(): string {
    return JSON.stringify({
      version: 1,
      exportedAt: new Date().toISOString(),
      employmentStatus: this.employmentStatus(),
      jobs: this.jobs(),
    }, null, 2);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] || changes['mode']) {
      this.jsonInput = '';
      this.errorMsg = '';
      this.copied = false;
    }
  }

  handleCopy(): void {
    navigator.clipboard.writeText(this.exportData);
    this.copied = true;
    setTimeout(() => this.copied = false, 2000);
  }

  handleDownload(): void {
    const blob = new Blob([this.exportData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `controle-de-vagas-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  handleFileUpload(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.jsonInput = e.target?.result as string;
    };
    reader.readAsText(file);
  }

  handleImport(): void {
    this.errorMsg = '';
    try {
      if (!this.jsonInput.trim()) {
        this.errorMsg = 'Por favor, cole o conteúdo JSON antes de importar.';
        return;
      }
      const parsed = JSON.parse(this.jsonInput);
      let importedJobs: JobItem[] = [];
      let importedStatus: EmploymentStatus | undefined;

      if (Array.isArray(parsed)) {
        importedJobs = parsed;
      } else if (parsed && Array.isArray(parsed.jobs)) {
        importedJobs = parsed.jobs;
        if (parsed.employmentStatus) importedStatus = parsed.employmentStatus;
      } else {
        this.errorMsg = 'Formato JSON inválido. Certifique-se de que é um backup válido.';
        return;
      }

      this.importSuccess.emit({ jobs: importedJobs, status: importedStatus });
      this.closeModal.emit();
    } catch {
      this.errorMsg = 'Erro ao ler o arquivo JSON. Verifique a formatação do código.';
    }
  }
}
