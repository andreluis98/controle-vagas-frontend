import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { throwError, ObservableInput } from 'rxjs';
import { ApiError } from '../models/api.models';

export interface AppError {
  message: string;              // mensagem amigável ao usuário
  fields?: Record<string, string>; // erros por campo (400 de validação)
  status: number;
}

@Injectable({ providedIn: 'root' })
export class ApiErrorService {
  /**
   * Extrai o AppError de qualquer HttpErrorResponse.
   * Use no catchError: catchError(err => this.apiError.handle(err))
   */
  handle(err: HttpErrorResponse): ObservableInput<never> {
    const appError = this.parse(err);
    return throwError(() => appError);
  }

  parse(err: HttpErrorResponse): AppError {
    if (err.error && typeof err.error === 'object') {
      const body = err.error as Partial<ApiError>;
      return {
        status:  body.status ?? err.status,
        message: body.message ?? this.defaultMessage(err.status),
        fields:  body.fields,
      };
    }

    // Sem corpo JSON (network error, CORS, etc.)
    if (err.status === 0) {
      return {
        status: 0,
        message: 'Não foi possível conectar ao servidor. Verifique se a API está rodando em http://localhost:8080.',
      };
    }

    return {
      status:  err.status,
      message: this.defaultMessage(err.status),
    };
  }

  private defaultMessage(status: number): string {
    const messages: Record<number, string> = {
      400: 'Dados inválidos. Verifique os campos e tente novamente.',
      404: 'Recurso não encontrado.',
      409: 'Conflito: o recurso já existe.',
      500: 'Erro interno do servidor. Tente novamente mais tarde.',
    };
    return messages[status] ?? `Erro inesperado (${status}).`;
  }
}
