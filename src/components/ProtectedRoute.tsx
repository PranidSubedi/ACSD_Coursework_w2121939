import type { PropsWithChildren } from "react";
import { useAuth } from "./AuthProvider";
import { Link } from "react-router-dom";


type ProtectedRouteProps = PropsWithChildren & {
    allowedRoles : string[];
};

export default function ProtectedRoute ({allowedRoles, children}: ProtectedRouteProps) {
    const {currentUser} = useAuth();
    if  ((currentUser === undefined)) {
        return <p>Loading...</p>;
    }
    if ( (currentUser === null)  || (allowedRoles && !allowedRoles.includes(currentUser.role)) ){
        return <div>
            <p>Permission Denied</p>
            <Link to="/">Try Logging In Again?</Link>
            </div>;
    }
    return children;
}