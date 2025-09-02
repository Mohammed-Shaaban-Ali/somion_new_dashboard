export interface LoginDTO {
  email: string;
  password: string;
}

export interface IUser {
  id: number;
  username: string;
  email: string;
  phone: string;
  name: string;
  image?: string;
  first_name: string;
  last_name: string;
  lang: string;
}

export interface IAuthState {
  user: IUser | null;
  token: string | null;
}

export interface GetOtpDTO {
  email: string;
}

export interface VerifyOtpDTO {
  email: string;
  otp: string;
}

export interface ResetPasswordDTO {
  email: string;
  otp: string;
  password: string;
  new_password: string;
}
