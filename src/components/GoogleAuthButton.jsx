import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";

const GoogleAuthButton = ({ onCredential, disabled = false }) => {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  if (!clientId) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => toast.error("Google sign-in is not configured. Add VITE_GOOGLE_CLIENT_ID to your .env file.")}
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-[#1C2333] disabled:opacity-50"
      >
        Continue with Google
      </button>
    );
  }

  return (
    <div className={disabled ? "pointer-events-none opacity-50" : "w-full"}>
      <GoogleLogin
        onSuccess={(response) => {
          if (!response?.credential) {
            toast.error("Google did not return a valid credential. Please try again.");
            return;
          }
          onCredential(response.credential);
        }}
        onError={() => toast.error("Google sign-in failed. Please try again.")}
        useOneTap={false}
        text="continue_with"
        shape="rectangular"
        width="100%"
      />
    </div>
  );
};

export default GoogleAuthButton;
