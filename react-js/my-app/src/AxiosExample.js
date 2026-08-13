import React from 'react'
import { useState,useEffect } from 'react'
import axios from "axios";
const AxiosExample = () => {

    const[users,setUsers]=useState([]);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((response)=>{
            setUsers(response.data)
        })
        .catch((error)=>{
            console.log("error:",error)
        })
    },[])
  return (
    <div style={{textAlign: "center"}}>
      <h1> User List</h1>
      {users.map((user)=>
        <div key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
        </div>
      )}
    </div>
  )
}

export default AxiosExample
//how it works
// useEffect() runs when component loads
// - setUsers() stores data in state
// - data is displayed using .map()