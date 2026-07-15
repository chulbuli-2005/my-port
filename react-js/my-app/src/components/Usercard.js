import React from 'react'

const Usercard = ({name,age,city}) => {
  const style ={
    card:{
      border: "1px solid #ccc",
      borderRadius :"10px",
      padding :"15px",
      width :"250px",
      margin:"10px",
      backgroundcolor:"yellow"
    }
  }
  return (
    <div style={style.card}>
      <h2>User Details</h2>
      <h3> Name: {name}</h3>
      <p>Age: {age}</p>
      <p> City: {city}</p>
    </div>
  )
}

export default Usercard
