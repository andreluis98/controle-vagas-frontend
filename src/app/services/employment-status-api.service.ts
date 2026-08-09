import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiEmploymentStatusResponse, ApiEmploymentStatusPayload } from '../models/api.models';
import { EmploymentStatus } from '../models/types';
import { apiStatusToFront, frontStatusToApi } from '../models/api.mappers';
import { ApiErrorService } from './api-error.service';

const BASE = 'http://localhost:8080/api/employment-status';

@Injectable({ providedIn: 'root' })
export class EmploymentStatusApiService {
  private http = inject(HttpClient);
  private err  = inject(ApiErrorService);

  get(): Observable<EmploymentStatus> {
    return this.http
      .get<ApiEmploymentStatusResponse>(BASE)
      .pipe(
        map(apiStatusToFront),
        catchError(e => this.err.handle(e)),
      );
  }

  update(status: EmploymentStatus): Observable<EmploymentStatus> {
    const payload: ApiEmploymentStatusPayload = frontStatusToApi(status);
    return this.http
      .put<ApiEmploymentStatusResponse>(BASE, payload)
      .pipe(
        map(apiStatusToFront),
        catchError(e => this.err.handle(e)),
      );
  }
}
