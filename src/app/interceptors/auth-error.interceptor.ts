import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse
} from '@angular/common/http';

import { Router } from '@angular/router';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable()
export class AuthErrorInterceptor implements HttpInterceptor {

  private cerrandoSesion = false;

  constructor(
    private router: Router
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {

    return next.handle(request).pipe(

      catchError((error: HttpErrorResponse) => {

        if (error.status === 403 && !this.cerrandoSesion) {

          this.cerrandoSesion = true;

          // Limpiar almacenamiento
          localStorage.clear();
          sessionStorage.clear();

          // Redireccionar al login
          this.router.navigateByUrl('/login', {
            replaceUrl: true
          });
        }

        return throwError(() => error);

      })

    );
  }
}