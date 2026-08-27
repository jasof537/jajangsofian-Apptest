import {api} from '../api/client'; 
import {fetchStart,fetchSuccess,fetchFailure} from './userSlice';
export const fetchUsersThunk=({params,token})=>async dispatch=>{dispatch(fetchStart());try{dispatch(fetchSuccess(await api.users(params,token)))}catch(e){dispatch(fetchFailure(e.message))}};
