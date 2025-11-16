import React, { useEffect, useState } from 'react';
const API_URL = 'http://localhost:4120/home';





const GetCurrentPerMaxReservations = ({ tripId }) => {
    const [numret,setNumret] = useState("");
    
    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('token');
            let res = await fetch(`${API_URL}/cuurrentPerMaxCapacity?tripId=${tripId}`, {
                method: 'Get',
                headers: {
                    'Content-Type': 'application/json',
                },
            })
            if (res.ok) {
                const data = await res.json();
                setNumret(data);
            }
        };
        fetchData();
    }, [tripId]);

    // Return formatted string using current and max properties of the numret object
    return numret && typeof numret === 'object' ? `${numret.current}/${numret.max}` : "";
}

export default GetCurrentPerMaxReservations;