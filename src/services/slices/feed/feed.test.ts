import { describe, expect, it } from '@jest/globals';
import feedReducer, { fetchFeed, initialState } from './feed';
import { TOrder } from '@utils-types';

const mockOrders: TOrder[] = [
  {
    _id: 'o1',
    status: 'done',
    name: 'Order 1',
    createdAt: '2023-01-01T00:00:00.000Z',
    updatedAt: '2023-01-01T00:00:00.000Z',
    number: 1,
    ingredients: ['i1', 'i2']
  },
  {
    _id: 'o2',
    status: 'pending',
    name: 'Order 2',
    createdAt: '2023-01-02T00:00:00.000Z',
    updatedAt: '2023-01-02T00:00:00.000Z',
    number: 2,
    ingredients: ['i3']
  }
];

describe('feed reducer', () => {
  it('sets loading on fetchFeed pending', () => {
    const action = fetchFeed.pending('req-id', undefined);

    const state = feedReducer(initialState, action);

    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('saves orders data on fetchFeed fulfilled', () => {
    const action = fetchFeed.fulfilled(
      { success: true, orders: mockOrders, total: 10, totalToday: 3 },
      'req-id',
      undefined
    );

    const state = feedReducer({ ...initialState, isLoading: true }, action);

    expect(state.orders).toEqual(mockOrders);
    expect(state.total).toBe(10);
    expect(state.totalToday).toBe(3);
    expect(state.isLoading).toBe(false);
  });

  it('stores error on fetchFeed rejected', () => {
    const errorMessage = 'Failed to load feed';
    const action = fetchFeed.rejected(
      new Error(errorMessage),
      'req-id',
      undefined
    );

    const state = feedReducer({ ...initialState, isLoading: true }, action);

    expect(state.error).toBe(errorMessage);
    expect(state.isLoading).toBe(false);
  });
});
