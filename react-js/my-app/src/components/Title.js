import React from 'react'

const Title = ({name,contactNumber,schoolName,collegeName,rollNumber}) => {
  return(
    <>
    <div>
      <div>
        <div>
          <h1 style={{fontsize :50,color :"red"}}>{name}</h1>
        </div>
      </div>
    </div>
    <h1 style={{fontsize :50,color :"red"}}>{contactNumber}</h1>
    <h1 style={{fontsize :50,color :"red"}}>{schoolName}</h1>
    <h1 style={{fontsize :50,color :"red"}}>{collegeName}</h1>
    <h1 style={{fontsize :50,color :"red"}}>{rollNumber}</h1>
    
    </>
  ) 
  
}

export default Title
