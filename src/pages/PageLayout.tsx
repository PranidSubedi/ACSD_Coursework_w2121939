import {Outlet} from "react-router-dom";
import {NavBar} from "../components/Navbar";
import "../styles/PageLayout.css";

export function PageLayout() {
    return <div className="app">
    <div className="pageLayout">
        <div className="pageLayoutNavbar">
        <NavBar/>
        </div>
        <div className="pageLayoutOutlet"> 
        <Outlet/>
        </div>
    </div>
    </div>;
}