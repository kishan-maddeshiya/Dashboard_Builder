import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    // Load data from localStorage on app start
    useEffect(() => {
        const saved = localStorage.getItem("appUser");
        if (saved) {
            setUser(JSON.parse(saved));
        }
    }, []);

    // Save user into localStorage
    const saveUser = (fullName, email) => {
        const userData = { fullName, email };
        localStorage.setItem("appUser", JSON.stringify(userData));
        setUser(userData);
    };

    return (
        <AuthContext.Provider value={{ user, saveUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
