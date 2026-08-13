import React from 'react'
import { useState,useEffect,useRef } from 'react'

const Storeprevious = () => {
    const [count,setCount]=useState(0);
    //this store the current count
    const prevCountRef=useRef(0);
    //store previous value
    //it doesn't triggrer re-render
    //value sore in .current

    useEffect(()=>{
        prevCountRef.current=count;
        //the value update after render
    },[count])
    //UI render with new Count
    //then useEffect runs
    //it saves current count into prevCountRef
    //so   next render->it becomes "prevous Value"
  return (
    <div>
      <h2>Current Count:{count}</h2>
      <h2>previous Count:{prevCountRef.current}</h2>
      <button onClick={()=>setCount(count +1)}>Increase Count</button>
    </div>
  )
}

export default Storeprevious