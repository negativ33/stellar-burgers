import { describe, expect, it } from '@jest/globals';
import constructorReducer, {
  addIngredient,
  removeIngredient,
  moveIngredient
} from './constructor';
import { TIngredient } from '@utils-types';

const bun: TIngredient = {
  _id: 'bun-1',
  name: 'Булка',
  type: 'bun',
  proteins: 10,
  fat: 5,
  carbohydrates: 20,
  calories: 200,
  price: 50,
  image: 'bun.png',
  image_large: 'bun-large.png',
  image_mobile: 'bun-mobile.png'
};

const patty: TIngredient = {
  _id: 'main-1',
  name: 'Котлета',
  type: 'main',
  proteins: 30,
  fat: 20,
  carbohydrates: 10,
  calories: 300,
  price: 200,
  image: 'patty.png',
  image_large: 'patty-large.png',
  image_mobile: 'patty-mobile.png'
};

const sauce: TIngredient = {
  _id: 'sauce-1',
  name: 'Соус',
  type: 'sauce',
  proteins: 1,
  fat: 2,
  carbohydrates: 3,
  calories: 50,
  price: 25,
  image: 'sauce.png',
  image_large: 'sauce-large.png',
  image_mobile: 'sauce-mobile.png'
};

describe('burgerConstructor reducer', () => {
  it('добавляет начинку в список', () => {
    const state = constructorReducer(undefined, addIngredient(patty));

    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0]).toMatchObject({
      ...patty,
      id: expect.any(String)
    });
  });

  it('удаляет ингредиент по id', () => {
    const initialState = {
      bun: null,
      ingredients: [
        { ...patty, id: 'p1' },
        { ...sauce, id: 's1' }
      ]
    };

    const state = constructorReducer(initialState, removeIngredient('p1'));

    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0].id).toBe('s1');
  });

  it('меняет порядок ингредиентов', () => {
    const initialState = {
      bun: null,
      ingredients: [
        { ...patty, id: 'p1' },
        { ...sauce, id: 's1' }
      ]
    };

    const state = constructorReducer(
      initialState,
      moveIngredient({ from: 0, to: 1 })
    );

    expect(state.ingredients.map((item) => item.id)).toEqual(['s1', 'p1']);
  });

  it('кладёт булку в bun и не добавляет в начинку', () => {
    const state = constructorReducer(undefined, addIngredient(bun));

    expect(state.bun).toMatchObject({ ...bun, id: expect.any(String) });
    expect(state.ingredients).toHaveLength(0);
  });
});
