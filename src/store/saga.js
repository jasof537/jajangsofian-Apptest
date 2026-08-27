import {call,put,takeLatest} from 'redux-saga/effects'; 
import {api} from '../api/client'; 
import {fetchStart,fetchSuccess,fetchFailure} from './userSlice';

export function* fetchUsersSaga(action){try{const {params,token}=action.payload; 
const data=yield call(api.users,params,token); yield put(fetchSuccess(data));}catch(e){yield put(fetchFailure(e.message));}}
export function* rootSaga(){yield takeLatest('users/fetchRequested',fetchUsersSaga);}
