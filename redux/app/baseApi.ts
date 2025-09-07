import {
  createApi,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { RootState } from "./store";
import { toast } from "sonner";
import { API_URL } from "@/constants";

// Define error response type
export interface ErrorResponse {
  error: string[] | string;
  status: number;
}

// Define success response type with a dynamic DT
export interface SuccessResponse<DataType = any> {
  data: DataType;
  message: string;
  status: number;
}

// ✅ Helper for safe method detection
const getRequestMethod = (args: any): string => {
  if (typeof args === "string") return "GET";
  return (args.method || "GET").toUpperCase();
};

// ✅ Custom fetchBaseQuery with headers
const baseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.tokens?.accessToken;
    // const language = getCookie(NEXT_LOCALE) as Locale;

    // headers.set("accept-language", language);
    if (token) headers.set("authorization", `Bearer ${token}`);
    return headers;
  },
});

// ✅ Interceptor wrapper
const baseQueryWithInterceptor: typeof baseQuery = async (
  args,
  api,
  extraOptions
) => {
  const result = await baseQuery(args, api, extraOptions);
  const method = getRequestMethod(args);

  if (result.error) {
    const error = result.error as FetchBaseQueryError;
    if (typeof error.data === "object" && error.data !== null) {
      const errorResponse = error.data as ErrorResponse;
      // Show error toast only if it's not a GET request
      if (method !== "GET") {
        if (typeof errorResponse.error === "string") {
          toast.error(errorResponse.error || "Something went wrong");
        } else {
          errorResponse.error?.forEach((err) =>
            toast.error(err || "Something went wrong")
          );
        }
      }
    }
  } else if (result.data) {
    const successResponse = result.data as SuccessResponse;
    // ✅ Show success toast only for mutations
    if (method !== "GET") {
      if (typeof successResponse.data === "string") {
        toast.success(successResponse.data || "Success");
      } else {
        toast.success(successResponse.message || "Success");
      }
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithInterceptor,
  tagTypes: ["profile"],
  endpoints: () => ({}),
});
