import {createSlice} from '@reduxjs/toolkit';
export const fetchUser=async ()=>{
    const res=await fetch("https://jsonplaceholder.typicode.com/users")
    return res.json()
}
const userSlice=createSlice({
    name:'user',
    initialState:{
        
    }
})