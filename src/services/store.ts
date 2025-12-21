import { combineReducers, configureStore } from '@reduxjs/toolkit';
import ingredientsReducer from './slices/ingredients/ingredients';
import feedReducer from './slices/feed/feed';
import constructorReducer from './slices/constructor/constructor';
import authReducer from './slices/auth/auth';
import orderReducer from './slices/order/order';
import profileOrdersReducer from './slices/profile-orders/profile-orders';

import {
  TypedUseSelectorHook,
  useDispatch as dispatchHook,
  useSelector as selectorHook
} from 'react-redux';

const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  feed: feedReducer,
  constructorBurger: constructorReducer,
  auth: authReducer,
  order: orderReducer,
  profileOrders: profileOrdersReducer
});

const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

export type RootState = ReturnType<typeof rootReducer>;

export type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = () => dispatchHook();
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;

export default store;

export { rootReducer };
