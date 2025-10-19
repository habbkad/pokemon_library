import axios, { AxiosRequestConfig, AxiosError } from "axios";

export type ApiError = {
  message: string;
  status?: number;
  data?: any;
};

const api = axios.create({
  baseURL: process.env.REACT_APP_POKEMON_URL, // Change to your API base URL
  headers: {
    "Content-Type": "application/json",
  },
});
const api2 = axios.create({
  baseURL: process.env.REACT_APP_POKEMON_URL_LOCAL, // Change to your API base URL
  headers: {
    "Content-Type": "application/json",
  },
});

export async function apiRequest<T>(
  url: string,
  config: AxiosRequestConfig = {}
): Promise<T> {
  try {
    const response = await api.request<T>({
      url,
      ...config,
      headers: {
        ...config.headers,
      },
    });

    return response.data;
  } catch (err) {
    const error = err as AxiosError;

    // Build a normalized ApiError
    const apiError: ApiError = {
      message: error.message,
    };

    if (error.response) {
      apiError.status = error.response.status;
      // Cast to `any` so we can safely inspect server-provided properties
      const respData = error.response.data as any;
      apiError.data = respData;
      // Enhance message when server provides details
      if (
        respData &&
        typeof respData === "object" &&
        (respData.message || respData.error)
      ) {
        apiError.message =
          (respData.message as string) ||
          (respData.error as string) ||
          apiError.message;
      }
    }

    // Re-throw a plain object (better serialization across boundaries)
    throw apiError;
  }
}
export async function apiRequest2<T>(
  url: string,
  config: AxiosRequestConfig = {}
): Promise<T> {
  try {
    const response = await api2.request<T>({
      url,
      ...config,
      headers: {
        ...config.headers,
      },
    });

    return response.data;
  } catch (err) {
    const error = err as AxiosError;

    // Build a normalized ApiError
    const apiError: ApiError = {
      message: error.message,
    };

    if (error.response) {
      apiError.status = error.response.status;
      // Cast to `any` so we can safely inspect server-provided properties
      const respData = error.response.data as any;
      apiError.data = respData;
      // Enhance message when server provides details
      if (
        respData &&
        typeof respData === "object" &&
        (respData.message || respData.error)
      ) {
        apiError.message =
          (respData.message as string) ||
          (respData.error as string) ||
          apiError.message;
      }
    }

    // Re-throw a plain object (better serialization across boundaries)
    throw apiError;
  }
}
