import AsyncStorage from '@react-native-async-storage/async-storage';

export const storage = {
  get: async (key) => {
    const value = await AsyncStorage.getItem(key);
    return JSON.parse(value || 'null');
  },
  set: (key, value) => {
    return AsyncStorage.setItem(key, JSON.stringify(value));
  },
  remove: (key) => {
    return AsyncStorage.removeItem(key);
  },
};
