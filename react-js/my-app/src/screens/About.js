import React from 'react'
import Title from '../components/Title';
import UnOrdered from '../components/UnOrdered';

const About = () => {
  return (
    <div>
      {/* <Title name ="Today i read news"/>
      <Title name = "Today we start react props"/>
      <Title name ="good day"/>
      <Title name ="get discountes"/>
      <Title name = "class is full of noise"/>
      <title test ="rainy day"/>
      <Title demo ="it is a flower"/>
      <UnOrdered/> */}
      <Title
      name="Chitrotpala Sahoo"
      contactNumber={966345123}
      collegeName={'NIT'}
      schoolName={'DPS'}
      rollNumber={13}
      />
    </div>
  )
}

export default About
