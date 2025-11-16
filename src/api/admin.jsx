import AuthService from "./auth";

const API_URL = 'http://localhost:4120/admin';

// Remove the useNavigate hook from here


const AdminService = {

    addHotel: async (hotelData) => {
        const token = localStorage.getItem('token');
        let res = await fetch(`${API_URL}/addHotel`, {
            method: 'Post',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(hotelData),
        })
        if (res.ok) {
            return res.json();
        }else if (res.status === 403) {
        }else if (res.status === 403) {
            // Handle bad request error
            AuthService.logout();
            // Let the component handle navigation after the service call
            return { redirectToLogin: true };
        }
        
    },
    getReservationCountThisMonth: async () => {
        const token = localStorage.getItem('token');
        let res = await fetch(`${API_URL}/getReservationCount/thisMonth`, {
            method: 'Get',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        })
        if (res.ok) {
            return res.json();
        }else if (res.status === 403) {
            // Handle bad request error
            AuthService.logout();
            return { redirectToLogin: true };
        }
        return null;
    },

    getRCLast5Month : async () => {
        const token = localStorage.getItem('token');
        let res = await fetch(`${API_URL}/getReservationCount/ByLast5Month`, {
            method: 'Get',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        })
        if (res.ok) {
            return res.json();
        }else if (res.status === 403) {
            // Handle bad request error
            AuthService.logout();
            return { redirectToLogin: true };
        }
        return null;
    },

    getUserNumber : async () => {
        const token = localStorage.getItem('token');
        let res = await fetch(`${API_URL}/getUserCount`, {
            method: 'Get',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        })
        if (res.ok) {
            return res.json();
        }else if (res.status === 403) {
            // Handle bad request error
            AuthService.logout();
            return { redirectToLogin: true };
        }
        return null;
    },

    addHotel : async (tripData, file) => {
        // Check if file is provided and is an image
        if (file && file.size > 0) {
            const up = await AdminService.uploadImage(file); // Use AdminService.uploadImage
            if (up.status !== 200) {
                return up;
            }
            const d = await up.json();
            tripData.image = d.imageName;
        }

        const token = localStorage.getItem('token');
        let res = await fetch(`${API_URL}/addHotel`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(tripData),
        });
        return res;
    },

    addTrip : async (tripData, file) => {
        // Check if file is provided and is an image
        if (file && file.size > 0) {
            const up = await AdminService.uploadImage(file); // Use AdminService.uploadImage
            if (up.status !== 200) {
                return up;
            }
            const d = await up.json();
            tripData.image = d.imageName;
        }

        const token = localStorage.getItem('token');
        let res = await fetch(`${API_URL}/addTrip`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(tripData),
        });
        return res;
    },
    updateTrip: async (tripData, file) => {
        // Check if file is provided and is an image
        if (file && file.size > 0) {
            const up = await AdminService.uploadImage(file); // Use AdminService.uploadImage
            if (up.status !== 200) {
                return up;
            }
            const d = await up.json();
            tripData.image = d.imageName;
        }

        const token = localStorage.getItem('token');
        let res = await fetch(`${API_URL}/updateTrip`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(tripData),
        });
        return res;
    },
    updateHotel: async (tripData, file) => {
        // Check if file is provided and is an image
        if (file && file.size > 0) {
            const up = await AdminService.uploadImage(file); // Use AdminService.uploadImage
            if (up.status !== 200) {
                return up;
            }
            const d = await up.json();
            tripData.image = d.imageName;
        }

        const token = localStorage.getItem('token');
        let res = await fetch(`${API_URL}/updateHotel`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(tripData),
        });
        return res;
    },

    uploadImage: async (imageData) => {
        const token = localStorage.getItem('token');
        let formData = new FormData();
        formData.append('file', imageData); 
        let res = await fetch(`${API_URL}/addImage`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            body: formData, 
        });
        return res;
    },
    addCountry: async (countryData) => {
        const token = localStorage.getItem('token');
        let res = await fetch(`${API_URL}/addCountry`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: countryData,
        })
        return res;
    }


};

export default AdminService;