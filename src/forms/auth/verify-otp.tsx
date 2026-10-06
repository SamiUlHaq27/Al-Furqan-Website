"use client";

import { useState, useRef } from "react";
import { DarkModeBtn } from "../../components/dark-mode.btn";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PATHS } from "../../utils";

export function VerifyOtp() {
  const router = useRouter();
  // State for 6-digit OTP
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));

  // Refs to handle automatic focusing between inputs
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const value = e.target.value;

    // Only allow numbers
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    // Take only the last character in case of quick typing/pasting
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto-focus next input if a number was entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    // Auto-focus previous input on backspace if current input is empty
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const otpCode = otp.join("");
    console.log("Verifying OTP:", otpCode);
    router.push(PATHS.LOGIN);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black p-4 transition-colors duration-300 relative">
      <div className="absolute top-4 right-4">
        <DarkModeBtn />
      </div>

      <div className="w-full max-w-md bg-white dark:bg-white-250 rounded-2xl shadow-xl p-8 transition-colors duration-300">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-2">
            Verify Your Email
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            We&apos;ve sent a 6-digit verification code to your email.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleVerify}>
          <div className="flex justify-between gap-2 mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-12 h-14 text-center text-xl font-bold border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white transition-colors outline-none"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={otp.some((digit) => digit === "")}
            className="w-full bg-yellow-500 hover:bg-yellow-600 dark:bg-yellow-500 dark:hover:bg-yellow-600 text-white dark:text-black font-medium py-2.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Verify Code
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>
            Didn&apos;t receive the code?{" "}
            <button
              type="button"
              className="text-yellow-600 dark:text-yellow-500 hover:underline font-medium bg-transparent border-none p-0 cursor-pointer"
              onClick={() => console.log("Resend code triggered")}
            >
              Resend now
            </button>
          </p>
          <div className="mt-4">
            <Link
              href={PATHS.LOGIN}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors text-sm font-medium"
            >
              ← Back to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
