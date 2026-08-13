import React from 'react'
import { useState } from 'react'
const HeavyCalnotmemo = () => {
const [num,setNum]=useState(1);
    const heavyCalculation=(n)=>{
        console.log("Heavy calculation running")
        for(let i=0;i<10000000;i++)
        {}
            return n*2
    }
    const result=heavyCalculation(num)
  return (
    <div>
      <h2>Result:{result}</h2>
      <button onClick={()=>setNum(num+1)}>Increase Number</button>
    
    </div>
  )
}

export default HeavyCalnotmemo
