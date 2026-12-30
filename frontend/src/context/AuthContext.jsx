
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import {
    loginUser,
    getCurrentUser,
    refreshAccessToken
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Login
    const login = async (credentials) => {

        const tokenResponse = await loginUser(credentials);

        const accessToken = tokenResponse.access_token;
        const refreshToken = tokenResponse.refresh_token;

        const currentUser = await getCurrentUser(accessToken);

        localStorage.setItem("access_token", accessToken);
        localStorage.setItem("refresh_token", refreshToken);

        setUser(currentUser);

        return currentUser;
    };

    // Logout
    const logout = () => {

        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");

        setUser(null);
    };

    // Restore authentication after browser refresh
    useEffect(() => {

        const restoreSession = async () => {

            let accessToken = localStorage.getItem("access_token");
            const refreshToken = localStorage.getItem("refresh_token");

            if (!accessToken || !refreshToken) {
                setLoading(false);
                return;
            }

            try {

                let currentUser;

                try {

                    currentUser = await getCurrentUser(accessToken);

                } catch (error) {

                    // Refresh only when access token is unauthorized
                    if (error.response?.status !== 401) {
                        throw error;
                    }

                    const tokenResponse = await refreshAccessToken(
                        refreshToken
                    );

                    accessToken = tokenResponse.access_token;

                    localStorage.setItem(
                        "access_token",
                        accessToken
                    );

                    currentUser = await getCurrentUser(accessToken);
                }

                setUser(currentUser);

            } catch (error) {

                console.error(
                    "Session restoration failed:",
                    error
                );

                logout();

            } finally {

                setLoading(false);

            }
        };

        restoreSession();

    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: Boolean(user),
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Custom Hook
export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}
