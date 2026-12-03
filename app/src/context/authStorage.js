import * as SecureStore from 'expo-secure-store';
import { JWT_TOKEN_KEY, JWT_USER_KEY } from '../constants';

export async function saveSession({ token, user }) {
  if (token) {
    await SecureStore.setItemAsync(JWT_TOKEN_KEY, token);
  }
  if (user) {
    await SecureStore.setItemAsync(JWT_USER_KEY, JSON.stringify(user));
  }
}

export async function getToken() {
  return await SecureStore.getItemAsync(JWT_TOKEN_KEY);
}

export async function getStoredUser() {
  const raw = await SecureStore.getItemAsync(JWT_USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function clearSession() {
  await SecureStore.deleteItemAsync(JWT_TOKEN_KEY);
  await SecureStore.deleteItemAsync(JWT_USER_KEY);
}