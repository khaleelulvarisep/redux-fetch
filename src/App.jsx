import { useState,useEffect } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { fetchUser } from './userSlice'
function App() {
 const {data,status,error}=useSelector((state)=>state.user)
 const dispatch=useDispatch()
 useEffect(()=>{
  dispatch(fetchUser())
 },[])
  return (
    <>
      {status&&<h2>Pending........</h2>}
      {error&&<h2>{error}</h2>}
      {data&&<h2>{data.name}-{data.email}</h2>}
   </>
  )
}

export default App
