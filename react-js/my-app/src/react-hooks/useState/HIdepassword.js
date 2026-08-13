import React from 'react'
import { useState } from 'react'

const HIdepassword = () => {
    const[showPassword,setShowPassword]=useState(false)
    console.log(showPassword)
  return (
    <div style={{textAlign:"center"}}>
      <h2>Password Field</h2>
      <input
      type={showPassword ? "text" :"password"}
      placeholder="Enter password"
      />
      <button onClick={()=> setShowPassword(prev=>!prev)} >
        {showPassword ? 'Hide':'Show'}
      </button>
    </div>
  )
}

export default HIdepassword
