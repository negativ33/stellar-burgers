import { describe, expect, it } from '@jest/globals';
import ingredientsReducer, { fetchIngredients } from './ingredients';
import { TIngredient } from '@utils-types';

const baseState = { items: [], isLoading: false, error: null };

const mockIngredients: TIngredient[] = [
  {
    _id: 'i1',
    name: 'Bun',
    type: 'bun',
    proteins: 10,
    fat: 5,
    carbohydrates: 20,
    calories: 200,
    price: 50,
    image: 'bun.png',
    image_large: 'bun-large.png',
    image_mobile: 'bun-mobile.png'
  },
  {
    _id: 'i2',
    name: 'Sauce',
    type: 'sauce',
    proteins: 1,
    fat: 2,
    carbohydrates: 3,
    calories: 50,
    price: 25,
    image: 'sauce.png',
    image_large: 'sauce-large.png',
    image_mobile: 'sauce-mobile.png'
  }
];

describe('ingredients reducer', () => {
  it('ставит isLoading в true на pending', () => {
    const action = fetchIngredients.pending('req-id', undefined);

    const state = ingredientsReducer(baseState, action);

    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('сохраняет данные и выключает загрузку на fulfilled', () => {
    const action = fetchIngredients.fulfilled(
      mockIngredients,
      'req-id',
      undefined
    );

    const state = ingredientsReducer({ ...baseState, isLoading: true }, action);

    expect(state.items).toEqual(mockIngredients);
    expect(state.isLoading).toBe(false);
  });

  it('сохраняет ошибку и выключает загрузку на rejected', () => {
    const errorMessage = 'Network error';
    const action = fetchIngredients.rejected(
      new Error(errorMessage),
      'req-id',
      undefined
    );

    const state = ingredientsReducer({ ...baseState, isLoading: true }, action);

    expect(state.error).toBe(errorMessage);
    expect(state.isLoading).toBe(false);
  });
});
