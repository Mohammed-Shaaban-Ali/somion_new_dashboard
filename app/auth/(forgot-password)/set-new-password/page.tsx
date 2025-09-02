import SetNewPassword from "@/components/auth/SetNewPassword";
import FormWrapper from "@/components/auth/shared/FormWrapper";
import {
  FORGOT_PASSWORD_EMAIL_COOKIE,
  FORGOT_PASSWORD_OTP_COOKIE,
} from "@/constants";
import { cookies } from "next/headers";
import React from "react";

type Props = {};

async function page({}: Props) {
  const cookieStore = await cookies();

  const ForGetPasswordEmail = cookieStore?.get(
    FORGOT_PASSWORD_EMAIL_COOKIE
  )?.value;
  const ForGetPasswordOtp = cookieStore?.get(FORGOT_PASSWORD_OTP_COOKIE)?.value;

  return (
    <FormWrapper
      title="Create a New Password"
      subtitle="Set a strong password to keep your account secure"
      isPrivatePolicy={false}
    >
      <SetNewPassword
        ForGetPasswordOtp={ForGetPasswordOtp ?? ""}
        ForGetPasswordEmail={ForGetPasswordEmail ?? ""}
      />
    </FormWrapper>
  );
}

export default page;
