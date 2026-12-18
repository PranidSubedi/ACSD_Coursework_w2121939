import { Link } from "react-router-dom";
export function NavBar () {

    return <>
    <div className="navbar">
    <Link to="/search">Search</Link>
    <Link to="/home">Home</Link>
    <Link to="/prioritized">Prioritized</Link>
    </div>
    </>;
}