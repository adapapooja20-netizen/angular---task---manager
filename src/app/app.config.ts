import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors, HttpInterceptorFn } from '@angular/common/http';
import { routes } from './app.routes';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Request URL:', req.url);
  const authReq = req.clone({
    setHeaders: { Authorization: 'Bearer my-token' }
  });
  return next(authReq);
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};