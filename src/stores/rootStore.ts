import {flow, types} from 'mobx-state-tree';
import createPersistentStore from 'mst-persistent-store';
import {UserInfoStore, UserInfoStoreType} from './userInfo';

import {MMKV} from 'react-native-mmkv';
import {secureStorageKey} from '../../App';

const RootStore = types
  .model('RootStore', {
    userColorScheme: types.maybeNull(
      types.union(types.literal('light'), types.literal('dark')),
    ),
    hydrated: false,
    userInfo: types.maybe(UserInfoStore),
    urls: types.array(types.string),
    selectedUrl: types.maybeNull(types.string),
  })
  .actions(self => ({
    setUserColorScheme(colorScheme: typeof self.userColorScheme | 'auto') {
      if (colorScheme === 'auto') {
        self.userColorScheme = null;
      } else {
        self.userColorScheme = colorScheme;
      }
    },

    hydrate: flow(function* hydrate() {
      try {
        const savedUrls = secureStorage.getItem('app_url');
        const selectedUrl = secureStorage.getItem('selectedUrl');
        if (savedUrls) {
          self.urls = savedUrls;
        }
        if (selectedUrl) {
          self.selectedUrl = selectedUrl;
        }
        self.hydrated = true;
      } catch (error) {
        console.error(error);
        self.hydrated = true;
      }
    }),
    userInfoSave(userInfo: UserInfoStoreType) {
      self.userInfo = userInfo;
    },
    addUrl(url: string) {
      if (!self.urls.includes(url)) {
        self.urls.push(url);
        secureStorage.setItem('app_url', self.urls.slice()); // Save to MMKV
      }
    },
    removeUrl(index: number) {
      self.urls.splice(index, 1);
      secureStorage.setItem('app_url', self.urls.slice()); // Save to MMKV
    },
    clearUrls() {
      self.urls.clear();
      secureStorage.removeItem('app_url'); // Clear from MMKV
      self.selectedUrl = null;
    },

    setSelectedUrl(url: string | null) {
      if (url === null && self.urls.length === 1) {
        return; // Prevent unchecking the last selected URL
      }
      self.selectedUrl = url;
      secureStorage.setItem('selectedUrl', url); // Save selected URL
    },

    logout() {
      self.userInfo = undefined;
    },
  }))
  .views(self => ({
    get currentColorScheme() {
      if (self.userColorScheme) {
        return self.userColorScheme;
      }
      return 'auto';
    },

    isSelected(url: string) {
      return self.selectedUrl === url;
    },
  }));

export const mmkv = new MMKV({
  id: 'mmkv.default',
  encryptionKey: secureStorageKey,
});
mmkv.recrypt(secureStorageKey);
const setItem = (key: string, value: any) =>
  mmkv.set(key, JSON.stringify(value));

const getItem = (key: string) => {
  const value = mmkv.getString(key);
  if (value) {
    return JSON.parse(value);
  }
  return null;
};
const removeItem = (key: string) => mmkv.delete(key);

const secureStorage = {
  setItem,
  getItem,
  removeItem,
};

export const [RootStoreProvider, useRootStore] = createPersistentStore(
  RootStore,
  secureStorage,
  {
    hydrated: false,
  },
);
