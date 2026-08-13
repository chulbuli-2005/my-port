import React from 'react'
import { useState } from 'react'
import App from '../../App';
const  Toggle= () => {
    const [isOn,setIsOn] = useState(false);
  return (
    <div style={{textAlign:'center', background:'lightblue'}}>
        <h2>Status :{isOn ? "ON" : "OFF"}</h2>
        <button onClick={() => setIsOn(!isOn)}>
            {isOn ? 'Turn OFF' : 'Turn ON'}
        </button>
      
    </div>
  )
}

export default Toggle
