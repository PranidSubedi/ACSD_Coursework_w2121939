import { Link, Outlet } from "react-router-dom";

export default function Admin() {
    return <>
    <Link to="/admin/add">Add</Link>
    <Link to="/admin/delete">Delete</Link>
    <Link to="/admin/update">Update</Link>
    <Outlet/>
    </>;    
}