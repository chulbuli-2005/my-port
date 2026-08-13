import React, { useEffect, useState } from 'react'

 const RunsOnlyOnce = () => {
    //ex-1
    const[count,setCount]=useState(0);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>console.log(data))
    },[])
  return (
    <div>
    <h1>users</h1>
    <h2>count:{count}</h2>
    <button onClick={()=>setCount(count+1)}>
        Click Me
    </button>
     </div>
  )

// example - 2 :-
//     const [count, setCount] = useState(0)

//     useEffect(() => {
//         console.log("Component rendered only once")
//     },[])
//   return (
//     <div>
//       <p>Cuurent count : {count}</p>
//       <button onClick={() => setCount(count + 1)}>
//         Increment
//       </button>
//     </div>
//   )
}


export default RunsOnlyOnce
