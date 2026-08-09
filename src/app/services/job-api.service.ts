import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiJobResponse, ApiJobPayload, ApiStagePatch } from '../models/api.models';
import { JobItem, JobStage } from '../models/types';
import { apiJobToFront, frontJobToApi, frontStageToApi } from '../models/api.mappers';
import { ApiErrorService } from './api-error.service';

const BASE = 'http://localhost:8080/api/jobs';

@Injectable({ providedIn: 'root' })
export class JobApiService {
  private http = inject(HttpClient);
  private err  = inject(ApiErrorService);

  getAll(stage?: JobStage): Observable<JobItem[]> {
    let params = new HttpParams();
    if (stage) params = params.set('stage', frontStageToApi(stage));

    return this.http
      .get<ApiJobResponse[]>(BASE, { params })
      .pipe(
        map(list => list.map(apiJobToFront)),
        catchError(e => this.err.handle(e)),
      );
  }

  getById(id: string): Observable<JobItem> {
    return this.http
      .get<ApiJobResponse>(`${BASE}/${id}`)
      .pipe(
        map(apiJobToFront),
        catchError(e => this.err.handle(e)),
      );
  }

  create(job: Omit<JobItem, 'id' | 'createdAt' | 'updatedAt'>): Observable<JobItem> {
    const payload: ApiJobPayload = frontJobToApi(job);
    return this.http
      .post<ApiJobResponse>(BASE, payload)
      .pipe(
        map(apiJobToFront),
        catchError(e => this.err.handle(e)),
      );
  }

  update(id: string, job: Omit<JobItem, 'id' | 'createdAt' | 'updatedAt'>): Observable<JobItem> {
    const payload: ApiJobPayload = frontJobToApi(job);
    return this.http
      .put<ApiJobResponse>(`${BASE}/${id}`, payload)
      .pipe(
        map(apiJobToFront),
        catchError(e => this.err.handle(e)),
      );
  }

  updateStage(id: string, stage: JobStage): Observable<JobItem> {
    const patch: ApiStagePatch = { stage: frontStageToApi(stage) };
    return this.http
      .patch<ApiJobResponse>(`${BASE}/${id}/stage`, patch)
      .pipe(
        map(apiJobToFront),
        catchError(e => this.err.handle(e)),
      );
  }

  delete(id: string): Observable<void> {
    return this.http
      .delete<void>(`${BASE}/${id}`)
      .pipe(
        catchError(e => this.err.handle(e)),
      );
  }
}
