import { Route, Routes } from "react-router";
import { Login, Signup, VerifyOtp } from "../features";
import { AuthLayout } from "../layout";

export function AuthRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="verify-otp" element={<VerifyOtp />} />
      </Route>
    </Routes>
  );
}
