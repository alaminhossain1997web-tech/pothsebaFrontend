import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { FiArrowUpRight, FiMapPin, FiPhone, FiSearch, FiStar, FiX } from "react-icons/fi";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  useDeletePumpReviewMutation,
  useGetActivePumpAreasQuery,
  useGetPumpReviewsQuery,
  useGetPublicPumpQuery,
  useLazyGetPublicPumpsByAreaQuery,
  useSubmitPumpReviewMutation,
  useUpdatePumpReviewMutation,
} from "../services/Api";
import { getPumpId } from "../features/pump/pumpUtils";

const MAP_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;
const DEFAULT_CENTER = [90.4125, 23.8103];
const PAGE_SIZE = 10;
const idOf = (value) => String(value?._id || value?.id || value?.userId || "");
const areaRows = (response) => [response?.data?.areas, response?.data, response?.areas].find(Array.isArray) || [];
const pumpRows = (response) => [response?.data?.pumps, response?.pumps, response?.data?.items].find(Array.isArray) || [];
const reviewRows = (response) => [response?.data?.reviews, response?.reviews].find(Array.isArray) || [];
const coordinatesOf = (pump) => {
  const point = pump?.location?.coordinates || pump?.coordinates;
  if (Array.isArray(point) && point.length >= 2) {
    const [lng, lat] = point.map(Number);
    if (Number.isFinite(lng) && Number.isFinite(lat) && Math.abs(lng) <= 180 && Math.abs(lat) <= 90) return [lng, lat];
  }
  const lng = Number(pump?.lng ?? pump?.longitude);
  const lat = Number(pump?.lat ?? pump?.latitude);
  return Number.isFinite(lng) && Number.isFinite(lat) && Math.abs(lng) <= 180 && Math.abs(lat) <= 90 ? [lng, lat] : null;
};
const paginationOf = (response) => response?.data?.pagination || response?.pagination || {};
const money = (value) => value === undefined || value === null || value === "" ? "Price unavailable" : `৳${value}`;

function PumpDetailsPanel({ pumpId, onClose }) {
  const user = useSelector((state) => state.user.user);
  const { data, isLoading, error } = useGetPublicPumpQuery(pumpId, { skip: !pumpId });
  const { data: reviewData, isLoading: reviewsLoading } = useGetPumpReviewsQuery(pumpId, { skip: !pumpId });
  const [submitReview, submitState] = useSubmitPumpReviewMutation();
  const [updateReview, updateState] = useUpdatePumpReviewMutation();
  const [deleteReview, deleteState] = useDeletePumpReviewMutation();
  const isReviewBusy = submitState.isLoading || updateState.isLoading || deleteState.isLoading;
  const pump = data?.data || data?.pump || null;
  const reviews = reviewRows(reviewData);
  const mine = reviews.find((review) => idOf(review?.user) === idOf(user) || idOf(review?.user) === idOf(user?._id ? user : { id: user?.id }));
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (mine) { setRating(Number(mine.rating) || 5); setComment(mine.comment || ""); }
    else { setRating(5); setComment(""); }
  }, [mine]);

  const saveReview = async (event) => {
    event.preventDefault();
    if (isReviewBusy) return;
    try {
      const request = { pumpId, rating: Number(rating), comment: comment.trim() };
      const result = await (mine ? updateReview(request) : submitReview(request)).unwrap();
      if (result?.success === false) throw new Error(result.message || "Could not save your review.");
      toast.success(mine ? "Review updated." : "Review submitted.");
    } catch (e) { toast.error(e?.data?.message || e?.message || "Could not save your review."); }
  };
  const removeReview = async () => {
    if (isReviewBusy) return;
    try {
      const result = await deleteReview({ pumpId }).unwrap();
      if (result?.success === false) throw new Error(result.message || "Could not remove your review.");
      toast.success("Review removed.");
    } catch (e) { toast.error(e?.data?.message || "Could not remove your review."); }
  };

  return <div className="fixed inset-0 z-[80] flex items-end justify-center bg-slate-950/55 sm:items-center sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="pump-detail-title" className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-[#F7F6F2] p-4 shadow-2xl sm:rounded-2xl sm:p-6">
      <div className="sticky top-0 z-10 -mx-4 -mt-4 mb-4 flex items-center justify-between border-b bg-white px-4 py-3 sm:-mx-6 sm:-mt-6 sm:px-6">
        <p className="text-sm font-semibold text-[#c75d00]">Fuel pump details</p>
        <button type="button" onClick={onClose} aria-label="Close pump details" className="rounded-full p-2 text-[#1C2333] hover:bg-gray-100"><FiX /></button>
      </div>
      {isLoading ? <p className="p-8 text-center text-sm text-gray-500">Loading pump details...</p> : error || !pump ? <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error?.data?.message || "Pump details could not be loaded."}</p> : <div className="space-y-4">
        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 id="pump-detail-title" className="text-xl font-bold text-[#1C2333]">{pump.name || "Fuel pump"}</h2>
          <p className="mt-1 text-sm text-gray-600">{pump.address || "Address not provided"}</p>
          <p className="mt-3 text-sm">{pump.isOpen ? "Open now" : "Closed"} · <FiStar className="inline text-amber-500" /> {Number(pump.avgRating || 0).toFixed(1)} ({pump.reviewCount || 0} reviews)</p>
          {pump.description && <p className="mt-3 text-sm leading-6 text-gray-700">{pump.description}</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            {pump.phone && <a className="inline-flex items-center gap-2 rounded-xl bg-[#1C2333] px-3 py-2 text-sm font-semibold text-white" href={`tel:${pump.phone}`}><FiPhone /> Call Pump</a>}
            {coordinatesOf(pump) && <a className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-[#1C2333]" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${coordinatesOf(pump).at(1)},${coordinatesOf(pump).at(0)}`}><FiArrowUpRight /> Direction</a>}
          </div>
          {coordinatesOf(pump) && <p className="mt-3 text-xs text-gray-500"><FiMapPin className="mr-1 inline" />Map location · {coordinatesOf(pump).at(1).toFixed(5)}, {coordinatesOf(pump).at(0).toFixed(5)}</p>}
        </section>
        <section className="rounded-2xl bg-white p-5 shadow-sm"><h3 className="font-bold">Fuel availability and prices</h3>{pump.fuels?.length ? <div className="mt-3 divide-y">{pump.fuels.map((fuel, index) => <div key={`${fuel.type}-${index}`} className="flex flex-wrap justify-between gap-2 py-2 text-sm"><span>{fuel.type || "Fuel"} · {fuel.available ? "Available" : "Unavailable"}</span><span className="font-semibold">{money(fuel.price)}</span></div>)}</div> : <p className="mt-2 text-sm text-gray-500">No fuel details provided.</p>}<h3 className="mt-5 font-bold">Facilities</h3><p className="mt-2 text-sm text-gray-600">{pump.facilities?.length ? pump.facilities.join(" · ") : "No facilities listed."}</p></section>
        <section className="rounded-2xl bg-white p-5 shadow-sm"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold">Rider reviews</h3><span className="text-sm text-gray-500">{pump.reviewCount ?? reviews.length} total</span></div>
          {reviewsLoading ? <p className="py-3 text-sm text-gray-500">Loading reviews...</p> : reviews.length ? <div className="mt-3 max-h-56 space-y-2 overflow-y-auto">{reviews.map((review, index) => <article key={review._id || review.id || index} className="rounded-xl border border-gray-100 p-3"><p className="text-sm font-semibold">{review.user?.name || review.reviewer?.name || "Rider"} · <span className="text-amber-600">★ {review.rating}/5</span></p><p className="mt-1 text-sm text-gray-600">{review.comment || "No written comment."}</p></article>)}</div> : <p className="mt-3 text-sm text-gray-500">No reviews yet. Be the first to rate this pump.</p>}
          <form onSubmit={saveReview} className="mt-4 space-y-3 border-t pt-4"><h4 className="text-sm font-bold">{mine ? "Update My Review" : "Give Rating and Write a Review"}</h4><label className="block text-sm font-medium">Rating<select disabled={isReviewBusy} value={rating} onChange={(event) => setRating(event.target.value)} className="ml-2 rounded-lg border border-gray-300 px-2 py-1">{[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value} star{value > 1 ? "s" : ""}</option>)}</select></label><textarea disabled={isReviewBusy} value={comment} onChange={(event) => setComment(event.target.value)} maxLength={500} rows={3} placeholder="Share your experience (optional)" className="w-full rounded-xl border border-gray-300 p-3 text-sm disabled:bg-gray-50" /><div className="flex flex-wrap gap-2"><button disabled={isReviewBusy} className="rounded-xl bg-[#ff7f11] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{isReviewBusy ? "Saving..." : mine ? "Update My Review" : "Submit Review"}</button>{mine && <button type="button" disabled={isReviewBusy} onClick={removeReview} className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 disabled:opacity-60">{deleteState.isLoading ? "Deleting..." : "Delete review"}</button>}</div><p className="text-xs text-gray-500">You need to be signed in as a Rider to submit a review.</p></form>
        </section>
      </div>}
    </section>
  </div>;
}

export default function FindFuelPump() {
  const mapNode = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef(new Map());
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [pumps, setPumps] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [detailsId, setDetailsId] = useState("");
  const [openOnly, setOpenOnly] = useState(false);
  const [sort, setSort] = useState("name");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [userCenter, setUserCenter] = useState(null);
  const { data: areasResponse, isLoading: areasLoading, error: areasError } = useGetActivePumpAreasQuery();
  const [getByArea] = useLazyGetPublicPumpsByAreaQuery();
  const areas = useMemo(() => areaRows(areasResponse), [areasResponse]);
  const visiblePumps = useMemo(() => {
    const filtered = openOnly ? pumps.filter((pump) => Boolean(pump.isOpen)) : pumps;
    if (sort === "rating") return [...filtered].sort((a, b) => Number(b.avgRating || 0) - Number(a.avgRating || 0));
    return filtered;
  }, [openOnly, pumps, sort]);

  useEffect(() => {
    if (!mapNode.current || mapRef.current) return undefined;
    if (!MAP_TOKEN) return undefined;
    mapboxgl.accessToken = MAP_TOKEN;
    const map = new mapboxgl.Map({ container: mapNode.current, style: "mapbox://styles/mapbox/streets-v12", center: DEFAULT_CENTER, zoom: 11 });
    map.addControl(new mapboxgl.NavigationControl(), "top-right");
    mapRef.current = map;
    let cancelled = false;
    if (navigator.permissions?.query) {
      navigator.permissions.query({ name: "geolocation" }).then((permission) => {
        if (!cancelled && permission.state === "granted" && navigator.geolocation) navigator.geolocation.getCurrentPosition(({ coords }) => setUserCenter([coords.longitude, coords.latitude]), () => {});
      }).catch(() => {});
    }
    return () => { cancelled = true; markersRef.current.forEach((marker) => marker.remove()); markersRef.current.clear(); map.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !userCenter || pumps.length) return;
    map.flyTo({ center: userCenter, zoom: 12, essential: true });
  }, [pumps.length, userCenter]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();
    const bounds = new mapboxgl.LngLatBounds();
    visiblePumps.forEach((pump) => {
      const pumpId = getPumpId(pump);
      const coordinates = coordinatesOf(pump);
      if (!pumpId || !coordinates) return;
      const markerEl = document.createElement("button");
      markerEl.type = "button";
      markerEl.setAttribute("aria-label", `Show ${pump.name || "fuel pump"}`);
      markerEl.textContent = "⛽";
      Object.assign(markerEl.style, { width: "42px", height: "42px", borderRadius: "50%", border: "2px solid white", background: "#1C2333", color: "white", cursor: "pointer", fontSize: "20px", boxShadow: "0 2px 8px #0005" });
      const marker = new mapboxgl.Marker({ element: markerEl }).setLngLat(coordinates).addTo(map);
      const popup = new mapboxgl.Popup({ offset: 24 }).setText(`${pump.name || "Fuel pump"} · ${pump.isOpen ? "Open" : "Closed"}`);
      marker.setPopup(popup);
      markerEl.addEventListener("click", () => { setSelectedId(pumpId); popup.addTo(map); });
      markersRef.current.set(pumpId, marker);
      bounds.extend(coordinates);
    });
    if (!bounds.isEmpty() && pumps.length) map.fitBounds(bounds, { padding: { top: 60, bottom: 50, left: 45, right: 45 }, maxZoom: 14, duration: 450 });
  }, [pumps, visiblePumps]);

  useEffect(() => {
    markersRef.current.forEach((marker, pumpId) => {
      marker.getElement().style.border = pumpId === selectedId ? "3px solid #ff7f11" : "2px solid white";
    });
  }, [selectedId]);

  const selectPump = useCallback((pump) => {
    const pumpId = getPumpId(pump);
    const coordinates = coordinatesOf(pump);
    setSelectedId(pumpId);
    if (coordinates && mapRef.current) {
      mapRef.current.flyTo({ center: coordinates, zoom: 15, essential: true });
      const marker = markersRef.current.get(pumpId);
      if (marker) marker.togglePopup();
    }
  }, []);

  const runSearch = async (event, nextPage = 1, nextSort = sort) => {
    event?.preventDefault();
    const term = (event ? search : submittedSearch || search).trim().toLocaleLowerCase();
    if (!term) { setSearchError("Enter an area or address to search for fuel pumps."); return; }
    setSearching(true);
    setSearchError("");
    const matches = areas.filter((area) => [area.name, area.slug, area.upazila, area.district, area.division].some((value) => String(value || "").toLocaleLowerCase().includes(term)));
    if (!matches.length) {
      setPumps([]); setHasMore(false); setPage(1); setSubmittedSearch(term); setSearching(false);
      setSearchError(areasLoading ? "Area list is still loading. Please try again shortly." : areasError ? "Could not load searchable areas. Please try again." : `No active area matches “${term}”.`);
      return;
    }
    try {
      const responses = await Promise.all(matches.map((area) => getByArea({ areaId: area._id || area.id, page: nextPage, limit: PAGE_SIZE, sort: nextSort }).unwrap()));
      const rows = responses.flatMap(pumpRows);
      const known = new Set(nextPage === 1 ? [] : pumps.map(getPumpId));
      const uniqueRows = rows.filter((pump) => {
        const pumpId = getPumpId(pump);
        if (!pumpId || known.has(pumpId)) return false;
        known.add(pumpId);
        return true;
      });
      setPumps((existing) => nextPage === 1 ? uniqueRows : [...existing, ...uniqueRows]);
      setHasMore(responses.some((response) => Number(paginationOf(response).page || nextPage) < Number(paginationOf(response).totalPages || 1)));
      setPage(nextPage);
      setSubmittedSearch(term);
      setSelectedId("");
      if (!rows.length) setSearchError(`No matching fuel pumps were found in ${term}.`);
    } catch (error) {
      setSearchError(error?.data?.message || error?.error || "Could not search fuel pumps. Please try again.");
      if (nextPage === 1) setPumps([]);
    } finally { setSearching(false); }
  };

  const clearSearch = () => { setSearch(""); setSubmittedSearch(""); setPumps([]); setPage(1); setHasMore(false); setSelectedId(""); setSearchError(""); };

  return <div className="min-h-screen bg-[#F7F6F2] px-4 py-6 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-6xl space-y-5">
      <header><p className="text-sm font-semibold uppercase tracking-wider text-[#c75d00]">Rider services</p><h1 className="mt-1 text-2xl font-bold text-[#1C2333] sm:text-3xl">Find Fuel Pump</h1><p className="mt-1 text-sm text-gray-600">Search active, approved fuel pumps by area.</p></header>
      <form onSubmit={runSearch} className="flex flex-col gap-2 rounded-2xl bg-white p-3 shadow-sm sm:flex-row sm:p-4">
        <label className="sr-only" htmlFor="fuel-pump-search">Search by area or address</label>
        <div className="relative min-w-0 flex-1"><FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input id="fuel-pump-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by area or address, e.g. Uttara" className="w-full rounded-xl border border-gray-300 py-3 pl-10 pr-3 text-sm outline-none focus:border-[#ff7f11] focus:ring-2 focus:ring-orange-100" /></div>
        <div className="flex gap-2"><button type="submit" disabled={searching || areasLoading} className="flex-1 rounded-xl bg-[#ff7f11] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60 sm:flex-none">{searching ? "Searching..." : "Search"}</button><button type="button" onClick={clearSearch} className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-[#1C2333] hover:bg-gray-50">Clear</button></div>
      </form>
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"><div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 px-4 py-3"><h2 className="font-bold text-[#1C2333]">Pump locations</h2><p className="text-xs text-gray-500">Tap a marker or a pump card to select it</p></div>{!MAP_TOKEN ? <div className="flex h-[360px] items-center justify-center p-6 text-center text-sm text-amber-800">Map is unavailable. Configure VITE_MAPBOX_ACCESS_TOKEN to show pump locations.</div> : <div ref={mapNode} className="h-[360px] w-full touch-pan-x touch-pan-y sm:h-[430px]" />}</section>
      <section className="space-y-3"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-xl font-bold text-[#1C2333]">Available Fuel Pumps</h2>{submittedSearch && <p className="mt-1 text-sm text-gray-500">Area: {submittedSearch}</p>}</div><div className="flex flex-wrap gap-2"><label className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm"><input type="checkbox" checked={openOnly} onChange={(event) => setOpenOnly(event.target.checked)} className="accent-[#ff7f11]" />Open Pumps</label><label className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm">Sort<select value={sort} onChange={(event) => { const nextSort = event.target.value; setSort(nextSort); if (submittedSearch) void runSearch(undefined, 1, nextSort); }} className="bg-transparent font-semibold"><option value="name">Name</option><option value="rating">Highest rated</option></select></label></div></div>
        {searchError && <p role="status" className={`rounded-xl p-3 text-sm ${searchError.startsWith("No ") ? "bg-amber-50 text-amber-800" : "bg-red-50 text-red-700"}`}>{searchError}</p>}
        {!searchError && !pumps.length && <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-500">Search an area to see available fuel pumps on the map and in this list.</div>}
        {openOnly && pumps.length > 0 && visiblePumps.length === 0 && <div className="rounded-xl bg-white p-5 text-sm text-gray-500">No open pumps in these results. Turn off Open Pumps to see all active, approved locations.</div>}
        <div className="grid gap-3 md:grid-cols-2">{visiblePumps.map((pump) => { const pumpId = getPumpId(pump); return <article key={pumpId} onClick={() => selectPump(pump)} className={`rounded-2xl border bg-white p-4 shadow-sm transition ${selectedId === pumpId ? "border-[#ff7f11] ring-2 ring-orange-100" : "border-gray-200 hover:border-orange-300"}`}><div className="flex items-start justify-between gap-3"><div className="min-w-0"><button type="button" onClick={(event) => { event.stopPropagation(); setDetailsId(pumpId); }} className="text-left font-bold text-[#1C2333] hover:text-[#c75d00]">{pump.name || "Fuel pump"}</button><p className="mt-1 text-sm text-gray-600">{pump.address || "Address not provided"}</p></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${pump.isOpen ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-600"}`}>{pump.isOpen ? "Open" : "Closed"}</span></div><p className="mt-3 flex items-center gap-1 text-sm text-gray-600"><FiStar className="text-amber-500" /> {Number(pump.avgRating || 0).toFixed(1)} <span className="text-gray-400">({pump.reviewCount || 0} reviews)</span></p><div className="mt-3 flex flex-wrap gap-1.5">{(pump.fuels || []).length ? pump.fuels.map((fuel, index) => <span key={`${fuel.type}-${index}`} className={`rounded-lg px-2 py-1 text-xs ${fuel.available ? "bg-orange-50 text-[#a64e00]" : "bg-gray-100 text-gray-500"}`}>{fuel.type || "Fuel"}{fuel.available ? ` · ${money(fuel.price)}` : " · unavailable"}</span>) : <span className="text-xs text-gray-500">Fuel information unavailable</span>}</div><div className="mt-3 flex justify-end"><button type="button" onClick={(event) => { event.stopPropagation(); setDetailsId(pumpId); }} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#c75d00] hover:bg-orange-50">View Details</button></div></article>; })}</div>
        {hasMore && <div className="flex justify-center"><button type="button" onClick={() => void runSearch(undefined, page + 1)} disabled={searching} className="rounded-xl border border-[#1C2333] px-5 py-2.5 text-sm font-semibold text-[#1C2333] disabled:opacity-50">{searching ? "Loading..." : "Load More"}</button></div>}
      </section>
    </div>
    {detailsId && <PumpDetailsPanel pumpId={detailsId} onClose={() => setDetailsId("")} />}
  </div>;
}
