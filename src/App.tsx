import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./pages/Home";
import { Prioritized } from "./pages/Prioritized";
import { Search } from "./pages/Search";
import { PageLayout } from "./pages/PageLayout";
import { Login } from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Admin from "./pages/Admin";
import AddMovie from "./pages/AddMovie";
import DeleteMovie from "./pages/DeleteMovie";
import "./App.css";


export default function App () {

    const router = createBrowserRouter ([
            { path : "/",
                        element : <Login/>,
                        errorElement : <h1>Error Occured!</h1>,
                        },
            { element : <ProtectedRoute allowedRoles={["User", "Admin"]}>
                            <PageLayout/>
                        </ProtectedRoute>,
            children : [
                        
                        { path : "/prioritized",
                        element : <Prioritized/>,
                        },
                        { path : "/search",
                        element : <Search/>,
                        },
                        { path : "/home",
                        element : <Home/>,
                        },
                        { path : "/admin",
                        element :<ProtectedRoute allowedRoles={["Admin"]}>
                                        <Admin/>
                                </ProtectedRoute>,
                        children : [
                                    { path : "/admin/add",
                                    element : <AddMovie/>,
                                    },
                                    { path : "/admin/delete",
                                    element : <DeleteMovie/>,
                                    },
                                    { path : "/admin/update",
                                    element : <Prioritized/>,
                                    } 
                                    ]}
                        ],
            errorElement : <h1>Error Occured!</h1>,
            }]);
    return <div className="app">
    <RouterProvider router = {router}/>
    </div>;
}