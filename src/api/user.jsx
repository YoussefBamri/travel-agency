const API_URL = "http://localhost:4120/user";
import AuthService from "./auth";

const UserService = {
    bookTrip: async (tripData) => {
        const token = localStorage.getItem("token");
        let res = await fetch(`${API_URL}/bookTrip`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(tripData),
        });
        return res;
    },
    signIn : async (userData) => {
        let res = await fetch(`http://localhost:4120/auth/signin`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });
        return res;
    }
}

export default UserService;