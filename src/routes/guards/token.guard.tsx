import Cookies from "js-cookie";
import { useLocation, useNavigate } from "react-router";
import { PATHS } from "../../utils";
import { Outlet } from "react-router";
import { useEffect } from "react";

export function TokenGuard() {
  const location = useLocation();
  const navigate = useNavigate();

  const token = Cookies.get("token");

  useEffect(() => {
    if (!token) {
      navigate(PATHS.LOGIN, {
        replace: true,
        state: { from: location },
      });
    }
  }, [location, navigate, token]);

  return <Outlet />;
}
