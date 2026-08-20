import axios from "axios";

const apiClient = axios.create();

export const getData = async (endPoint)=> {
    try {
        const response = await apiClient.get(endPoint);
        return response;
    } catch(error) {
        console.log("error:",error);
    }
}