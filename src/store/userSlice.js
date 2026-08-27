import {createSlice} from '@reduxjs/toolkit';
const slice=createSlice({name:'users',initialState:{items:[],total:0,loading:false,error:null},reducers:{fetchStart:s=>{s.loading=true;s.error=null},fetchSuccess:(s,a)=>{s.loading=false;Object.assign(s,a.payload)},fetchFailure:(s,a)=>{s.loading=false;s.error=a.payload},removeLocal:(s,a)=>{s.items=s.items.filter(x=>x.userId!==a.payload)}}});
export const {fetchStart,fetchSuccess,fetchFailure,removeLocal}=slice.actions; 
export default slice.reducer;
