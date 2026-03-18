import { createAction, props } from '@ngrx/store';
import { ItemEntity } from '../core/db/app.db';

export const loadItemsSuccess = createAction(
  '[Items API] Load Items Success',
  props<{ items: ItemEntity[] }>()
);

export const addItemSuccess = createAction(
  '[Items API] Add Item Success',
  props<{ item: ItemEntity }>()
);
