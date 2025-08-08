// store/rootReducer.ts
import { combineReducers } from '@reduxjs/toolkit'
import authReducer from './modules/auth/slice'
import { persistReducer } from 'redux-persist'
// import storage from 'redux-persist/lib/storage'
import storage from './storage'

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['isAuthenticated', 'user'] // Only persist these keys
}

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer)
  // Add more reducers here, optionally wrapped with persistReducer
})

export default rootReducer
