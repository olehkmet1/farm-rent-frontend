import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlerService {
  private readonly DEFAULT_ERROR_MESSAGE = 'An unexpected error occurred. Please try again later.';

  handleError(error: any): string {
    if (error instanceof HttpErrorResponse) {
      return this.handleHttpError(error);
    }

    if (error.error instanceof ErrorEvent) {
      return `Client-side error: ${error.error.message}`;
    }

    return this.DEFAULT_ERROR_MESSAGE;
  }

  private handleHttpError(error: HttpErrorResponse): string {
    switch (error.status) {
      case 400:
        return error.error?.message || 'Invalid request. Please check your input.';
      case 401:
        return 'You are not authorized. Please log in.';
      case 403:
        return 'You do not have permission to perform this action.';
      case 404:
        return 'The requested resource was not found.';
      case 409:
        return 'A conflict occurred. Please try again.';
      case 422:
        return error.error?.message || 'Validation error. Please check your input.';
      case 500:
        return 'Server error. Please try again later.';
      case 0:
        return 'Network error. Please check your internet connection.';
      default:
        return error.error?.message || this.DEFAULT_ERROR_MESSAGE;
    }
  }
}

