import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import About from "./Components/About/About";
import Portfolio from "./Components/Portfolio/Portfolio";
import Contact from "./Components/Contact/Contact";
import NotFound from "./Components/NotFound/NotFound";
import Home from "./Components/Home/Home";


export default function App() {
   let routes =  createBrowserRouter([{
    path:"", element:<Layout/>, children:[
      {index:true,element:<Home/>},
      {path:"About", element:<About/>},
      {path:"portfolio",element:<Portfolio/>},
      {path:"contact",element:<Contact/>},

      {path:"*",element:<NotFound/>}

    ]
  }])

  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
    </>
   
  )
}


