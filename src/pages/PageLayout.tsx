import { Outlet } from "react-router-dom";
import { NavBar } from "../components/Navbar";

export function PageLayout () {
    return <>
    <NavBar/>
    <Outlet />
    </>;
}