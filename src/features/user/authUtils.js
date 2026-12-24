import { setUser } from "./userSlice";

export const persistAuthenticatedSession = (data, dispatch) => {
  if (!data?.accessToken || !data?.user) {
    throw new Error("Authentication response was incomplete.");
  }

  localStorage.setItem("accessToken", data.accessToken);
  dispatch(setUser({
    ...data.user,
    technicianProfile: data.technicianProfile || null,
  }));
};

export const navigateForRole = (role, technicianProfile, navigate) => {
  if (String(role).toLowerCase() === "admin") navigate("/admin");
  else if (role === "Technician") navigate(technicianProfile ? "/technician_dashboard" : "/technician-profile");
  else if (role === "User") navigate("/user_dashboard");
  else if (role === "PumpOwner") navigate("/pump");
  else navigate("/home");
};

export const googleAuthErrorMessage = (error) => {
  if (error?.status === 401) return error?.data?.message || "Google credential is invalid or expired. Please sign in with Google again.";
  if (error?.status === 409) return error?.data?.message || "This email is already linked to another account. Please use your existing sign-in method.";
  if (error?.status === "FETCH_ERROR" || error?.status === "TIMEOUT_ERROR") return "Could not reach the server. Check your connection and try again.";
  return error?.data?.message || error?.error || error?.message || "Google sign-in failed. Please try again.";
};
