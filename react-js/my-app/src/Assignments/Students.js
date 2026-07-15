import React from 'react'

const Students = ()=>{
    const students=[
     { id: 1, name: "Rahul", marks: 78 },
    { id: 2, name: "Priya", marks: 45 },
    { id: 3, name: "Amit", marks: 91 },
    { id: 4, name: "Riya", marks: 33 },
    { id: 5, name: "Neha", marks: 67 },
  ];

  const pass = students.filter((s)=>s.marks >= 50).length;
  const fail = students.filter((s)=>s.marks < 50).length;
  return (
    <div>
       <h2>Student Report</h2>

      {students.map((s) => (
        <p key={s.id}>
          {s.name}-{s.marks}-{s.marks>=50?"Pass":"Fail"}
        </p>
      ))}

      <h3>Total Pass: {pass}</h3>
      <h3>Total Fail: {fail}</h3>
    </div>
  )
}

export default Students
