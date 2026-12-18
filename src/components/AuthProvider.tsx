import { createContext, useContext, type PropsWithChildren, useState } from "react";
import type { User } from "../types/user";
import { login } from "../services/mockAuthenticationApi";

type AuthContext = {
    authToken?: string | null; // Accounting for resolve (string), null (reject) , undefined (pending)
    currentUser?: User | null;
    handleLogin: (email: string, password: string) => Promise<boolean>;
    handleLogout: () => void;
}
type AuthProviderProps = PropsWithChildren; //Just the props object with children of the tag
const AuthContext = createContext<AuthContext | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {

    const [authToken, setAuthToken] = useState<string | null>();
    const [currentUser, setCurrentUser] = useState<User | null>();

    async function handleLogin(email: string, password: string) {
        try {
            const response = await login(email, password);

            if (response[0]) {
                const { authToken: aT, user } = response[1];
                setAuthToken(aT);
                setCurrentUser(user);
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
    function handleLogout () {
        setAuthToken(null);
        setCurrentUser(null);
    }
    return <AuthContext.Provider value={{authToken, 
                                        currentUser, 
                                        handleLogin, 
                                        handleLogout}}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (context === undefined) {
        throw new Error("Use inside auth context provider")
    }
    return context;
}