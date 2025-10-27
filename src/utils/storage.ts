import AsyncStorage from '@react-native-async-storage/async-storage';

export const storage = {
  // Auth token
  setToken: async (token: string) => {
    await AsyncStorage.setItem('authToken', token);
  },

  getToken: async () => {
    return await AsyncStorage.getItem('authToken');
  },

  removeToken: async () => {
    await AsyncStorage.removeItem('authToken');
  },

  // User data
  setUser: async (user: any) => {
    await AsyncStorage.setItem('user', JSON.stringify(user));
  },

  getUser: async () => {
    const user = await AsyncStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  removeUser: async () => {
    await AsyncStorage.removeItem('user');
  },

  // Clear all
  clearAll: async () => {
    await AsyncStorage.clear();
  },
};
