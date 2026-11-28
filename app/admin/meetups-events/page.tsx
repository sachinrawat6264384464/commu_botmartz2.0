"use client";

import React, { useEffect, useState } from "react";
import { Edit3, Globe, Loader2, MapPin, Plus, Send, Trash2, Users, X } from "lucide-react";
import { ManagedSession, RsvpStatus, SessionMode, SessionProgramType, SessionRegistration } from "@/lib/meetups-events";

interface AdminSession extends ManagedSession {
  registeredCount: number;
  yesCount: number;
  noCount: number;
  seatsLeft: number;
  revenueCollected: number;
}

interface BucketData {
  sessions: AdminSession[];
  registrations: SessionRegistration[];
  yesCount: number;
  noCount: number;
  totalRevenue: number;
}

const EMPTY_FORM = {
  id: "",
  programType: "meetup" as SessionProgramType,
  mode: "ONLINE" as SessionMode,
  title: "",
  topic: "",
  description: "",
  speakerName: "Soham Sharma",
  speakerRole: "AI Architect",
  scheduleTiming: "Every Sunday • 11:00 AM IST",
  duration: "90 Mins Live",
  venueOrPlatform: "Live Online (Link sent via email)",
  seatLimit: 15,
  price: 0,
};

export default function AdminMeetupsEventsPage() {
  const [activeTab, setActiveTab] = useState<SessionProgramType>("meetup");
  const [rsvpFilter, setRsvpFilter] = useState<"ALL" | "YES" | "NO">("ALL");
  const [paymentEnabled, setPaymentEnabled] = useState(false);
  const [togglingPayment, setTogglingPayment] = useState(false);
  const [meetups, setMeetups] = useState<BucketData>({
    sessions: [],
    registrations: [],
    yesCount: 0,
    noCount: 0,
    totalRevenue: 0,
  });
  const [expertEvents, setExpertEvents] = useState<BucketData>({
    sessions: [],
    registrations: [],
    yesCount: 0,
    noCount: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const [linkModalSession, setLinkModalSession] = useState<AdminSession | null>(null);
  const [joinLinkInput, setJoinLinkInput] = useState("");
  const [sendingLink, setSendingLink] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/meetups-events", { cache: "no-store" });
      const data = await res.json();
      if (data.success) {
        setPaymentEnabled(Boolean(data.paymentEnabled));
        setMeetups(data.meetups || { sessions: [], registrations: [], yesCount: 0, noCount: 0, totalRevenue: 0 });
        setExpertEvents(
          data.expertEvents || { sessions: [], registrations: [], yesCount: 0, noCount: 0, totalRevenue: 0 }
        );
      }
    } catch (e) {
      console.error("Failed to fetch admin meetups/events:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const current = activeTab === "expert_event" ? expertEvents : meetups;
  const filteredRegs = current.registrations.filter((r) => {
    if (rsvpFilter === "ALL") return true;
    return (r.rsvpStatus || "YES") === rsvpFilter;
  });

  const combinedSessions = meetups.sessions.length + expertEvents.sessions.length;
  const combinedYes = meetups.yesCount + expertEvents.yesCount;
  const combinedNo = meetups.noCount + expertEvents.noCount;
  const combinedRevenue = meetups.totalRevenue + expertEvents.totalRevenue;

  const handleTogglePaymentMode = async () => {
    setTogglingPayment(true);
    setBanner(null);
    try {
      const nextVal = !paymentEnabled;
      const res = await fetch("/api/admin/meetups-events", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle_payment_mode", paymentEnabled: nextVal }),
      });
      const data = await res.json();
      if (data.success) {
        setPaymentEnabled(Boolean(data.paymentEnabled));
        setBanner({ type: "success", text: data.message });
      } else {
        setBanner({ type: "error", text: data.error || "Failed to switch mode." });
      }
    } finally {
      setTogglingPayment(false);
    }
  };

  const openAdd = () => {
    setForm({ ...EMPTY_FORM, programType: activeTab });
    setIsEditing(false);
    setModalOpen(true);
  };

  const openEdit = (s: AdminSession) => {
    setForm({
      id: s.id,
      programType: s.programType,
      mode: s.mode,
      title: s.title,
      topic: s.topic,
      description: s.description || "",
      speakerName: s.speakerName || "",
      speakerRole: s.speakerRole || "",
      scheduleTiming: s.scheduleTiming || "",
      duration: s.duration || "",
      venueOrPlatform: s.venueOrPlatform || "",
      seatLimit: s.seatLimit || 15,
      price: s.price || 0,
    });
    setIsEditing(true);
    setModalOpen(true);
  };

  const handleSaveSession = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setBanner(null);
    try {
      const method = isEditing ? "PATCH" : "POST";
      const res = await fetch("/api/admin/meetups-events", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setBanner({ type: "success", text: isEditing ? "Session updated!" : "Session created!" });
        setModalOpen(false);
        await loadData();
      } else {
        setBanner({ type: "error", text: data.error || "Save failed." });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSession = async (s: AdminSession) => {
    if (!confirm(`Delete session "${s.title}"?`)) return;
    const res = await fetch(
      `/api/admin/meetups-events?target=session&id=${encodeURIComponent(s.id)}&programType=${s.programType}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (data.success) {
      setBanner({ type: "success", text: "Session deleted." });
      await loadData();
    }
  };

  const handleToggleRsvp = async (r: SessionRegistration, nextStatus: RsvpStatus) => {
    const res = await fetch("/api/admin/meetups-events", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_rsvp",
        programType: activeTab,
        registrationId: r.registrationId,
        rsvpStatus: nextStatus,
      }),
    });
    const data = await res.json();
    if (data.success) {
      setBanner({ type: "success", text: `${r.name} updated to ${nextStatus}.` });
      await loadData();
    }
  };

  const handleDeleteRegistration = async (r: SessionRegistration) => {
    if (!confirm(`Delete response from ${r.name} (${r.email})?`)) return;
    const res = await fetch(
      `/api/admin/meetups-events?target=registration&registrationId=${encodeURIComponent(r.registrationId)}&programType=${activeTab}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (data.success) {
      setBanner({ type: "success", text: "Response deleted." });
      await loadData();
    }
  };

  const handleSendJoinLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkModalSession || !joinLinkInput.trim()) return;
    setSendingLink(true);
    try {
      const res = await fetch("/api/admin/meetups-events", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: linkModalSession.id,
          programType: linkModalSession.programType,
          action: "send_join_link",
          joinLink: joinLinkInput.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setBanner({ type: "success", text: data.message || "Joining link sent!" });
        setLinkModalSession(null);
        setJoinLinkInput("");
        await loadData();
      } else {
        setBanner({ type: "error", text: data.error || "Failed to send link." });
      }
    } finally {
      setSendingLink(false);
    }
  };

  return (
    <div className="p-6 sm:p-8 space-y-6 font-sans text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#162774]">
            SEPARATE COLLECTIONS • YES / NO RSVP &amp; FULL CRUD
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
            Sunday Meetups &amp; Industry Expert Events
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={togglingPayment}
            onClick={handleTogglePaymentMode}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2.5 cursor-pointer border transition-all shadow-xs ${
              paymentEnabled
                ? "bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700"
                : "bg-white text-slate-800 border-slate-300 hover:bg-slate-50"
            }`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${paymentEnabled ? "bg-[#D9F83B]" : "bg-slate-400"}`}
            />
            <span>
              {togglingPayment
                ? "Switching..."
                : paymentEnabled
                  ? "Payment Mode: ON (Razorpay)"
                  : "Payment Mode: OFF (Yes / No RSVP)"}
            </span>
          </button>

          <button
            type="button"
            onClick={openAdd}
            className="px-5 py-2.5 rounded-xl bg-[#162774] hover:bg-[#1D3189] text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <Plus size={15} />
            <span>Add New Session</span>
          </button>
        </div>
      </div>

      {banner && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-bold ${
            banner.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          {banner.text}
        </div>
      )}

      {/* Overall KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 border-l-4 border-l-[#162774] shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Total Sessions</div>
          <div className="text-3xl font-extrabold text-slate-950 mt-1">{combinedSessions}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 border-l-4 border-l-emerald-500 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Total YES (Joining)</div>
          <div className="text-3xl font-extrabold text-emerald-700 mt-1">{combinedYes}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 border-l-4 border-l-rose-500 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Total NO (Not Joining)</div>
          <div className="text-3xl font-extrabold text-rose-600 mt-1">{combinedNo}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200 border-l-4 border-l-[#D9F83B] shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Total Revenue Collected</div>
          <div className="text-3xl font-extrabold text-[#162774] mt-1">₹{combinedRevenue}</div>
        </div>
      </div>

      {/* Main Program Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setActiveTab("meetup");
            setRsvpFilter("ALL");
          }}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
            activeTab === "meetup"
              ? "bg-[#162774] text-white"
              : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          Every Sunday Meetups (Yes: {meetups.yesCount} • No: {meetups.noCount})
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("expert_event");
            setRsvpFilter("ALL");
          }}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
            activeTab === "expert_event"
              ? "bg-[#162774] text-white"
              : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          Industry Expert Events (Yes: {expertEvents.yesCount} • No: {expertEvents.noCount})
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Loader2 size={18} className="animate-spin text-[#162774]" />
          <span>Loading from Firestore...</span>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Sessions Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-extrabold text-sm text-slate-950">
                {activeTab === "meetup" ? "Sunday Meetup Sessions" : "Industry Expert Event Sessions"}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-extrabold">
                  <tr>
                    <th className="px-4 py-3">Session &amp; Topic</th>
                    <th className="px-4 py-3">Mode</th>
                    <th className="px-4 py-3">Timing</th>
                    <th className="px-4 py-3">Seats Left</th>
                    <th className="px-4 py-3">Fee / Revenue</th>
                    <th className="px-4 py-3">Yes / No</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {current.sessions.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3.5">
                        <div className="font-bold text-slate-950">{s.title}</div>
                        <div className="text-[11px] text-[#1D3189] font-semibold">{s.topic}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 font-bold text-[11px]">
                          {s.mode === "ONLINE" ? <Globe size={11} /> : <MapPin size={11} />}
                          {s.mode}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">{s.scheduleTiming}</td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#D9F83B] text-slate-950 font-extrabold text-[11px]">
                          <Users size={11} />
                          {s.seatsLeft} / {s.seatLimit}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-bold">
                        ₹{s.price} <span className="text-emerald-700">(₹{s.revenueCollected})</span>
                      </td>
                      <td className="px-4 py-3.5 font-bold">
                        <span className="text-emerald-700">Yes: {s.yesCount}</span> •{" "}
                        <span className="text-rose-600">No: {s.noCount}</span>
                      </td>
                      <td className="px-4 py-3.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(s)}
                          title="Edit Session"
                          className="p-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                        >
                          <Edit3 size={13} />
                        </button>
                        {s.mode === "ONLINE" && (
                          <button
                            type="button"
                            onClick={() => {
                              setLinkModalSession(s);
                              setJoinLinkInput(s.joinLink || "");
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-[#162774] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Send size={11} />
                            <span>Send Link</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteSession(s)}
                          title="Delete Session"
                          className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Separate YES / NO Filter + Responses Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-extrabold text-sm text-slate-950">
                User Responses ({filteredRegs.length})
              </h2>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setRsvpFilter("ALL")}
                  className={`px-3 py-1 rounded-lg font-bold cursor-pointer ${
                    rsvpFilter === "ALL" ? "bg-[#162774] text-white" : "bg-slate-100 text-slate-700"
                  }`}
                >
                  All ({current.registrations.length})
                </button>
                <button
                  type="button"
                  onClick={() => setRsvpFilter("YES")}
                  className={`px-3 py-1 rounded-lg font-bold cursor-pointer ${
                    rsvpFilter === "YES" ? "bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  Yes ({current.yesCount})
                </button>
                <button
                  type="button"
                  onClick={() => setRsvpFilter("NO")}
                  className={`px-3 py-1 rounded-lg font-bold cursor-pointer ${
                    rsvpFilter === "NO" ? "bg-rose-600 text-white" : "bg-rose-50 text-rose-700"
                  }`}
                >
                  No ({current.noCount})
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-extrabold">
                  <tr>
                    <th className="px-4 py-3">Name &amp; Email</th>
                    <th className="px-4 py-3">Session &amp; Mode</th>
                    <th className="px-4 py-3">RSVP Status</th>
                    <th className="px-4 py-3">Pass Code</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">CRUD Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRegs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                        No responses found for this filter.
                      </td>
                    </tr>
                  ) : (
                    filteredRegs.map((r) => (
                      <tr key={r.registrationId} className="hover:bg-slate-50/60">
                        <td className="px-4 py-3">
                          <div className="font-bold text-slate-950">{r.name}</div>
                          <div className="text-[11px] text-slate-600">{r.email}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-slate-900">{r.sessionTitle}</div>
                          <div className="text-[11px] text-[#1D3189] font-semibold">
                            {r.mode} • {r.topic}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full font-extrabold text-[11px] ${
                              r.rsvpStatus === "NO"
                                ? "bg-rose-100 text-rose-700"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {r.rsvpStatus || "YES"}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] font-bold text-[#162774]">
                          {r.ticketCode}
                        </td>
                        <td className="px-4 py-3 text-slate-500">
                          {new Date(r.registeredAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleRsvp(r, r.rsvpStatus === "NO" ? "YES" : "NO")}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px] cursor-pointer"
                          >
                            Set {r.rsvpStatus === "NO" ? "YES" : "NO"}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteRegistration(r)}
                            className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Session Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative space-y-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              <X size={16} />
            </button>
            <h3 className="text-lg font-extrabold text-slate-950">
              {isEditing ? "Edit Session" : "Add New Meetup / Expert Event"}
            </h3>
            <form onSubmit={handleSaveSession} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Program Type</label>
                  <select
                    disabled={isEditing}
                    value={form.programType}
                    onChange={(e) => setForm({ ...form, programType: e.target.value as SessionProgramType })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 disabled:bg-slate-100"
                  >
                    <option value="meetup">Sunday Meetup</option>
                    <option value="expert_event">Industry Expert Event</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Mode</label>
                  <select
                    value={form.mode}
                    onChange={(e) => setForm({ ...form, mode: e.target.value as SessionMode })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    <option value="ONLINE">ONLINE</option>
                    <option value="OFFLINE">OFFLINE</option>
                  </select>
                </div>
              </div>
              <input
                type="text"
                required
                placeholder="Session Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
              <input
                type="text"
                required
                placeholder="Topic"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
              <textarea
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Schedule Timing"
                  value={form.scheduleTiming}
                  onChange={(e) => setForm({ ...form, scheduleTiming: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
                <input
                  type="text"
                  placeholder="Venue or Online Platform"
                  value={form.venueOrPlatform}
                  onChange={(e) => setForm({ ...form, venueOrPlatform: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold mb-1">Speaker Name</label>
                  <input
                    type="text"
                    value={form.speakerName}
                    onChange={(e) => setForm({ ...form, speakerName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Seat Limit</label>
                  <input
                    type="number"
                    min={1}
                    value={form.seatLimit}
                    onChange={(e) => setForm({ ...form, seatLimit: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Fee (INR ₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={saving}
                className="w-full py-3 rounded-xl bg-[#162774] text-white font-bold text-sm cursor-pointer"
              >
                {saving ? "Saving..." : isEditing ? "Update Session" : "Save Session"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Send Online Joining Link Modal */}
      {linkModalSession && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-4">
            <button
              type="button"
              onClick={() => setLinkModalSession(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              <X size={16} />
            </button>
            <h3 className="text-lg font-extrabold text-slate-950">Send Online Joining Link</h3>
            <p className="text-xs text-slate-600">
              Emails the joining link to all {linkModalSession.yesCount} &ldquo;YES&rdquo; attendees of{" "}
              <strong>{linkModalSession.title}</strong>.
            </p>
            <form onSubmit={handleSendJoinLink} className="space-y-3 text-xs">
              <input
                type="url"
                required
                placeholder="https://meet.google.com/..."
                value={joinLinkInput}
                onChange={(e) => setJoinLinkInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
              <button
                type="submit"
                disabled={sendingLink}
                className="w-full py-3 rounded-xl bg-[#162774] text-white font-bold text-sm cursor-pointer"
              >
                {sendingLink ? "Sending..." : "Save & Email Link to YES Attendees"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
