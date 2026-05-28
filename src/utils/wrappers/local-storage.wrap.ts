import type { LocalStorageType } from "../types";

export const WrappedLocalStorage = {
  get: <K extends keyof LocalStorageType>(
    key: K,
  ): LocalStorageType[K] | null => {
    try {
      const item = localStorage.getItem(key);
      if (!item) return null;
      return JSON.parse(item) as LocalStorageType[K];
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return null;
    }
  },

  set: <K extends keyof LocalStorageType>(
    key: K,
    value: LocalStorageType[K],
  ): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  },

  remove: (key: keyof LocalStorageType): void => {
    localStorage.removeItem(key);
  },
};
