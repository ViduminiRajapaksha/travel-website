import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";

export const AuthProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState(() => {
        const saved = localStorage.getItem("userInfo");
        return saved ? JSON.parse(saved) : null;
    });

    useEffect(() => {
        if (userInfo) {
            localStorage.setItem("userInfo", JSON.stringify(userInfo));
        } else {
            localStorage.removeItem("userInfo");
        }
    }, [userInfo]);

    const logout = () => setUserInfo(null);

    return (
        <AuthContext.Provider value={{ userInfo, setUserInfo, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
