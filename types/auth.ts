export interface LoginDTO {
  email: string;
  password: string;
}

export interface IUser {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  avatar: string;
  isActive: boolean;
  isEmailVerified: boolean;
  managerId: number;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  profile: {
    id: number;
    jobTitle: string;
    department: string;
    about: string;
    language: string;
    timeZone: string;
    weekStartDay: string;
    dateFormat: string;
    timeFormat: string;
    flyoutToastMessage: boolean;
    timezoneChangeNotification: boolean;
    createdAt: string;
    updatedAt: string;
  };
}

export interface IAuthState {
  user: IUser;
  tokens: { accessToken: string; refreshToken: string };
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
  newPassword: string;
}
