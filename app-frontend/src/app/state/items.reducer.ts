import { createReducer, on } from '@ngrx/store';
import { ItemEntity } from '../core/db/app.db';
import * as ItemsActions from './items.actions';

export const initialState: ReadonlyArray<ItemEntity> = [];

export const itemsReducer = createReducer(
  initialState,
  on(ItemsActions.loadItemsSuccess, (state, { items }) => [...items]),
  on(ItemsActions.addItemSuccess, (state, { item }) => [...state, item])
);
