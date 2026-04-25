import Toast from "react-native-toast-message";
import Api from "./ApiConfig";

const extractErrorMessage = (error, fallback = "Something went wrong") => {
  const apiData = error?.response?.data;

  if (typeof apiData === "string" && apiData.trim()) {
    return apiData;
  }

  if (typeof apiData?.message === "string" && apiData.message.trim()) {
    return apiData.message;
  }

  if (typeof error?.message === "string" && error.message.trim()) {
    return error.message;
  }

  return fallback;
};

// GET request
export const getRequest = async (url, params = {}) => {
  try {
    const response = await Api.get(url, { params });

    if (response?.status === 200) {
      return response.data;
    } else {
      throw new Error(`Unexpected response status: ${response?.status}`);
    }
  } catch (error) {
    console.error("Error in GET request:", error);

    // Enhanced error handling
    if (error.response) {
      // Server error (e.g., 401, 404, 500, etc.)
      throw new Error(extractErrorMessage(error, "API request failed"));
    } else if (error.request) {
      // Network error (e.g., no response from server)
      throw new Error(
        "No response from the server. Please check your network connection.",
        Toast.LONG,
      );
    } else {
      // Unexpected error (e.g., request misconfiguration)
      throw new Error(`Unexpected error: ${error.message}`, Toast.LONG);
    }
  }
};

// POST request
export const postRequest = async (url, data = {}) => {
  try {
    const response = await Api.post(url, data);
    if (response?.status === 200) {
      return response.data;
    } else {
      throw new Error("Unexpected response status");
    }
  } catch (error) {
    console.log("Error in POST request:", error);

    if (error.response) {
      throw new Error(extractErrorMessage(error, "Request failed"));
    }

    if (error.request) {
      throw new Error(
        "No response from server. Check your internet connection.",
      );
    }

    throw new Error(extractErrorMessage(error, "Request failed"));
  }
};

// PUT request
export const putRequest = async (url, data = {}) => {
  try {
    const response = await Api.put(url, data);
    if (response?.status === 200) {
      return response.data;
    } else {
      throw new Error(`Unexpected response status: ${response?.status}`);
    }
  } catch (error) {
    console.error("Error in PUT request:", error);
    if (error?.response?.data?.message) {
      Toast.show(error?.response?.data?.message, Toast.LONG);
    }

    // Enhanced error handling
    if (error.response) {
      throw new Error(`API error: ${error.response?.data || error.message}`);
    } else if (error.request) {
      Toast.show(
        "No response from the server. Please check your network connection.",
        Toast.LONG,
      );
    } else {
      Toast.show(`Unexpected error: ${error.message}`, Toast.LONG);
    }
  }
};

// DELETE request
export const deleteRequest = async (url, data = {}) => {
  try {
    const response = await Api.delete(url, { data });

    if (response?.status === 200) {
      return response.data;
    } else {
      throw new Error(`Unexpected response status: ${response?.status}`);
    }
  } catch (error) {
    console.error("Error in DELETE request:", error);

    // Enhanced error handling
    if (error.response) {
      Toast.show(
        `API error: ${error.response?.data || error.message}`,
        Toast.LONG,
      );
    } else if (error.request) {
      Toast.show(
        "No response from the server. Please check your network connection.",
        Toast.LONG,
      );
    } else {
      Toast.show(`Unexpected error: ${error.message}`, Toast.LONG);
    }
  }
};
