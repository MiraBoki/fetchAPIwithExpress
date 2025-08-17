import { configureStore } from '@reduxjs/toolkit'
import userReducer from './usersreducer.js'

export default configureStore({
  reducer: {
    users:userReducer
  }
})
