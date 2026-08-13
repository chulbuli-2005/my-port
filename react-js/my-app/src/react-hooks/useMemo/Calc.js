import React from 'react'
import { useMemo,useState } from 'react'
const Calc = () => {
    const [count,setCount]=useState(0)
    const square=useMemo(()=>{
        console.log("calculating")
        return count *count;
    },[count])
  return (
    <div>
      <h2>count:{count}</h2>
      <h3>square:{square}</h3>
      <button onClick={()=>setCount(count+1)}>
        Increment
      </button>
    </div>
  )
}

export default Calc
