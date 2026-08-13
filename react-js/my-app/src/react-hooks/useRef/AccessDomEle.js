import React from 'react'
import { useRef } from 'react'

const AccessDomEle = () => {
    const inputRef=useRef(null);
    const handleFocus=()=>{
        inputRef.current.focus()//it is a prebuild function that focus on a point
    }

  return (
    <div>
        <input  ref={inputRef}type='text'placeholder='Enter Name'/>
         <button onClick={handleFocus}>Focus Input</button>
      
    </div>
  )
}

export default AccessDomEle