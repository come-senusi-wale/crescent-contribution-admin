import axios from "axios"
// export const baseURL = `http://localhost:8000`
export const baseURL = `https://crescent-contribution-server.vercel.app`


export const axiosInstance = () => {
    const token = typeof window !== "undefined" && localStorage.getItem("adminToken");
    return axios.create({
        baseURL: baseURL,
        headers: {
            Authorization: !!token ? `Bearer ${token}` : "",
        }
    })
};