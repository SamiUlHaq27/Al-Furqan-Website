"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PATHS } from "../../utils";

export function SignupForm() {
  const router = useRouter();
  // Explicitly type your state variables
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  // Type the event object for form submission
  const handleSignup = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    console.log("Authenticating:", { email, password });
    router.push(PATHS.VERIFY_OTP);
  };

  return (
    <div className="w-full max-w-md bg-surface rounded-2xl shadow-xl p-8 transition-colors duration-300 border border-subtle">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-primary">
          Create new account
        </h2>
      </div>

      <form className="space-y-6" onSubmit={handleSignup}>
        <div>
          <label
            htmlFor="email"
            className="block text-left text-sm font-medium text-secondary mb-1"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="light@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border border-subtle rounded-lg focus:ring-2 focus:ring-accent focus:border-accent bg-base text-primary transition-colors outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-left text-sm font-medium text-secondary mb-1"
          >
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-subtle rounded-lg focus:ring-2 focus:ring-accent focus:border-accent bg-base text-primary transition-colors outline-none pr-10"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-accent"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                  <line x1="2" y1="2" x2="22" y2="22" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="confirm-password"
            className="block text-left text-sm font-medium text-secondary mb-1"
          >
            Confirm Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-subtle rounded-lg focus:ring-2 focus:ring-accent focus:border-accent bg-base text-primary transition-colors outline-none pr-10"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-accent"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                  <line x1="2" y1="2" x2="22" y2="22" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full button1"
        >
          Sign Up
        </button>
      </form>

      {/* --- Divider --- */}
      <div className="flex items-center text-center my-6 text-sm text-secondary">
        <div className="flex-1 border-b border-subtle"></div>
        <span className="px-4">Or</span>
        <div className="flex-1 border-b border-subtle"></div>
      </div>

      {/* --- Secondary Actions --- */}

      <div className="mt-6 text-center text-sm text-secondary">
        <p>
          Already have an account?{" "}
          <Link
            href={PATHS.LOGIN}
            className="text-accent hover:underline font-medium"
          >
            Login now
          </Link>
        </p>
      </div>
    </div>
  );
}
