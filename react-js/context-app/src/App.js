import './App.css';
// import { createContext, useContext,useState , Provider} from 'react';
// import ChildA from './Component/ChildA';
import Counter from './Counter';


//step-1create context
// const UserContext=createContext();
// const ThemeContext=createContext();
//step-2 wrap all the child inside a provider

//step-3 : pass the value 
//step-4: consume the value in the respective place
function App() {
  // const [user,setUser]=useState({name :"web"})
  // const[theme,setTheme]=useState("light")
  return (
    // <UserContext.Provider value={user}>
    //   <ChildA/>

    // </UserContext.Provider>
    // <ThemeContext.Provider value={{theme,setTheme}}>
    //   <div id='container' 
    //   style={{backgroundColor:theme==='light'?'beige':'black'}}>
    //   <ChildA/>
    //   </div>
    // </ThemeContext.Provider>
    <div>
    <Counter/>
    </div>
  );
}

export default App;
// export {UserContext};
// export {ThemeContext};