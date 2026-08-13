import React from 'react'
import {useRef} from'react'
import { useState } from 'react'
const RenderComponent = () => {
    const[state,setState]=useState(0)
    const count =useRef(0)
    count.current++;
  return (
    <div>
      <h2>component randered in {count.current}times </h2>
      <h2>Count:{state}</h2>
      <button onClick={()=>{setState(state+1)}}>Click me</button>
    </div>
  )
}

export default RenderComponent