import {createSlice} from '@reduxjs/toolkit'
import { createAsyncThunk } from '@reduxjs/toolkit'
export const fetchUser=createAsyncThunk('user/fetch',async ()=>{
    const res=await fetch('https://jsonplaceholder.typicode.com/users/1');
    return res.json();
})
const userSlice=createSlice({
    name:'user',
    initialState:{
        data:null,
        status:'idle',
        error:null
    },
    reducers:{},
    extraReducers:
       (builder)=>{
         builder
           .addCase(fetchUser.pending,(state)=>{state.status='pending'})
           .addCase(fetchUser.fulfilled,(state,action)=>{state.status='succeed';
               state.data=action.payload
           })
           .addCase(fetchUser.rejected,(state,action)=>{state.status='fail';
               state.error=action.error.message
           })
       
    }
})
export default userSlice.reducer