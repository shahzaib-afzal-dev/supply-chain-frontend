import { combineReducers } from '@reduxjs/toolkit'
import authReducer from './modules/auth/slice'
import companyReducer from './modules/company/slice'
import connectionReducer from './modules/connections/slice'
import userReducer from './modules/user/slice'
import taskReducer from './modules/task/slice'
import purchaseOrderReducer from './modules/purchaseorder/slice'
import itemsReducer from './modules/items/slice'
import { persistReducer } from 'redux-persist'
import shipmentsReducer from './modules/shipments/slice'
import productDevelopmentReducer from './modules/product/slice'
import suppliersReducer from './modules/suppliers/slice'
import messageReducer from './modules/messages/slice'
import storage from './storage'

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['isAuthenticated', 'token']
}

const userPersistConfig = {
  key: 'user',
  storage,
  whitelist: ['user']
}

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  company: companyReducer,
  user: persistReducer(userPersistConfig, userReducer),
  connection: connectionReducer,
  task: taskReducer,
  purchaseorder: purchaseOrderReducer,
  items: itemsReducer,
  shipments: shipmentsReducer,
  productDevelopment: productDevelopmentReducer,
  suppliers: suppliersReducer,
  message: messageReducer
  // Add more reducers here, optionally wrapped with persistReducer
})

export default rootReducer
