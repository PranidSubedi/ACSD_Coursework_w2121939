import { createContext, useContext, type PropsWithChildren, useState, useEffect } from "react";
import type { User } from "../types/user";
import { login } from "../services/mockAuthenticationApi";

type AuthContext = {
    authToken?: string | null; // Accounting for resolve (string), null (reject) , undefined (pending)
    currentUser?: User | null;
    handleLogin: (email: string, password: string) => Promise<boolean | undefined>;
    handleLogout: () => void;
}
type AuthProviderProps = PropsWithChildren; //Just the props object with children of the tag
const AuthContext = createContext<AuthContext | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {
    const [authToken, setAuthToken] = useState<string | null>();
    const [currentUser, setCurrentUser] = useState<User | null>();

    useEffect(() => {
        if (window.localStorage.getItem("CurrentUser") && window.localStorage.getItem("CurrentUser") == "") {
            setAuthToken(null);
            setCurrentUser(null);
        }
        else { //Lines added because reload used to tank thr application
            const rawUser = window.localStorage.getItem("CurrentUser");
            const aT = window.localStorage.getItem("AuthToken");
            const user = rawUser ? JSON.parse(rawUser) : {};
            setAuthToken(aT);
            setCurrentUser(user);

        }

    }, []); //Allows to show permission denied if write url without logging in instead of loading

    async function handleLogin(email: string, password: string) {
        try {
            const response = await login(email, password);

            if (response[0]) {
                const { authToken: aT, user } = response[1];
                setAuthToken(aT);
                setCurrentUser(user);
                window.localStorage.setItem("CurrentUser", JSON.stringify(user));
                window.localStorage.setItem("AuthToken", aT);
                return true
            }
            else {
                setAuthToken(null);
                setCurrentUser(null);
                return false;
            }
        }
        catch {
            setAuthToken(null);
            setCurrentUser(null);

        }
    }
    function handleLogout() {
        setAuthToken(null);
        setCurrentUser(null);
        window.localStorage.setItem("CurrentUser", "");
        window.localStorage.setItem("AuthToken", "");
    }
    return <AuthContext.Provider value={{
        authToken,
        currentUser,
        handleLogin,
        handleLogout
    }}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (context === undefined) {
        throw new Error("Use inside auth context provider")
    }
    return context;
}