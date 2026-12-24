import { useState } from "react";
import { Link } from "react-router";
import ImageSlider from "../components/ui/slider/ImageSlider";

const Home = () => {
  const [showEmergencyOptions, setShowEmergencyOptions] = useState(false);
  return (
    <div className="min-h-screen bg-theme px-4 py-6 sm:px-6 lg:px-8">
      <div className="py-8">
        <ImageSlider/>
      </div>
      <div className="mx-auto w-full max-w-7xl">

        {/* AVAILABLE SERVICES */}

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-[#1C2333]">
            Available Services
          </h2>

          {/* SERVICES */}

          <div className="flex flex-wrap gap-4">

            {/* TECHNICIAN */}

            <Link
              to="/tecnician"
              className="flex w-full items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-[#ff7f11] hover:bg-orange-50 sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]"
            >
              <img
                src="/mechanic.png"
                alt="Technician"
                className="h-14 w-14 shrink-0 object-contain"
              />

              <div>
                <p className="text-sm font-semibold text-[#1C2333]">
                  Find Technician
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Find nearby technician
                </p>
              </div>
            </Link>

            {/* TRAFFIC SERVICE */}

            <Link
              to="/traffic"
              className="flex w-full items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-[#ff7f11] hover:bg-orange-50 sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]"
            >
              <img
                src="/transport.png"
                alt="Traffic Service"
                className="h-14 w-14 shrink-0 object-contain"
              />

              <div>
                <p className="text-sm font-semibold text-[#1C2333]">
                  Traffic Service
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Check traffic information
                </p>
              </div>
            </Link>

            {/* FUEL PUMP */}

            <Link
              to="/find-fuel-pump"
              className="flex w-full items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-[#ff7f11] hover:bg-orange-50 sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]"
            >
              <img
                src="/gas-pump.png"
                alt="Fuel Pump"
                className="h-14 w-14 shrink-0 object-contain"
              />

              <div>
                <p className="text-sm font-semibold text-[#1C2333]">
                  Find Fuel Pump
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Find nearby fuel pumps
                </p>
              </div>
            </Link>


            {/* EMERGENCY */}

            <button
              type="button"
              onClick={() => setShowEmergencyOptions(true)}
              aria-haspopup="dialog"
              aria-expanded={showEmergencyOptions}
              className="flex w-full items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-[#ff7f11] hover:bg-orange-50 sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]"
            >
              <img
                src="/alarm.png"
                alt="Emergency"
                className="h-14 w-14 shrink-0 object-contain"
              />

              <div>
                <p className="text-sm font-semibold text-[#1C2333]">
                  Emergency Service
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Get emergency assistance
                </p>
              </div>
            </button>

          </div>
        </div>
      </div>
      {showEmergencyOptions && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setShowEmergencyOptions(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="emergency-options-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src="/full_log.png"
              alt="PothSeba"
              className="mx-auto mb-4 h-14 w-auto object-contain"
            />
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="emergency-options-title" className="text-lg font-bold text-[#1C2333]">
                  Emergency Services
                </h2>
                <p className="mt-1 text-sm text-gray-500">Choose a service to call.</p>
              </div>
              <button
                type="button"
                aria-label="Close emergency services"
                onClick={() => setShowEmergencyOptions(false)}
                className="rounded-lg px-2 py-1 text-xl leading-none text-gray-500 hover:bg-gray-100"
              >
                &times;
              </button>
            </div>
            <div className="mt-5 grid gap-3">
              <Link to="/fire-service" onClick={() => setShowEmergencyOptions(false)} className="flex items-center gap-3 rounded-xl border border-black bg-white px-4 py-3 font-semibold text-[#1C2333] hover:bg-gray-50">
                <img src="/firservice_log.png" alt="" className="h-10 w-10 object-contain" />
                <span className="flex-1">Fire Service</span><span>102</span>
              </Link>
              <Link to="/ambulance" onClick={() => setShowEmergencyOptions(false)} className="flex items-center gap-3 rounded-xl border border-black bg-white px-4 py-3 font-semibold text-[#1C2333] hover:bg-gray-50">
                <img src="/ambulance-icon-design-vector-Photoroom.png" alt="" className="h-10 w-10 object-contain" />
                <span className="flex-1">Ambulance Service</span><span>999</span>
              </Link>
              <a href="tel:999" className="flex items-center gap-3 rounded-xl border border-black bg-white px-4 py-3 font-semibold text-[#1C2333] hover:bg-gray-50">
                <img src="/bd_emergency_logo-Photoroom.png" alt="" className="h-10 w-10 object-contain" />
                <span className="flex-1">Bangladesh Emergency Service</span><span>999</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
