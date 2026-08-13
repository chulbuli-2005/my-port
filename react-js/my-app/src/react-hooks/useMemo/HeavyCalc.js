import React from 'react'
import { useMemo,useState, } from 'react'
const HeavyCalc = () => {
    const [num,setNum]=useState(1);
    const[text,setText]=useState("")
    const heavyCalculation=(n)=>{
        console.log("Heavy calculation running")
        for(let i=0;i<10000000;i++)
        {
            return n*2
        } 
    }
    const result=useMemo(()=>{
        heavyCalculation(num)
    },[num])
  return (
    <div>
      <h2>Result:{result}</h2>
      <button onClick={()=>setNum(num+1)}>Increase Number</button>
      <input
      value={text}
      onChange={(e)=> setText(e.target.value)}
      placeholder='Type here'
      />
    </div>
  )
}

export default HeavyCalc
