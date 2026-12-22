import type { PropsWithChildren } from "react";
import { Link } from "react-router-dom";
import type { User } from "../types/user";


type ProtectedRouteProps = PropsWithChildren & {
    allowedRoles : string[];
};

export default function ProtectedRoute ({allowedRoles, children}: ProtectedRouteProps) {
    const rawCurrentUser = window.localStorage.getItem("CurrentUser");
    const currentUser: User = rawCurrentUser? JSON.parse(rawCurrentUser) : "";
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