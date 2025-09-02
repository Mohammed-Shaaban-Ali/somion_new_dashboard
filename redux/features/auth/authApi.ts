import { baseApi, SuccessResponse } from "@/redux/app/baseApi";
import { setUser } from "./authSlice";
import {
  IAuthState,
  LoginDTO,
  GetOtpDTO,
  VerifyOtpDTO,
  ResetPasswordDTO,
} from "@/types/auth";

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Login Endpoint
    login: builder.mutation<SuccessResponse<IAuthState>, LoginDTO>({
      query: (data) => ({
        url: "/admin/login",
        method: "POST",
        body: data,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setUser(data.data));
          if (typeof window !== "undefined") {
            window.location.href = "/";
          }
        } catch (error) {
          console.error("Login failed:", error);
        }
      },
    }),

    // Request OTP for login/verification
    requestOtp: builder.mutation<SuccessResponse<IAuthState>, GetOtpDTO>({
      query: (data) => ({
        url: "/get-otp",
        method: "POST",
        body: data,
      }),
    }),

    // Verify OTP and login/register user
    verifyOtp: builder.mutation<SuccessResponse<IAuthState>, VerifyOtpDTO>({
      query: (data) => ({
        url: "/verify-otp",
        method: "POST",
        body: data,
      }),
    }),

    // Reset user password
    resetPassword: builder.mutation<
      SuccessResponse<IAuthState>,
      ResetPasswordDTO
    >({
      query: (data) => ({
        url: "/reset-password",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRequestOtpMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
} = authApi;
