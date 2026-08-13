import {React, useEffect,useState } from 'react'

const RunsEveryRender = () => {
    const[count,setCount]=useState(0)
    useEffect(() =>{
      console.log("Component rendered")
    })
  return(
    <div>
      <p> Current Count : {count}</p>
      <button onClick={() =>setCount(count +1)}>
        Increment
      </button>
    </div>
  )
}

export default RunsEveryRender
