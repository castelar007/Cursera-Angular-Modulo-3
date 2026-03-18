import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { FormsModule } from '@angular/forms';
import { AuthService } from './core/auth/auth.service';
import { ApiService } from './core/api/api.service';
import { ItemEntity } from './core/db/app.db';
import { Observable } from 'rxjs';
import { Logger } from './core/di/logger.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, FormsModule],
  template: `
    <div style="font-family: sans-serif; max-width: 800px; margin: 0 auto; padding: 20px;">
      <h1>Angular Final Project</h1>
      
      <nav style="display: flex; gap: 10px; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #ccc;">
        <a routerLink="/home" routerLinkActive="active">Home</a>
        <a routerLink="/protected" routerLinkActive="active">Protected Route</a>
        
        <button (click)="toggleLogin()" style="margin-left: auto;">
          {{ authService.isLoggedIn() ? 'Logout' : 'Login' }}
        </button>
      </nav>

      <div style="display: flex; gap: 20px;">
        <div style="flex: 1; border: 1px solid #eee; padding: 15px; border-radius: 8px;">
          <h3>Items from Redux Store</h3>
          <ul *ngIf="(items$ | async) as items; else loading">
            <li *ngFor="let item of items">
              {{ item.id }} - {{ item.name }}
            </li>
          </ul>
          <ng-template #loading>
            <p>Loading items...</p>
          </ng-template>
        </div>

        <div style="flex: 1; border: 1px solid #eee; padding: 15px; border-radius: 8px;">
          <h3>Add New Item</h3>
          <form (ngSubmit)="onSubmit()">
            <div style="margin-bottom: 10px;">
              <label>Name: </label>
              <input type="text" [(ngModel)]="newItemName" name="name" required />
            </div>
            <button type="submit" [disabled]="!newItemName">Add Item</button>
          </form>
        </div>
      </div>

      <div style="margin-top: 20px;">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .active { font-weight: bold; color: blue; }
  `]
})
export class AppComponent implements OnInit {
  authService = inject(AuthService);
  apiService = inject(ApiService);
  store = inject(Store);
  logger = inject(Logger);

  items$: Observable<ItemEntity[]>;
  newItemName = '';

  constructor() {
    this.items$ = this.store.select(state => (state as any).items);
  }

  ngOnInit() {
    this.logger.log('AppComponent initialized, fetching items...');
    this.apiService.getItems().subscribe();
  }

  toggleLogin() {
    if (this.authService.isLoggedIn()) {
      this.authService.logout();
    } else {
      this.authService.login();
    }
  }

  onSubmit() {
    if (this.newItemName.trim()) {
      this.apiService.addItem({ 
        name: this.newItemName, 
        description: '' 
      }).subscribe(() => {
        this.newItemName = ''; // reset form
      });
    }
  }
}
