import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import { me } from "../services/auth";

const AuthContext =
createContext<any>(null);

export function AuthProvider({
    children,
}: any) {

    const [user, setUser] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        async function loadUser() {

            const token =
                localStorage.getItem("token");

            if (!token) {

                setLoading(false);

                return;

            }

            try {

                const response =
                    await me();

                setUser(
                    response.data
                );

            }

            catch {

                localStorage.removeItem(
                    "token"
                );

            }

            setLoading(false);

        }

        loadUser();

    }, []);

    return (

        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}

export function useAuth() {

    return useContext(
        AuthContext
    );

}