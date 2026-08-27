import {createSlice} from '@reduxjs/toolkit';
const slice=createSlice({name:'auth',initialState:{token:null,user:null},reducers:{setAuth:(s,a)=>Object.assign(s,a.payload),logout:s=>{s.token=null;s.user=null}}}); 
export const {setAuth,logout}=slice.actions; 
export default slice.reducer;
