import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getPublicKey = async () => {
  const response = await api.get(
    "/keys/public-key"
  );

  return response.data;
};

export const verifyKey = async (
  text: string
) => {
  const response = await api.post(
    "/keys/verify",
    {
      text,
    }
  );

  return response.data;
};

export const getData = async (
  apiKey: string
) => {
  const response = await api.get(
    "/secure-data",
    {
      headers: {
        "Key": apiKey
      }
    }
  );
  return response.data;
};

export default api;