import { describe, expect, it } from '@jest/globals';
import orderReducer, { clearOrder, createOrder, initialState } from './order';
import { TOrder } from '@utils-types';

const mockOrder: TOrder = {
  _id: 'o1',
  status: 'done',
  name: 'Test order',
  createdAt: '2023-01-01T00:00:00.000Z',
  updatedAt: '2023-01-01T00:00:00.000Z',
  number: 101,
  ingredients: ['i1', 'i2']
};

describe('order reducer', () => {
  it('sets request flag on createOrder pending', () => {
    const action = createOrder.pending('req-id', ['i1']);

    const state = orderReducer(initialState, action);

    expect(state.orderRequest).toBe(true);
    expect(state.error).toBeNull();
  });

  it('stores order data on createOrder fulfilled', () => {
    const action = createOrder.fulfilled(mockOrder, 'req-id', ['i1', 'i2']);

    const state = orderReducer({ ...initialState, orderRequest: true }, action);

    expect(state.orderData).toEqual(mockOrder);
    expect(state.orderRequest).toBe(false);
  });

  it('stores error on createOrder rejected', () => {
    const errorMessage = 'Order failed';
    const action = createOrder.rejected(new Error(errorMessage), 'req-id', [
      'i1'
    ]);

    const state = orderReducer({ ...initialState, orderRequest: true }, action);

    expect(state.error).toBe(errorMessage);
    expect(state.orderRequest).toBe(false);
  });

  it('clears order data and error on clearOrder', () => {
    const stateWithData = {
      ...initialState,
      orderData: mockOrder,
      error: 'Error'
    };

    const state = orderReducer(stateWithData, clearOrder());

    expect(state.orderData).toBeNull();
    expect(state.error).toBeNull();
  });
});
