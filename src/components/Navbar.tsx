import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";
import "../styles/Navbar.css";
export function NavBar() {
    const { currentUser, handleLogout } = useAuth();
    const user = currentUser
        ?.name;
    const navigate = useNavigate();

    function logout() {
        handleLogout();
        navigate("/");
    }
    return < div className="navbar" > 
        < div className="userName" > <p>Hello {user}</p>
            <button onClick={logout}>Log Out</button>
        </div>
        <nav>
        <Link to="/search">Search</Link>
        <Link to="/home">Home</Link>
        <Link to="/prioritized">Prioritized</Link>
        {
            (
                currentUser
                    ?.role.includes("Admin")
            ) && <Link to="/admin">Admin</Link>
        }
        </nav>

    </div>
    ;
}