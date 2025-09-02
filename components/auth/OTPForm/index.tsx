"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import ProgressBar from "../shared/ProgressBar";
import { useRouter } from "next/navigation";
import OtpInput from "@/components/shared/form/OtpInput";
import { useVerifyOtpMutation } from "@/redux/features/auth/authApi";
import { handleReqWithToaster } from "@/lib/handle-req-with-toaster";
import { FORGOT_PASSWORD_OTP_COOKIE } from "@/constants";
import { setCookie } from "cookies-next";

export const OTPSchema = z.object({
  otp: z.string().length(6, { message: "OTP must be exactly 6 digits" }),
});

type Props = { ForGetPasswordEmail: string };

export type IOTPForm = z.infer<typeof OTPSchema>;

function OTPForm({ ForGetPasswordEmail }: Props) {
  const router = useRouter();
  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
  const OtpForm = useForm<IOTPForm>({
    resolver: zodResolver(OTPSchema),
  });

  const handleLoginSubmit = async (data: IOTPForm) => {
    handleReqWithToaster("Verifying OTP ...", async () => {
      await verifyOtp({
        email: ForGetPasswordEmail,
        otp: data.otp,
      }).unwrap();
      setCookie(FORGOT_PASSWORD_OTP_COOKIE, data.otp);
      router.push("/auth/set-new-password");
    });
  };

  console.log(OtpForm.getValues("otp"));
  return (
    <div className="space-y-10 w-full">
      <ProgressBar currentStep={2} numberOfSteps={3} />

      <Form {...OtpForm}>
        <form
          className="w-full flex flex-col gap-5"
          onSubmit={OtpForm.handleSubmit(handleLoginSubmit)}
        >
          {/* OTP with 6 digits */}
          <OtpInput form={OtpForm} name="otp" numberOfInputs={6} />

          <Button isLoading={isLoading} type="submit">
            Verify Code
          </Button>
        </form>
      </Form>
    </div>
  );
}

export default OTPForm;
