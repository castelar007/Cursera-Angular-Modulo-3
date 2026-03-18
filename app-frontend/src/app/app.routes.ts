import { Routes } from '@angular/router';
import { ProtectedComponent } from './protected/protected.component';
import { authGuard } from './core/auth/auth.guard';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'protected', component: ProtectedComponent, canActivate: [authGuard] },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' }
];
