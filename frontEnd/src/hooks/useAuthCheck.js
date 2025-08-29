import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserProfile } from "../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";

export const useAuthCheck = (requireAuth = true) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token } = useSelector((state) => state.auth);

  useEffect(() => {
    // If we need auth and have a token but no user, fetch the user
    if (requireAuth) {
      if (token && !user) {
        dispatch(getUserProfile());
      } else if (!token) {
        // Redirect to login if no token and auth is required
        navigate("/signin");
      }
    } else if (token && user) {
      // If we're on a non-auth page but user is logged in (like login page)
      navigate("/dashboard");
    }
  }, [dispatch, navigate, token, user, requireAuth]);

  return { user, isAuthenticated: !!token };
};
