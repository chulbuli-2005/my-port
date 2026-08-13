import React from 'react'
// import { useEffect } from 'react'

// const CleanUpFunction = () => {
//     useEffect(()=>{
//         const timer=setInterval(()=>{
//             console.log("Running.....")
//         },1000)
//         return()=>{
//             clearInterval(timer)
//         }
//     },[])
//   return (
//     <div>
//       <h1>today is a good day</h1>
//     </div>
//   )
//}
//ex-2
import {useEffect} from 'react'
import {useState} from 'react'


const CleanUpFunction = () => {
    const [second, setSecond] = useState(0)

    useEffect(() => {

           const intervalid = setInterval(() => {
                setSecond(prev => prev + 1)
           
        }, 1000)
        
        //cleanup function

        return () => {
            console.log("Timer Stopped")
            clearInterval(intervalid)
        }
    }, [])
  return (
    <div>
      <h1>Seconds: {second}</h1>
    </div>
  )
}
export default CleanUpFunction
