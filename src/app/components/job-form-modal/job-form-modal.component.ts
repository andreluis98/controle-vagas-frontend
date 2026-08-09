import { Component, input, output, OnChanges, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { JobItem, JobStage, ALL_STAGES } from '../../models/types';

@Component({
  selector: 'app-job-form-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './job-form-modal.component.html',
})
export class JobFormModalComponent implements OnChanges {
  private fb = inject(FormBuilder);

  isOpen    = input.required<boolean>();
  jobToEdit = input<JobItem | null>(null);
  isSaving  = input<boolean>(false);

  closeModal = output<void>();
  saveJob    = output<{ data: Omit<JobItem, 'id' | 'createdAt' | 'updatedAt'>; editingId?: string }>();

  readonly ALL_STAGES = ALL_STAGES;
  readonly todayStr   = new Date().toISOString().split('T')[0];

  form: FormGroup = this.buildForm();

  // Erros de campo vindos da API (400 fields)
  apiFieldErrors: Record<string, string> = {};

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] || changes['jobToEdit']) {
      this.apiFieldErrors = {};
      const job = this.jobToEdit();
      if (job) {
        this.form.patchValue({
          title:       job.title,
          company:     job.company,
          appliedDate: job.appliedDate,
          stage:       job.stage,
          description: job.description,
          link:        job.link,
          salary:      job.salary ?? '',
          location:    job.location ?? '',
          workMode:    job.workMode ?? 'Remoto',
        });
      } else {
        this.form.reset({
          title: '', company: '', appliedDate: this.todayStr,
          stage: 'Inscrito', description: '', link: '',
          salary: '', location: '', workMode: 'Remoto',
        });
      }
      this.form.markAsPristine();
      this.form.markAsUntouched();
    }
  }

  private buildForm(): FormGroup {
    return this.fb.group({
      title:       ['', [Validators.required, Validators.minLength(2)]],
      company:     ['', [Validators.required, Validators.minLength(2)]],
      appliedDate: ['', Validators.required],
      stage:       ['Inscrito', Validators.required],
      description: [''],
      link:        [''],
      salary:      [''],
      location:    [''],
      workMode:    ['Remoto'],
    });
  }

  /** Aplica erros de campos vindos da resposta 400 da API */
  applyApiFieldErrors(fields: Record<string, string>): void {
    this.apiFieldErrors = fields;
    for (const [field, msg] of Object.entries(fields)) {
      const control = this.form.get(field);
      if (control) {
        control.setErrors({ apiError: msg });
        control.markAsTouched();
      }
    }
  }

  getError(field: string): string | null {
    const c = this.form.get(field);
    if (!c || (!c.touched && !c.dirty)) return null;
    if (c.errors?.['required'])  return 'Este campo é obrigatório.';
    if (c.errors?.['minlength']) return `Mínimo ${c.errors['minlength'].requiredLength} caracteres.`;
    if (c.errors?.['apiError'])  return c.errors['apiError'];
    return null;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.value;
    this.saveJob.emit({
      data: {
        title:       v.title.trim(),
        company:     v.company.trim(),
        appliedDate: v.appliedDate,
        stage:       v.stage as JobStage,
        description: v.description?.trim() ?? '',
        link:        v.link?.trim() ?? '',
        salary:      v.salary?.trim() || undefined,
        location:    v.location?.trim() || undefined,
        workMode:    v.workMode || undefined,
      },
      editingId: this.jobToEdit()?.id,
    });
  }
}
