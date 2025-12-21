import { describe, expect, it } from '@jest/globals';
import { rootReducer } from './store';

describe('rootReducer', () => {
  it('возвращает начальное состояние на неизвестный экшен', () => {
    const state = rootReducer(undefined, { type: 'UNKNOWN_ACTION' });

    expect(state.ingredients).toEqual({
      items: [],
      isLoading: false,
      error: null
    });
    expect(state.feed).toEqual({
      orders: [],
      total: 0,
      totalToday: 0,
      isLoading: false,
      error: null
    });
    expect(state.constructorBurger).toEqual({ bun: null, ingredients: [] });
    expect(state.order).toEqual({
      orderRequest: false,
      orderData: null,
      error: null
    });
    expect(state.profileOrders).toEqual({
      orders: [],
      isLoading: false,
      error: null
    });
    expect(state.auth).toEqual({
      user: null,
      isAuthChecked: false,
      isLoading: false,
      error: null
    });
  });
});
