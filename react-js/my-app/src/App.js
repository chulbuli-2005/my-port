import './App.css';
import About from './screens/About'; 
import Contact from './screens/Contact';
import Greeting from './components/Greeting';
import Usercard from './components/Usercard';
import Button from './components/Button';
import MessageBox from './components/MessageBox'; 
function App() {
  return (
    <div>
       <About/>
      <Contact/>
      <Greeting msg="Roshan"
            />
            <Usercard name="Rakesh"
            age={23}
            city="Bhubaneswar"
            />
            <Button/>
            <br/>
            <Button label="Submit"/>
            <MessageBox message=" App-> MessageBox "/>
    
    </div>
    //for more than one we have to give a parent element
  );
}

export default App;
