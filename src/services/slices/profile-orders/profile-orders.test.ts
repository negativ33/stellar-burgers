import { describe, expect, it } from '@jest/globals';
import profileOrdersReducer, {
  fetchProfileOrders,
  initialState
} from './profile-orders';
import { TOrder } from '@utils-types';

const mockOrders: TOrder[] = [
  {
    _id: 'p1',
    status: 'done',
    name: 'Profile order 1',
    createdAt: '2023-01-01T00:00:00.000Z',
    updatedAt: '2023-01-01T00:00:00.000Z',
    number: 11,
    ingredients: ['i1', 'i2']
  },
  {
    _id: 'p2',
    status: 'pending',
    name: 'Profile order 2',
    createdAt: '2023-01-02T00:00:00.000Z',
    updatedAt: '2023-01-02T00:00:00.000Z',
    number: 12,
    ingredients: ['i3']
  }
];

describe('profile orders reducer', () => {
  it('sets loading on fetchProfileOrders pending', () => {
    const action = fetchProfileOrders.pending('req-id', undefined);

    const state = profileOrdersReducer(initialState, action);

    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('saves orders on fetchProfileOrders fulfilled', () => {
    const action = fetchProfileOrders.fulfilled(
      mockOrders,
      'req-id',
      undefined
    );

    const state = profileOrdersReducer(
      { ...initialState, isLoading: true },
      action
    );

    expect(state.orders).toEqual(mockOrders);
    expect(state.isLoading).toBe(false);
  });

  it('stores error on fetchProfileOrders rejected', () => {
    const errorMessage = 'Failed to load profile orders';
    const action = fetchProfileOrders.rejected(
      new Error(errorMessage),
      'req-id',
      undefined
    );

    const state = profileOrdersReducer(
      { ...initialState, isLoading: true },
      action
    );

    expect(state.error).toBe(errorMessage);
    expect(state.isLoading).toBe(false);
  });
});
