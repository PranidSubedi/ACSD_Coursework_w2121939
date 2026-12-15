import { Link } from "react-router-dom";
export function NavBar () {

    return <>
    <div className="navbar">
    <Link to="/">Home</Link>
    <Link to="/prioritized">Prioritized</Link>
    <Link to="/search">Search</Link>
    </div>
    </>;
}