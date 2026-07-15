import React from 'react'

const UserList = () => {
    let data = [
        {
            name: "tanish",
            email:"tanish@gmail.com",
            rollno: 12

        },
        {
            name: "manish",
            email:"manish@gmail.com",
            rollno: 16

        },
        {
            name: "abhispa",
            email:"abhispa@gmail.com",
            rollno: 20 

        },
        {
            name: "raghab",
            email:"raghab@gmail.com",
            rollno: 21

        }
      ]
  return (
    <div>
      {data.map(({ name,email,rollno}) =>{
        return(
            <div>
                <h1>{name}</h1>
                <p>{email}</p>
                <p>{rollno}</p>
                </div>
        )

      })}
    </div>
  )
}

export default UserList
