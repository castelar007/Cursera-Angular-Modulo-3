import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { APP_CONFIG } from '../di/config.token';
import { ItemEntity, db } from '../db/app.db';
import * as ItemsActions from '../../state/items.actions';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { Logger } from '../di/logger.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private store = inject(Store);
  private config = inject(APP_CONFIG);
  private logger = inject(Logger);

  getItems(): Observable<ItemEntity[]> {
    this.logger.log('Fetching items from API');
    return this.http.get<ItemEntity[]>(this.config.apiEndpoint).pipe(
      tap(items => {
        this.store.dispatch(ItemsActions.loadItemsSuccess({ items }));
      })
    );
  }

  addItem(item: { name: string; description: string }): Observable<ItemEntity> {
    this.logger.log(`Adding item: ${item.name}`);
    return this.http.post<ItemEntity>(this.config.apiEndpoint, item).pipe(
      tap(async (newItem) => {
        // Requirement 8: Action to Redux
        this.store.dispatch(ItemsActions.addItemSuccess({ item: newItem }));
        
        // Requirement 10: Asynchronous add to Dexie on API success
        try {
          await db.items.add(newItem);
          this.logger.log('Item saved to Dexie successfully.');
        } catch (error) {
          this.logger.log(`Error saving to Dexie: ${error}`);
        }
      })
    );
  }
}
