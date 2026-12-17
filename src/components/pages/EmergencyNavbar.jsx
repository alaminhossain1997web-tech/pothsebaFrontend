import { FiUser } from "react-icons/fi";
import { Link, useNavigate } from "react-router";
import { useSelector } from "react-redux";

const EmergencyNavbar = () => {
  const user = useSelector((state) => state.user.user);
  const navigate = useNavigate();
  const userName = user?.name || user?.email || "User";

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6 lg:px-8">
        <Link to="/home" aria-label="PothSeba home" className="flex h-14 w-36 shrink-0 items-center">
          <img src="/sub_logo.png" alt="PothSeba" className="max-h-full max-w-full object-contain" />
        </Link>
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-gray-200 px-2.5 py-1.5 text-[#1C2333] sm:gap-2 sm:px-3">
            <FiUser className="shrink-0 text-lg" />
            {user ? (
              <span className="max-w-28 truncate text-xs font-medium sm:max-w-40 sm:text-sm" title={userName}>{userName}</span>
            ) : (
              <Link to="/login" className="text-xs font-medium hover:text-[#ff7f11] sm:text-sm">Login</Link>
            )}
          </div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="shrink-0 rounded-lg border border-gray-300 px-3 py-2 text-xs font-semibold text-[#1C2333] hover:bg-gray-50 sm:px-4 sm:text-sm"
          >
            Back
          </button>
        </div>
      </div>
    </nav>
  );
};

export default EmergencyNavbar;
