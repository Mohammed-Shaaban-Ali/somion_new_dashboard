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
        url: "/auth/login",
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
        url: "/auth/forgot-password",
        method: "POST",
        body: data,
      }),
    }),

    // Verify OTP and login/register user
    verifyOtp: builder.mutation<SuccessResponse<IAuthState>, VerifyOtpDTO>({
      query: (data) => ({
        url: "/auth/verify-otp",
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
        url: "/auth/reset-password",
        method: "POST",
        body: data,
      }),
    }),
    // logout user
    logoutUser: builder.mutation<SuccessResponse<IAuthState>, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRequestOtpMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
  useLogoutUserMutation,
} = authApi;
