import React, { useCallback } from 'react'
import { useState } from 'react'
const child=(({handleClick})=>{
    console.log("child re-rendered")
    return <button onClick={handleClick}>Click</button>
});
const PreventchildRender = () => {

    const [count,setCount]=useState(0);
    // const handleClick=()=>{
    //     console.log("clicked")
    // };
    const handleClick= useCallback(()=>{
        console.log("clicked")
    },[])
  return (
    <div>
      <child handleClick={handleClick}/>
      <button onClick={()=>setCount(count+1)}>Count {count}</button>
    </div>
  )
}

export default PreventchildRender
