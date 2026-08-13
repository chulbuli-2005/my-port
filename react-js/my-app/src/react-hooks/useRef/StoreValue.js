import React from 'react'
import { useState,useRef } from 'react';
const StoreValue = () => {

const countRef=useRef(0);

    const [stateCount,setStateCount]=useState(0);

    const increaseRef=()=>{
        countRef.current++;
        console.log("ref count:",countRef.current)
    }
    const inceraseState=()=>{
        setStateCount(stateCount+1)
    }
  return (
    <div>
      <h2>State Count</h2>
      <button onClick={inceraseState}>Increase State</button>
      <button onClick={increaseRef}>Increase Ref</button>
    </div>
  )
}

export default StoreValue