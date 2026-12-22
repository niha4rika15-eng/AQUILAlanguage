import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({
    baseURL: API,
    headers: { "Content-Type": "application/json" },
});

export const fetchLanguages = async () => {
    const res = await api.get("/languages");
    return res.data;
};

export const fetchCurriculum = async (langCode) => {
    const res = await api.get(`/curriculum/${langCode}`);
    return res.data;
};
