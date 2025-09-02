"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import ProgressBar from "../shared/ProgressBar";
import { useRouter } from "next/navigation";
import { deleteCookie } from "cookies-next";
import {
  FORGOT_PASSWORD_EMAIL_COOKIE,
  FORGOT_PASSWORD_OTP_COOKIE,
} from "@/constants";
import CustomizeTextField from "@/components/shared/form/CustomizeTextField";
import { useResetPasswordMutation } from "@/redux/features/auth/authApi";
import { handleReqWithToaster } from "@/lib/handle-req-with-toaster";

type Props = { ForGetPasswordEmail: string; ForGetPasswordOtp: string };

// ✅ English validation schema
export const SetNewPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters long" })
      .regex(/[A-Z]/, {
        message: "Password must contain at least one uppercase letter",
      })
      .regex(/[a-z]/, {
        message: "Password must contain at least one lowercase letter",
      })
      .regex(/[0-9]/, {
        message: "Password must contain at least one number",
      })
      .regex(/[=\-+_.*&^%$#@!]/, {
        message:
          "Password must contain at least one special character (=-+_.*&^%$#@!)",
      }),
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

export type ISetNewPasswordForm = z.infer<typeof SetNewPasswordSchema>;

function SetNewPassword({ ForGetPasswordEmail, ForGetPasswordOtp }: Props) {
  const router = useRouter();
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const SetNewPasswordForm = useForm<ISetNewPasswordForm>({
    resolver: zodResolver(SetNewPasswordSchema),
  });

  const handleLoginSubmit = async (data: ISetNewPasswordForm) => {
    handleReqWithToaster("Resetting Password ...", async () => {
      await resetPassword({
        email: ForGetPasswordEmail,
        otp: ForGetPasswordOtp,
        password: data.password,
        new_password: data.confirm_password,
      }).unwrap();
      deleteCookie(FORGOT_PASSWORD_EMAIL_COOKIE);
      deleteCookie(FORGOT_PASSWORD_OTP_COOKIE);
      router.push("/login");
    });
  };

  return (
    <div className="space-y-10 w-full">
      <ProgressBar currentStep={3} numberOfSteps={3} />

      <Form {...SetNewPasswordForm}>
        <form
          className="w-full flex flex-col gap-5"
          onSubmit={SetNewPasswordForm.handleSubmit(handleLoginSubmit)}
        >
          <CustomizeTextField
            name="password"
            type="password"
            label="New Password"
            placeholder="Enter your new password"
          />

          <CustomizeTextField
            name="confirm_password"
            type="password"
            label="Confirm Password"
            placeholder="Re-enter your password"
          />

          <Button isLoading={isLoading} type="submit">
            Save New Password
          </Button>
        </form>
      </Form>
    </div>
  );
}

export default SetNewPassword;
