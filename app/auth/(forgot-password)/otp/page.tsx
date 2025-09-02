import OTPForm from "@/components/auth/OTPForm";
import FormWrapper from "@/components/auth/shared/FormWrapper";
import { FORGOT_PASSWORD_EMAIL_COOKIE } from "@/constants";
import { cookies } from "next/headers";
import React from "react";

type Props = {};

async function page({}: Props) {
  const cookieStore = await cookies();

  const ForGetPasswordEmail = cookieStore?.get(
    FORGOT_PASSWORD_EMAIL_COOKIE
  )?.value;
  return (
    <FormWrapper
      title="Forgot Password?"
      subtitle={`Enter the OTP code sent to your email ${ForGetPasswordEmail?.slice(
        0,
        3
      )}***${ForGetPasswordEmail?.slice(-3)}`}
      isPrivatePolicy={false}
    >
      <OTPForm ForGetPasswordEmail={ForGetPasswordEmail ?? ""} />
    </FormWrapper>
  );
}

export default page;
