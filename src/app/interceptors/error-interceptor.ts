import { inject, Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  
  // dependency injection
  public router = inject(Router)
  constructor(
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((err: HttpErrorResponse) => {
        const error = err.error || {};
        const message = error.message || 'Something went wrong';

        if (err.status === 401 || err.status === 403) {
          this.router.navigateByUrl('/login')
          // this.toast.error('Session expired. Please login again.', '', 5000, true);
        } else if (err.status === 400 || err.status === 500) {
          const details = error.details || [];
          const fullMessage = [message, ...details].join('\n');
          // this.toast.error(fullMessage);
        }

        return throwError(() => err);
      })
    );
  }
}
