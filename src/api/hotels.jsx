const API_URL = 'http://localhost:4120/home';

const HotelService = {
    getHotels: async (page = 0) => {
        let res = await fetch(`${API_URL}/allHotels?page=${page}`, {
            method: 'Get',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        if (res.ok) {
            return res.json();
        }
        return null;
    },
    countAll : async () => {
        let res = await fetch(`${API_URL}/hotelCountAll`, {
            method: 'Get',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        if (res.ok) {
            return res.json();
        }
        return null;
    }
};

export default HotelService;