import React from 'react'

function EvenNumbers({ numbers }) {
  const evenNumbers = numbers.filter((num) =>num % 2=== 0);

  const total = evenNumbers.reduce((sum, num)=>sum+num,0);

  return (
    <div>
      <h2>Even Numbers</h2>

      {evenNumbers.map((num, index) => (
        <p key={index}>{num}</p>
      ))}

      <h3>Total Even Numbers: {evenNumbers.length}</h3>
      <h3>Sum: {total}</h3>
    </div>
  );
}

export default EvenNumbers;