import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import FormWrapper from "@/components/auth/shared/FormWrapper";
import React from "react";

type Props = {};

function page({}: Props) {
  return (
    <FormWrapper
      title="Forgot Password?"
      subtitle="Enter your email and we will send you a OTP to reset your password."
      isPrivatePolicy={false}
    >
      <ForgotPasswordForm />
    </FormWrapper>
  );
}

export default page;
