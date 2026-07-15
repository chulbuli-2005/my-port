import './App.css';
// import About from './screens/About'; 
// import Contact from './screens/Contact';
// import Greeting from './components/Greeting';
// import Usercard from './components/Usercard';
// import Button from './components/Button';
// import MessageBox from './components/MessageBox'; 
// import Register from './screens/Register'; 
// import UserList from './screens/UserList'; 
import EvenNumbers from './Assignments/EvenNumbers';
import Students from './Assignments/Students';
import Products from './Assignments/Products';
import Employees from './Assignments/Employees';
import Cart from './Assignments/Cart';
import Result from './Assignments/Result';
function App() {
  const numbers=[12, 15, 20, 33, 44, 51, 60];
  return (
    <div>
       {/* <About/>  */}
      {/* <Contact/>
      <Greeting msg="Roshan"
            /> */}
            {/* <Usercard name="Rakesh"
            age={23}
            city="Bhubaneswar" */}
        
            {/*<Button/>
            <br/>
            <Button label="Submit"/>
            <MessageBox message=" App-> MessageBox "/> */}
            {/* <Register/>  */}
            {/* <UserList/>  */}

            <EvenNumbers numbers={numbers}/>
            <Students/>
            <Products/>
            <Employees/>
            <Cart/>
            <Result/>
    
    </div>
    //for more than one we have to give a parent element
  );
}

export default App;
