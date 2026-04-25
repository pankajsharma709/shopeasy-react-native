import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const Api = axios.create({
  baseURL: "https://dummyjson.com",
});

Api.interceptors.request.use(
  async function (config) {
    try {
      const token = await AsyncStorage.getItem("token");

      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
    } catch (error) {
      console.error("Error retrieving token:", error);
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

Api.interceptors.response.use(
  function (response) {
    return response;
  },
  async function (error) {
    if (error.response?.status === 401) {
      console.log("Unauthorized (401)");
      await AsyncStorage.clear();
    }

    return Promise.reject(error);
  },
);

export default Api;
