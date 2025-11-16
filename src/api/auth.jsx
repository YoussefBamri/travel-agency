

const API_URL = 'http://localhost:4120';


// Auth service functions
const AuthService = {
    // Login user
    login: async (cin, password) => {
        const response = await fetch(`${API_URL}/auth/generateToken`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({"username" : cin, "password" : password }),
        });
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('token', data.token);
            return true;
        }else {
            return false;
        }
        
    },
    
    // Register user
    register: async (userData) => {
            const response = await fetch(API_URL+"/auth/addNewUser", {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });
            return response.data;
    },
    
    // Logout user
    logout: () => {
        localStorage.removeItem('token');
    },
    
    isAdmin: async () => {
        const token = localStorage.getItem('token');
        try{
            if (token != null) {
                let res = await fetch(`${API_URL}/admin/isAdmin`, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    method: 'Get',
                })
                if (res.ok) {
                    return true;
                }
            }
        }catch (error) {
            return false;
        }
        return false;
    },

    isAuthenticated: async () => {
        const token = localStorage.getItem('token');
        if(token){
            try {
                let res = await fetch(`${API_URL}/user/isValid`, {
                    method: 'Get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                })
                if (res.ok) {
                    return true;
                }
            } catch (error) {
                AuthService.logout();
                return false;
             }
        }
        AuthService.logout();
        return false;
    },
    
    
};

export default AuthService;