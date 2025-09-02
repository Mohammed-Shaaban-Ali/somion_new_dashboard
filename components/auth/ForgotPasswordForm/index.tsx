"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { z } from "zod";

import ProgressBar from "../shared/ProgressBar";
import { setCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import CustomizeTextField from "@/components/shared/form/CustomizeTextField";
import { FORGOT_PASSWORD_EMAIL_COOKIE } from "@/constants";
import { useRequestOtpMutation } from "@/redux/features/auth/authApi";
import { handleReqWithToaster } from "@/lib/handle-req-with-toaster";

export const ForgotPasswordSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }).email({
    message: "Invalid email address",
  }),
});

type Props = {};

export type IForgotPasswordForm = z.infer<typeof ForgotPasswordSchema>;

function ForgotPasswordForm({}: Props) {
  const router = useRouter();
  const [requestOtp, { isLoading }] = useRequestOtpMutation();
  const loginForm = useForm<IForgotPasswordForm>({
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const handleLoginSubmit = async (data: IForgotPasswordForm) => {
    if (data.email) {
      handleReqWithToaster("Requesting OTP ...", async () => {
        await requestOtp({
          email: data.email,
        }).unwrap();
        setCookie(FORGOT_PASSWORD_EMAIL_COOKIE, data.email);
        router.push("/auth/otp");
      });
    }
  };

  return (
    <div className="space-y-10 w-full">
      <ProgressBar currentStep={1} numberOfSteps={3} />

      <Form {...loginForm}>
        <form
          className="w-full flex flex-col gap-5"
          onSubmit={loginForm.handleSubmit(handleLoginSubmit)}
          noValidate
        >
          <CustomizeTextField
            name="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
          />

          <Button isLoading={isLoading} type="submit">
            Continue
          </Button>
        </form>
      </Form>
    </div>
  );
}

export default ForgotPasswordForm;
