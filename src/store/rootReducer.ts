import { combineReducers } from '@reduxjs/toolkit'
import authReducer from './modules/auth/slice'
import { persistReducer } from 'redux-persist'
import storage from './storage'

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['isAuthenticated', 'token', 'user'] // Do not persist user
}

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer)
  // Add more reducers here, optionally wrapped with persistReducer
})

export default rootReducer