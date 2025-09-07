import { USER_COOKIE, TOKEN_COOKIE } from "@/constants/index";
import { IAuthState, IUser } from "@/types/auth";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { setCookie, getCookie, deleteCookie } from "cookies-next";

const initialState: IAuthState = {
  user: getCookie(USER_COOKIE)
    ? JSON?.parse(getCookie(USER_COOKIE) as string)
    : null,
  tokens: getCookie(TOKEN_COOKIE)
    ? JSON.parse(getCookie(TOKEN_COOKIE) as string)
    : { accessToken: "", refreshToken: "" },
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<NonNullable<IAuthState>>) => {
      state.user = action.payload.user;
      state.tokens = action.payload.tokens;
      setCookie(USER_COOKIE, action.payload.user);
      setCookie(TOKEN_COOKIE, action.payload?.tokens);
    },
    logoutUser: (state) => {
      state.user = {} as IUser;
      state.tokens = { accessToken: "", refreshToken: "" };
      deleteCookie(USER_COOKIE);
      deleteCookie(TOKEN_COOKIE);
      window.location.href = "/";
    },
  },
});

export const { setUser, logoutUser } = authSlice.actions;
export default authSlice;
