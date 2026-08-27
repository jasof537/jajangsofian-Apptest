import {configureStore,createAction} from '@reduxjs/toolkit'; 
import createSagaMiddleware from 'redux-saga'; 
import users from './userSlice'; 
import auth from './authSlice';
import {rootSaga} from './saga';

export const fetchRequested=createAction('users/fetchRequested'); 
const saga=createSagaMiddleware(); 
export const store=configureStore({reducer:{users,auth},middleware:g=>g({serializableCheck:false}).concat(saga)}); saga.run(rootSaga);
