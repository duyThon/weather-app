import axios from "axios";

export const getWeather = async ({ lat, lon, unitGroup }) => {
    try {
        const res = await axios.get(`${process.env.BASE_URL}/${lat}%2C${lon}?unitGroup=${unitGroup}&key=${process.env.API_KEY}&contentType=json`);
        return res.data;
    } catch (err) {
        throw new Error(err.message);
    }
}