import { baseApi, SuccessResponse } from "@/redux/app/baseApi";
import { IUser } from "@/types/auth";

const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ✅ get profile
    getProfile: builder.query<SuccessResponse<IUser>, void>({
      query: () => ({
        url: "/auth/me",
        method: "GET",
      }),
      providesTags: ["profile"],
    }),
  }),
});

export const { useGetProfileQuery } = profileApi;
