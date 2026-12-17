import Footer from "../components/pages/Footer";
import EmergencyNavbar from "../components/pages/EmergencyNavbar";

const ambulanceServices = [
  ["Ahsania Mission Cancer & General Hospital", "02-55092196, 01531291810"],
  ["Al-Markazul Islam Ambulance Service", "9127867, 8114980, 01754448777"],
  ["Ad-Din Hospital", "01713488411-12, 9362929"],
  ["Anjuman-E-Mufidul Islam", "9336611, 7411660, 7410786"],
  ["Evercare Hospital, Dhaka", "10678"],
  ["BIRDEM", "9661551, 8616641-50, Ext-2301"],
  ["BNSB, Dhaka Eye Hospital", "8014476"],
  ["BSMMU", "02-55165760-94"],
  ["Dhaka Medical College Hospital", "8626812"],
  ["Dhaka Shishu Hospital", "8116061-2, 8114571-2"],
  ["CMH, Dhaka", "9871469"],
  ["Holy Family Red Crescent Hospital", "8311721-5, 9113512"],
  ["ICDDR,B (Mohakhali)", "8811751-60, 8860523-32"],
  ["Medinova Medical Service Ltd.", "8113721, 9120288, 01750557722"],
  ["Monowara Hospital (Pvt.) Ltd.", "8318135, 01715653887"],
  ["National Heart Institute", "9122560-72, 8114089"],
  ["Prime General Hospital", "9562267, 9559862"],
  ["Red Crescent Ambulance", "9330188-9, 9385799"],
  ["Salimullah Medical College & Mitford Hospital", "7319002-6"],
  ["Shahid Suhrawardi Hospital", "9130800"],
  ["Lab-aid Cardiac Hospital", "01715120229, 01715154590"],
  ["Alif Ambulance service", "01713205555, 01819253777"],
];

const phoneLink = (number) => `tel:${number.replace(/[^\d+]/g, "")}`;

const AmbulanceService = () => (
    <div className="flex min-h-screen flex-col bg-theme">
      <EmergencyNavbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <img
          src="/ambulanebanner.jpeg"
          alt="Ambulance service"
          className="mb-6 h-auto max-h-none w-full rounded-2xl object-contain"
        />
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="space-y-3 p-4 sm:hidden">
            {ambulanceServices.map(([service, phoneNumbers]) => (
              <article key={service} className="rounded-xl border border-gray-200 p-4">
                <h2 className="break-words text-sm font-semibold leading-5 text-[#1C2333]">{service}</h2>
                <div className="mt-2 flex flex-wrap gap-x-1 gap-y-1 text-sm">
                  {phoneNumbers.split(", ").map((number, index) => (
                    <span key={`${number}-${index}`}>
                      {index > 0 && <span className="text-gray-500">, </span>}
                      <a className="break-all font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900" href={phoneLink(number)}>{number}</a>
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="hidden sm:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-gray-100 text-[#1C2333]">
                <tr>
                  <th scope="col" className="border-b border-gray-300 px-4 py-3 font-bold sm:px-6">Ambulance Service</th>
                  <th scope="col" className="border-b border-gray-300 px-4 py-3 font-bold sm:px-6">Phone Number</th>
                </tr>
              </thead>
              <tbody>
                {ambulanceServices.map(([service, phoneNumbers]) => (
                  <tr key={service} className="odd:bg-white even:bg-gray-50">
                    <td className="border-b border-gray-200 px-4 py-3 font-medium text-[#1C2333] sm:px-6">{service}</td>
                    <td className="border-b border-gray-200 px-4 py-3 sm:px-6">
                      <div className="flex flex-wrap gap-x-1 gap-y-1">
                        {phoneNumbers.split(", ").map((number, index) => (
                          <span key={`${number}-${index}`}>
                            {index > 0 && <span className="text-gray-500">, </span>}
                            <a className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900" href={phoneLink(number)}>{number}</a>
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <Footer />
    </div>
);

export default AmbulanceService;
