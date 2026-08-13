import './App.css'
import { createBrowserRouter, RouterProvider} from "react-router-dom";
// import {  } from 'react-router';
import Home from './component/Home';
import About from './component/About';
import Dashboard from './component/Dashboard';
import Navbar from './component/Navbar';
const router=createBrowserRouter(
  [
    {
      path:'/',
      element:
      <div>
        <Navbar/>
        <Home/>
      </div>

    },
    {
      path :'/about',
      element:
      <div>
        <Navbar/>
        <About/>
      </div>
    },
    {
      path:'/dashboard',
      element:
      <div>
        <Navbar/>
        <Dashboard/>
      </div>
    }
  ]
)
function App() {
  return (
    <>
      <RouterProvider router={router}/>
      {/* <Navbar/> */}
    </>
  )
}

export default App
