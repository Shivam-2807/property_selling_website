import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { Mainlayout } from '../layouts/Mainlayout';
import Mainpage from "../../presentation/pages/Mainpage";
import About from "../../presentation/pages/About";
import Properties from "../../presentation/pages/Properties";
import Agents from "../../presentation/pages/Agents";
import ListingProperties from "../../presentation/pages/ListingProperties";
import Login from "../../presentation/components/Login";
import Signup from "../../presentation/components/Signup";

const Approutes = () => {
   const router =  createBrowserRouter([
    {
        path:'/',
        element:<Mainlayout/>,
        children:[
            {
                path:'',
                element:<Mainpage/>
            },
            {
                path:"/about",
                element:<About/>,
            },
            {
                path:'/properties',
                element:<Properties/>
            },
             {
                path:'/agents',
                element:<Agents/>
            },
            {
                path:'/listingproperties',
                element:<ListingProperties/>
            },
            
        ]
    }
   ])

  return <RouterProvider router={router}></RouterProvider>
}

export default Approutes
