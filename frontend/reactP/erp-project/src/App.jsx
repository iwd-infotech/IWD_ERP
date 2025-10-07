import "./App.css";
import { createBrowserRouter, Route, Router, RouterContextProvider, RouterProvider, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Login_Signup from "./pages/Login_Signup";
import Applayout from "./components/Layout/Applayout";
import Errorpage from "./pages/Errorpage";
import Signup from "./pages/Signup";


const router = createBrowserRouter([
 
  {
    path:"/",
    element:<Applayout />,
    errorElement: <Errorpage />,
    children:[
      {
    path :"/",
    element:<Home/>
  },
  {
    path :"/about",
    element:<About/>

  },
  {
    path :"/contact",
    element:<Contact/>
  },
  {
    path :"/login",
    element:<Login_Signup/>
  },
  {
    path :"/signup",
    element:<Signup/>
  }
]
 }
  
])

function App() {

  return (
    <RouterProvider router={router}></RouterProvider>
    
  );
}

export default App;