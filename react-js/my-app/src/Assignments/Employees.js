import React from 'react'

const Employees = () => {
    const employees = [
    { id: 1, name: "John", salary: 25000 },
    { id: 2, name: "David", salary: 42000 },
    { id: 3, name: "Sam", salary: 38000 },
    { id: 4, name: "Alex", salary: 52000 },
  ];
  return (
    <div>
      <h2>Employee Bonus</h2>
      {employees.map((e) => {
        const bonus = e.salary > 40000 ? 5000 : 2000;
        return (
          <p key={e.id}>
            {e.name} | Salary: ₹{e.salary} | Bonus: ₹{bonus} | Total Salary: ₹
            {e.salary + bonus}
          </p>
        );
      })}
    </div>
  )
}

export default Employees
