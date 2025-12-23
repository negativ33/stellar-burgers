import { describe, expect, it } from '@jest/globals';
import authReducer, {
  initialState,
  loginUser,
  registerUser,
  fetchUser,
  updateUser,
  logoutUser
} from './auth';
import { TUser } from '@utils-types';
import { TLoginData, TRegisterData } from '@api';

const mockUser: TUser = { email: 'user@example.com', name: 'Test User' };
const loginPayload: TLoginData = {
  email: 'user@example.com',
  password: '123456'
};
const registerPayload: TRegisterData = {
  email: 'new@example.com',
  name: 'New User',
  password: 'secret'
};

describe('auth reducer', () => {
  it('sets loading on login pending', () => {
    const action = loginUser.pending('req-id', loginPayload);

    const state = authReducer(initialState, action);

    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('stores user and checks auth on register fulfilled', () => {
    const action = registerUser.fulfilled(mockUser, 'req-id', registerPayload);

    const state = authReducer({ ...initialState, isLoading: true }, action);

    expect(state.user).toEqual(mockUser);
    expect(state.isLoading).toBe(false);
    expect(state.isAuthChecked).toBe(true);
  });

  it('saves error on login rejected', () => {
    const errorMessage = 'Invalid credentials';
    const action = loginUser.rejected(
      new Error(errorMessage),
      'req-id',
      loginPayload
    );

    const state = authReducer({ ...initialState, isLoading: true }, action);

    expect(state.error).toBe(errorMessage);
    expect(state.isLoading).toBe(false);
  });

  it('sets user on fetchUser fulfilled', () => {
    const action = fetchUser.fulfilled(mockUser, 'req-id', undefined);

    const state = authReducer(initialState, action);

    expect(state.user).toEqual(mockUser);
    expect(state.isAuthChecked).toBe(true);
  });

  it('marks auth checked on fetchUser rejected', () => {
    const action = fetchUser.rejected(
      new Error('jwt expired'),
      'req-id',
      undefined
    );

    const state = authReducer(initialState, action);

    expect(state.isAuthChecked).toBe(true);
  });

  it('updates user on updateUser fulfilled', () => {
    const currentState = {
      ...initialState,
      user: { ...mockUser, name: 'Old' }
    };
    const action = updateUser.fulfilled(mockUser, 'req-id', {
      name: 'Test User'
    });

    const state = authReducer(currentState, action);

    expect(state.user).toEqual(mockUser);
  });

  it('clears user on logout fulfilled', () => {
    const currentState = {
      ...initialState,
      user: mockUser,
      isAuthChecked: false
    };
    const action = logoutUser.fulfilled(undefined, 'req-id', undefined);

    const state = authReducer(currentState, action);

    expect(state.user).toBeNull();
    expect(state.isAuthChecked).toBe(true);
  });
});
