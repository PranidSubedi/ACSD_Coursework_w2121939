import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./pages/Home";
import { Prioritized } from "./pages/Prioritized";
import { Search } from "./pages/Search";
import { PageLayout } from "./pages/PageLayout";


export default function App () {

    const router = createBrowserRouter ([
            { element : <PageLayout/>,
            children : [
                        { path : "/",
                        element : <Home/>,
                        },
                        { path : "/prioritized",
                        element : <Prioritized/>,
                        },
                        { path : "/search",
                        element : <Search/>,
                        }
                        ],
            
            errorElement : <h1>Error Occured!</h1>,
            }]);
    return <>
    <RouterProvider router = {router}/>
    </>;
}