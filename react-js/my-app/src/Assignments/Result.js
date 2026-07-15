import React from 'react'

const Result = () => {
    const result = [
    { name: "A", marks: 450, total: 500 },
    { name: "B", marks: 380, total: 500 },
    { name: "C", marks: 250, total: 500 },
    { name: "D", marks: 180, total: 500 },
  ];
  return (
    <div>
      <h2>Student Grades</h2>
      {result.map((r, index) => {
        const percentage = (r.marks / r.total) * 100;
        let grade;
        if (percentage >= 90)
          grade = "A+";
        else if (percentage >= 75)
          grade = "A";
        else if (percentage >= 60)
          grade = "B";
        else if (percentage >= 40)
          grade = "C";
        else
          grade = "Fail";
        return (
          <p key={index}>
            {r.name} | Percentage: {percentage}% | Grade: {grade}
            </p>
        );
    })}
    </div>
  )
}

export default Result
