import React, { useState, useEffect } from "react";

const API_URL = 'http://localhost:4120/home';

const TripService = {
    getTrips: async (size = 0,page = 0) => {
        let res = await fetch(`${API_URL}/allTrips?page=${page}&size = ${size}`, {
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

    getTripsByCountryDateDebFin: async (country, dateDeb, dateFin, page = 0) => {
        let res = await fetch(`${API_URL}/trip?dest=${country}&dep=${dateDeb}&arr=${dateFin}&page=${page}`, {
            method: 'Get',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        if (res.ok) {
            return res.json();
        } else if (res.status === 400) {
            // Handle bad request error
            const errorData = await res.text();
            console.log('Error:', errorData);
        }
        return null;
    },

    countAll: async () => {
        let res = await fetch(`${API_URL}/tripCountAll`, {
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

    getCountries: async () => {
        let res = await fetch(`${API_URL}/allCountries`, {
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

export default TripService;