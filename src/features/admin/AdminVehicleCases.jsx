import { useState } from "react";
import { Link, useParams } from "react-router";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { API_BASE_URL, useCreateAdminVehicleCaseMutation, useGetAdminVehicleCaseQuery, useGetAdminVehicleCasesQuery, useLazySearchAdminVehicleQuery } from "../../services/Api";

const list = (response) => Array.isArray(response?.data) ? response.data : [];
const caseId = (item) => item?._id || item?.id;
const errorText = (error) => error?.data?.message || error?.error || "Request failed. Please try again.";
const fileUrl = (path) => path ? (/^https?:\/\//i.test(path) ? path : `${API_BASE_URL}/${String(path).replace(/^\//, "")}`) : "";
const dateText = (value) => value ? new Date(value).toLocaleString() : "Not available";
const money = (value) => value === undefined || value === null ? "Not available" : `BDT ${Number(value).toFixed(2)}`;

function Document({ label, value }) {
  const url = fileUrl(value);
  return <div><dt className="text-xs text-gray-500">{label}</dt><dd className="mt-1 text-sm">{url ? <a className="font-semibold text-[#c75d00] underline" href={url} target="_blank" rel="noreferrer">View document</a> : "Not provided"}</dd></div>;
}

function CaseFields({ record }) {
  const fields = [["Registration", record?.registrationNumber], ["Reason", record?.caseReason], ["Fine amount", money(record?.fineAmount)], ["Payment deadline", dateText(record?.paymentDeadline)], ["Issue date", dateText(record?.issueDate)], ["Location", record?.locationName], ["Admin", record?.adminName], ["Payment status", record?.status]];
  return <dl className="grid gap-4 sm:grid-cols-2">{fields.map(([label, value]) => <div key={label}><dt className="text-xs text-gray-500">{label}</dt><dd className="mt-1 whitespace-pre-wrap text-sm font-medium">{value || "Not available"}</dd></div>)}<Document label="Admin signature" value={record?.adminSignature} /></dl>;
}

export function AdminVehicleCases() {
  const user = useSelector((state) => state.user.user);
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [vehicle, setVehicle] = useState(null);
  const [reason, setReason] = useState("");
  const [fineAmount, setFineAmount] = useState("");
  const [paymentDeadline, setPaymentDeadline] = useState("");
  const [locationName, setLocationName] = useState("");
  const [adminSignature, setAdminSignature] = useState(null);
  const [searchVehicle, searchState] = useLazySearchAdminVehicleQuery();
  const [createCase, createState] = useCreateAdminVehicleCaseMutation();
  const casesQuery = useGetAdminVehicleCasesQuery();

  const search = async (event) => {
    event.preventDefault();
    try { setVehicle(await searchVehicle(registrationNumber.trim()).unwrap()); }
    catch (error) { setVehicle(null); toast.error(errorText(error)); }
  };
  const submit = async (event) => {
    event.preventDefault();
    if (!vehicle?.data?.driverInformationId) return toast.error("Search and select a vehicle first.");
    const body = new FormData();
    body.append("driverInformationId", vehicle.data.driverInformationId);
    body.append("registrationNumber", vehicle.data.vehicle?.registrationNumber || registrationNumber.trim());
    body.append("caseReason", reason.trim());
    body.append("fineAmount", fineAmount);
    body.append("paymentDeadline", new Date(paymentDeadline).toISOString());
    body.append("locationName", locationName.trim());
    body.append("adminSignature", adminSignature);
    try {
      await createCase(body).unwrap();
      toast.success("Vehicle case issued successfully.");
      setReason(""); setFineAmount(""); setPaymentDeadline(""); setLocationName(""); setAdminSignature(null);
    } catch (error) { toast.error(errorText(error)); }
  };
  const driver = vehicle?.data;
  const adminCases = list(casesQuery.data);
  return <div className="space-y-6">
    <header><p className="text-sm font-semibold uppercase tracking-wider text-[#c75d00]">Admin</p><h1 className="mt-1 text-2xl font-bold">Vehicle Case &amp; Fine Management</h1><p className="mt-1 text-sm text-gray-500">Search registered vehicles, issue cases, and review existing fines.</p></header>
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"><h2 className="text-lg font-bold">Search vehicle</h2><form onSubmit={search} className="mt-4 flex flex-col gap-3 sm:flex-row"><input required value={registrationNumber} onChange={(event) => setRegistrationNumber(event.target.value)} placeholder="Exact registration number" className="min-w-0 flex-1 rounded-xl border border-gray-300 px-3 py-2.5 text-sm uppercase"/><button disabled={searchState.isFetching} className="rounded-xl bg-[#ff7f11] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50">{searchState.isFetching ? "Searching..." : "Search"}</button></form>
      {driver && <div className="mt-5 space-y-5 rounded-xl bg-gray-50 p-4"><h3 className="font-bold">Vehicle and owner information</h3><dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[["Owner name", driver.owner?.name], ["Owner role", driver.owner?.role], ["Full name", driver.fullName], ["Mobile number", driver.mobileNumber], ["Address", driver.address], ["NID number", driver.nidNumber], ["Vehicle type", driver.vehicle?.vehicleType], ["Registration number", driver.vehicle?.registrationNumber], ["Brand", driver.vehicle?.brand], ["Model", driver.vehicle?.model], ["Color", driver.vehicle?.color], ["Licence number", driver.licence?.licenceNumber], ["Licence type", driver.licence?.licenceType]].map(([label, value]) => <div key={label}><dt className="text-xs text-gray-500">{label}</dt><dd className="mt-1 text-sm font-medium">{value || "Not available"}</dd></div>)}<Document label="Profile photo" value={driver.profilePhoto}/><Document label="Licence image" value={driver.licence?.licenceImage}/><Document label="Registration certificate" value={driver.documents?.registrationCertificate}/><Document label="Tax token" value={driver.documents?.taxToken}/><Document label="Fitness certificate" value={driver.documents?.fitnessCertificate}/></dl>
        <div className="border-t border-gray-200 pt-4"><h3 className="font-bold">Issue case</h3><form onSubmit={submit} className="mt-4 grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium sm:col-span-2">Reason<textarea required maxLength={2000} rows={4} value={reason} onChange={(event) => setReason(event.target.value)} className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5"/></label><label className="text-sm font-medium">Fine amount (BDT)<input required type="number" min="0.01" step="0.01" value={fineAmount} onChange={(event) => setFineAmount(event.target.value)} className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5"/></label><label className="text-sm font-medium">Payment deadline<input required type="datetime-local" value={paymentDeadline} onChange={(event) => setPaymentDeadline(event.target.value)} className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5"/></label><label className="text-sm font-medium">Location<input required maxLength={300} value={locationName} onChange={(event) => setLocationName(event.target.value)} className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5"/></label><div className="text-sm"><p className="font-medium">Admin signature (JPEG, PNG or WebP; max 5 MB)</p><input required type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setAdminSignature(event.target.files?.[0] || null)} className="mt-2 block w-full text-xs"/><p className="mt-2 text-xs text-gray-500">Issued by {user?.name || "Authenticated administrator"}</p></div><button disabled={createState.isLoading || !adminSignature} className="rounded-xl bg-[#ff7f11] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 sm:col-span-2">{createState.isLoading ? "Submitting..." : "Issue case"}</button></form></div></div>}
    </section>
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"><h2 className="text-lg font-bold">Admin case list</h2>{casesQuery.isLoading ? <p className="mt-4 text-sm text-gray-500">Loading cases...</p> : casesQuery.error ? <p role="alert" className="mt-4 text-sm text-red-700">{errorText(casesQuery.error)}</p> : adminCases.length === 0 ? <p className="mt-4 text-sm text-gray-500">No vehicle cases have been issued.</p> : <div className="mt-4 divide-y">{adminCases.map((record) => <Link key={caseId(record)} to={`/admin/vehicle-cases/${caseId(record)}`} className="flex flex-wrap items-center justify-between gap-3 py-3 hover:text-[#c75d00]"><div><p className="font-semibold">{record.registrationNumber || "Vehicle case"}</p><p className="mt-1 text-xs text-gray-500">{record.caseReason || "No reason"} · {dateText(record.issueDate)}</p></div><span className="text-sm font-semibold">{money(record.fineAmount)} · {record.status || "Unknown"}</span></Link>)}</div>}</section>
  </div>;
}

export function AdminVehicleCaseDetail() {
  const { caseId: id } = useParams();
  const { data, error, isLoading } = useGetAdminVehicleCaseQuery(id);
  const record = data?.data;
  return <div className="space-y-5"><Link to="/admin/vehicle-cases" className="text-sm font-semibold text-[#c75d00]">← Vehicle cases</Link><h1 className="text-2xl font-bold">Vehicle case details</h1><section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">{isLoading ? <p className="text-sm text-gray-500">Loading case...</p> : error ? <p role="alert" className="text-sm text-red-700">{errorText(error)}</p> : record ? <CaseFields record={record}/> : <p className="text-sm text-gray-500">Case not found.</p>}</section></div>;
}
