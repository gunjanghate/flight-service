import axios from "axios";

const API = "http://localhost:8080/flights";

export const saveFlight = async (flight) => {
    try {
        const response = await axios.post(API, flight);
        return response;
    } catch (error) {
        console.error('saveFlight - error', error);
        throw error;
    }
};

export const getAllFlights = async () => {
    try {
        const response = await axios.get(API);
        return response;
    } catch (error) {
        console.error('getAllFlights - error', error);
        throw error;
    }
};

export const getFlightByCode = async (code) => {
    try {
        const response = await axios.get(`${API}/${code}`);
        return response;
    } catch (error) {
        console.error('getFlightByCode - error', error);
        throw error;
    }
};

export const getFlightsByCarrier = async (carrier) => {
    try {
        const response = await axios.get(`${API}/carrier/${carrier}`);
        return response;
    } catch (error) {
        console.error('getFlightsByCarrier - error', error);
        throw error;
    }
};

export const getFlightsByRoute = async (source, destination) => {
    try {
        const response = await axios.get(
            `${API}/route?source=${source}&destination=${destination}`
        );
        return response;
    } catch (error) {
        console.error('getFlightsByRoute - error', error);
        throw error;
    }
};

export const getFlightsByPriceRange = async (min, max) => {
    try {
        const response = await axios.get(
            `${API}/price?min=${min}&max=${max}`
        );
        return response;
    } catch (error) {
        console.error('getFlightsByPriceRange - error', error);
        throw error;
    }
};

export const deleteFlight = async (code) => {
    try {
        const response = await axios.delete(`${API}/${code}`);
        return response;
    } catch (error) {
        console.error('deleteFlight - error', error);
        throw error;
    }
};