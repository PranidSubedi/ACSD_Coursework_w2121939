import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./pages/Home";
import { Prioritized } from "./pages/Prioritized";
import { Search } from "./pages/Search";
import { PageLayout } from "./pages/PageLayout";
import { Login } from "./pages/Login";


export default function App () {

    const router = createBrowserRouter ([
            { element : <PageLayout/>,
            children : [
                        { path : "/",
                        element : <Login/>,
                        },
                        { path : "/prioritized",
                        element : <Prioritized/>,
                        },
                        { path : "/search",
                        element : <Search/>,
                        },
                        { path : "/home",
                        element : <Home/>,
                        }
                        ],
            
            errorElement : <h1>Error Occured!</h1>,
            }]);
    return <>
    <RouterProvider router = {router}/>
    </>;
}