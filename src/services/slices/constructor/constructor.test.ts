import { describe, expect, it } from '@jest/globals';
import constructorReducer, {
  addIngredient,
  initialState,
  moveIngredient,
  removeIngredient
} from './constructor';
import { createOrder } from '../order/order';
import { TConstructorIngredient, TIngredient, TOrder } from '@utils-types';

const bun: TIngredient = {
  _id: 'bun',
  name: 'Bun',
  type: 'bun',
  proteins: 10,
  fat: 5,
  carbohydrates: 20,
  calories: 100,
  price: 50,
  image: 'bun.png',
  image_large: 'bun-large.png',
  image_mobile: 'bun-mobile.png'
};

const main: TIngredient = {
  _id: 'main',
  name: 'Patty',
  type: 'main',
  proteins: 15,
  fat: 10,
  carbohydrates: 5,
  calories: 200,
  price: 80,
  image: 'patty.png',
  image_large: 'patty-large.png',
  image_mobile: 'patty-mobile.png'
};

const sauce: TIngredient = {
  _id: 'sauce',
  name: 'Sauce',
  type: 'sauce',
  proteins: 1,
  fat: 2,
  carbohydrates: 3,
  calories: 20,
  price: 10,
  image: 'sauce.png',
  image_large: 'sauce-large.png',
  image_mobile: 'sauce-mobile.png'
};

const mockOrder: TOrder = {
  _id: 'order1',
  status: 'done',
  name: 'Test order',
  createdAt: '2023-01-01T00:00:00.000Z',
  updatedAt: '2023-01-01T00:00:00.000Z',
  number: 42,
  ingredients: [bun._id, main._id]
};

const withId = (
  ingredient: TIngredient,
  id: string
): TConstructorIngredient => ({
  ...ingredient,
  id
});

describe('constructor reducer', () => {
  it('adds bun to state', () => {
    const state = constructorReducer(initialState, addIngredient(bun));

    expect(state.bun?._id).toBe(bun._id);
    expect(state.ingredients).toHaveLength(0);
    expect(state.bun?.id).toBeDefined();
  });

  it('adds ingredient to list', () => {
    const state = constructorReducer(initialState, addIngredient(main));

    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0]._id).toBe(main._id);
    expect(state.ingredients[0].id).toBeDefined();
    expect(state.bun).toBeNull();
  });

  it('removes ingredient by id', () => {
    const startState: typeof initialState = {
      bun: null,
      ingredients: [withId(main, '1'), withId(sauce, '2')]
    };

    const state = constructorReducer(startState, removeIngredient('1'));

    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0].id).toBe('2');
  });

  it('removes bun by id', () => {
    const startState: typeof initialState = {
      bun: withId(bun, 'bun1'),
      ingredients: []
    };

    const state = constructorReducer(startState, removeIngredient('bun1'));

    expect(state.bun).toBeNull();
  });

  it('moves ingredient to new position', () => {
    const startState: typeof initialState = {
      bun: null,
      ingredients: [
        withId(main, '1'),
        withId(sauce, '2'),
        { ...withId(main, '3'), name: 'Another patty' }
      ]
    };

    const state = constructorReducer(
      startState,
      moveIngredient({ from: 0, to: 2 })
    );

    expect(state.ingredients.map((item) => item.id)).toEqual(['2', '3', '1']);
  });

  it('resets state after successful order creation', () => {
    const startState: typeof initialState = {
      bun: withId(bun, 'bun1'),
      ingredients: [withId(main, 'main1')]
    };
    const action = createOrder.fulfilled(mockOrder, 'req-id', [
      bun._id,
      main._id
    ]);

    const state = constructorReducer(startState, action);

    expect(state.bun).toBeNull();
    expect(state.ingredients).toHaveLength(0);
  });
});
