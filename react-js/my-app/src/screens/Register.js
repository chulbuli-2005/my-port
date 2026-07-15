import React from 'react'

function Register()  {

    function handleRegister(event){
        event.preventDefault() //it handles the auto reload case 
        console.log("hello world")
    }
    let age =25
    const email ="ramesh@gmail.com"
  return (
    <form>
        {age>18 && email ==="rajesh@gmail.com" ?(
        
        <div>

      <input type='email' placeholder='enter email'></input>
      <button onClick={handleRegister}>Submit</button>
      </div>
        ) : (
            <p>you are a small kid,come back when you are 18 or Above 18</p>
        )}
    </form>
  )
}

export default Register
