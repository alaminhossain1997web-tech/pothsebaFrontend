import { useEffect, useState } from "react";
import { FiEye, FiEyeOff, FiFileText, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import {
  useCreateDriverInformationMutation,
  useDeleteMyDriverInformationMutation,
  useGetMyDriverInformationQuery,
  useUpdateMyDriverInformationMutation,
} from "../services/Api";

const EMPTY_FORM = {
  fullName: "",
  mobileNumber: "",
  nidNumber: "",
  address: "",
  vehicleType: "",
  registrationNumber: "",
  brand: "",
  model: "",
  color: "",
  licenceNumber: "",
  licenceType: "",
};

const textFields = [
  ["fullName", "Full name", "text", true],
  ["mobileNumber", "Mobile number", "tel", true],
  ["nidNumber", "NID number", "text", true],
  ["address", "Address", "text", true],
  ["vehicleType", "Vehicle type", ["Bike", "Car", "CNG", "Bus", "Truck", "Other"], true],
  ["registrationNumber", "Registration number", "text", true],
  ["brand", "Brand", "text", true],
  ["model", "Model", "text", true],
  ["color", "Color", "text", true],
  ["licenceNumber", "Licence number", "text", true],
  ["licenceType", "Licence type", ["Professional", "Non-Professional"], true],
];

const fileFields = [
  ["profilePhoto", "Profile photo", "image/*"],
  ["licenceImage", "Licence image", "image/*,.pdf"],
  ["registrationCertificate", "Registration certificate", "image/*,.pdf"],
  ["taxToken", "Tax token", "image/*,.pdf"],
  ["fitnessCertificate", "Fitness certificate", "image/*,.pdf"],
];

const getProfile = (response) =>
  response?.data?.driverInformation || response?.data?.profile || response?.driverInformation || response?.profile || response?.data || response;

const valueFrom = (profile, key) => {
  const value = profile?.[key];
  if (typeof value === "string" || typeof value === "number") return String(value);
  return value?.url || value?.secure_url || "";
};

const getErrorMessage = (error) => {
  const status = error?.status;
  const data = error?.data;
  if (status === 409) return data?.message || "A driver profile with these details already exists. Check the NID, mobile, registration, and licence numbers.";
  const validation = data?.errors || data?.message;
  if (Array.isArray(validation)) return validation.join("; ");
  if (validation && typeof validation === "object") {
    return Object.entries(validation)
      .map(([field, message]) => `${field}: ${Array.isArray(message) ? message.join(", ") : message}`)
      .join("; ");
  }
  return validation || error?.error || "Could not save driver information. Please check the details and try again.";
};

const Profile = () => {
  const user = useSelector((state) => state.user.user);
  const { data, error, isLoading, isFetching, refetch } = useGetMyDriverInformationQuery(undefined, {
    skip: user?.role !== "Rider" || !localStorage.getItem("accessToken"),
  });
  const [createProfile, createState] = useCreateDriverInformationMutation();
  const [updateProfile, updateState] = useUpdateMyDriverInformationMutation();
  const [deleteProfile, deleteState] = useDeleteMyDriverInformationMutation();
  const [editing, setEditing] = useState(false);
  const [visibleNumbers, setVisibleNumbers] = useState({ nidNumber: false, licenceNumber: false });
  const [form, setForm] = useState(EMPTY_FORM);
  const [files, setFiles] = useState({});
  const profile = data && getProfile(data);
  const isNotFound = error?.status === 404 || (error?.data?.success === false && /not found|does not exist|no driver/i.test(String(error?.data?.message || "")));

  useEffect(() => {
    if (!profile || editing) return;
    setForm(Object.fromEntries(textFields.map(([key]) => [key, valueFrom(profile, key) || (key === "fullName" ? user?.name || "" : "")] )));
  }, [profile, editing, user?.name]);

  const startCreate = () => {
    setForm({ ...EMPTY_FORM, fullName: user?.name || "" });
    setFiles({});
    setEditing(true);
  };

  const submit = async (event) => {
    event.preventDefault();
    const body = new FormData();
    for (const [key] of textFields) body.append(key, form[key].trim());
    for (const [key] of fileFields) if (files[key]) body.append(key, files[key]);
    try {
      const updating = Boolean(profile && !isNotFound);
      if (updating) await updateProfile(body).unwrap();
      else await createProfile(body).unwrap();
      toast.success(updating ? "Driver information updated." : "Driver information added.");
      setEditing(false);
      setFiles({});
      refetch();
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    }
  };

  const remove = async () => {
    if (!window.confirm("Delete your driver information profile?")) return;
    try {
      await deleteProfile().unwrap();
      toast.success("Driver information deleted.");
      setEditing(false);
      refetch();
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    }
  };

  const busy = createState.isLoading || updateState.isLoading;
  const inputClass = "mt-1.5 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#ff7f11] focus:ring-2 focus:ring-orange-100";

  return <main className="min-h-[70vh] bg-[#F7F6F2] px-4 py-8 sm:px-6">
    <div className="mx-auto max-w-3xl space-y-6">
      <header><p className="text-sm font-semibold uppercase tracking-wider text-[#c75d00]">Account</p><h1 className="mt-1 text-2xl font-bold text-[#1C2333] sm:text-3xl">Profile</h1><p className="mt-1 text-sm text-gray-600">Manage your account and optional driver information.</p></header>
      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
        <h2 className="text-lg font-bold text-[#1C2333]">Account details</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2"><div><dt className="text-sm text-gray-500">Name</dt><dd className="mt-1 font-medium">{user?.name || "Not available"}</dd></div><div><dt className="text-sm text-gray-500">Email</dt><dd className="mt-1 font-medium">{user?.email || "Not available"}</dd></div><div><dt className="text-sm text-gray-500">Role</dt><dd className="mt-1 font-medium">{user?.role || "Not available"}</dd></div></dl>
      </section>
      {user?.role === "Rider" && <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-bold text-[#1C2333]">Driver information</h2><p className="mt-1 text-sm text-gray-500">Optional details for riders who want to provide driver services.</p></div>{profile && !editing && <div className="flex gap-2"><button type="button" onClick={() => setEditing(true)} className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-[#ff7f11]">Edit</button><button type="button" onClick={remove} disabled={deleteState.isLoading} className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"><FiTrash2 />{deleteState.isLoading ? "Deleting..." : "Delete"}</button></div>}</div>
        {isLoading || (isFetching && !data) ? <p className="mt-5 text-sm text-gray-500">Loading driver information...</p> : editing ? <form onSubmit={submit} className="mt-5 space-y-5"><div className="grid gap-4 sm:grid-cols-2">{textFields.map(([key, label, type, required]) => <label key={key} className="block text-sm font-medium text-gray-700">{Array.isArray(type) ? <><span>{label}</span><select value={form[key]} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} className={inputClass} required={required}><option value="" disabled>Select {label.toLowerCase()}</option>{type.map((option) => <option key={option} value={option}>{option}</option>)}</select></> : <>{label}<input type={type} value={form[key]} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} className={inputClass} required={required} /></>}</label>)}</div><div className="grid gap-4 sm:grid-cols-2">{fileFields.map(([key, label, accept]) => <DocumentInput key={key} label={label} accept={accept} value={files[key]} onChange={(file) => setFiles((current) => ({ ...current, [key]: file }))} existing={profile && valueFrom(profile, key)} />)}</div><div className="flex flex-wrap gap-3"><button disabled={busy} className="rounded-xl bg-[#ff7f11] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#e96d00] disabled:opacity-50">{busy ? "Saving..." : profile && !isNotFound ? "Save changes" : "Add driver information"}</button><button type="button" onClick={() => { setEditing(false); setFiles({}); }} className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold">Cancel</button></div></form> : profile && !isNotFound ? <dl className="mt-5 grid gap-4 sm:grid-cols-2">{textFields.map(([key, label]) => {
          const value = valueFrom(profile, key);
          const isSensitive = key === "nidNumber" || key === "licenceNumber";
          return <div key={key}><dt className="text-sm text-gray-500">{label}</dt><dd className="mt-1 flex items-center gap-3 font-medium text-[#1C2333]">{isSensitive && value ? <><span>{visibleNumbers[key] ? value : "••••••••"}</span><button type="button" onClick={() => setVisibleNumbers((current) => ({ ...current, [key]: !current[key] }))} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[#c75d00] hover:bg-orange-50" aria-label={`${visibleNumbers[key] ? "Hide" : "Show"} ${label}`}><span aria-hidden="true">{visibleNumbers[key] ? <FiEyeOff /> : <FiEye />}</span>{visibleNumbers[key] ? "Hide" : "Show"}</button></> : value || "Not provided"}</dd></div>;
        })}{fileFields.map(([key, label]) => <DocumentLink key={key} label={label} url={valueFrom(profile, key)} />)}</dl> : error && !isNotFound ? <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><p>{error?.status === 401 ? "Please sign in to view driver information." : getErrorMessage(error)}</p><button type="button" onClick={() => refetch()} className="mt-2 font-semibold underline">Try again</button></div> : <div className="mt-5 rounded-xl border border-dashed border-gray-300 p-5"><p className="text-sm text-gray-600">No driver information profile yet.</p><button type="button" onClick={startCreate} className="mt-4 rounded-xl bg-[#ff7f11] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#e96d00]">Add driver information</button></div>}
      </section>}
    </div>
  </main>;
};

function DocumentInput({ label, accept, value, onChange, existing }) {
  return <label className="block text-sm font-medium text-gray-700">{label}<span className="mt-1.5 flex items-center gap-2 rounded-xl border border-dashed border-gray-300 px-3 py-3 text-sm text-gray-600"><FiFileText className="shrink-0" /><input type="file" accept={accept} onChange={(event) => onChange(event.target.files?.[0] || null)} className="min-w-0 flex-1 text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-orange-50 file:px-2 file:py-1 file:font-semibold file:text-[#c75d00]" /></span>{value ? <span className="mt-1 block truncate text-xs text-gray-500">Selected: {value.name}</span> : existing && <span className="mt-1 block text-xs text-gray-500">Existing file saved</span>}</label>;
}

function DocumentLink({ label, url }) {
  if (!url || typeof url !== "string") return null;
  return <div><dt className="text-sm text-gray-500">{label}</dt><dd className="mt-1"><a href={url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#c75d00] underline">View document</a></dd></div>;
}

export default Profile;
