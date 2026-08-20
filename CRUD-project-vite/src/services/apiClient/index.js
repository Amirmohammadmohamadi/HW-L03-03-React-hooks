import axios from "axios";

const apiClient = axios.create({
    timeout:10000,
});

export const getData = async (endPoint)=> {
    try {
        const response = await apiClient.get(endPoint);
        console.log(response);
        return response;
    } catch(error) {
        console.log("error:",error)
    }
}