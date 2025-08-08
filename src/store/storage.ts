// store/storage.ts
import storageLib from 'redux-persist/lib/storage';

const isClient = typeof window !== 'undefined'

const storage = isClient
  ? storageLib
  : {
      getItem: () => Promise.resolve(null),
      setItem: () => Promise.resolve(),
      removeItem: () => Promise.resolve(),
    }

export default storage
