"use client";

import React, { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Coins,
  ExternalLink,
  Loader2,
  RefreshCw,
  Search,
  Send,
  Users,
  Video,
  X,
} from "lucide-react";

interface Kpis {
  totalRequests: number;
  pendingMeets: number;
  scheduledMeets: number;
  completedMeets: number;
  totalCoinsSpent: number;
  totalTopUpRevenue: number;
}

export default function AdminHelperBookingsPage() {
  const [loading, setLoading] = useState(true);
  const [kpis, setKpis] = useState<Kpis>({
    totalRequests: 0,
    pendingMeets: 0,
    scheduledMeets: 0,
    completedMeets: 0,
    totalCoinsSpent: 0,
    totalTopUpRevenue: 0,
  });
  const [bookings, setBookings] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [topups, setTopups] = useState<any[]>([]);

  const [activeTab, setActiveTab] = useState<"bookings" | "ledger">("bookings");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PENDING" | "SCHEDULED" | "COMPLETED">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  // Schedule Meet Modal
  const [scheduleTarget, setScheduleTarget] = useState<any | null>(null);
  const [meetLink, setMeetLink] = useState("");
  const [scheduledDateTime, setScheduledDateTime] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [savingAction, setSavingAction] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/helper-bookings");
      const data = await res.json();
      if (data.success) {
        setKpis(data.kpis);
        setBookings(data.bookings || []);
        setTransactions(data.transactions || []);
        setTopups(data.topups || []);
      }
    } catch (err) {
      console.error("Failed to fetch admin helper bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openScheduleModal = (b: any) => {
    setScheduleTarget(b);
    setMeetLink(b.meetLink || "https://meet.google.com/");
    setScheduledDateTime(b.scheduledDateTime || b.preferredSlot || "");
    setAdminNotes(b.adminNotes || "");
  };

  const handleScheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scheduleTarget) return;
    setSavingAction(true);
    try {
      const res = await fetch("/api/admin/helper-bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: scheduleTarget.bookingId || scheduleTarget.id,
          action: "schedule",
          meetLink,
          scheduledDateTime,
          adminNotes,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setScheduleTarget(null);
        await fetchData();
      } else {
        alert(data.error || "Failed to schedule.");
      }
    } catch (err: any) {
      alert(err?.message || "Network error");
    } finally {
      setSavingAction(false);
    }
  };

  const handleMarkCompleted = async (bookingId: string) => {
    try {
      const res = await fetch("/api/admin/helper-bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId, action: "complete" }),
      });
      const data = await res.json();
      if (data.success) await fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (statusFilter !== "ALL" && b.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        String(b.studentEmail || "").toLowerCase().includes(q) ||
        String(b.studentName || "").toLowerCase().includes(q) ||
        String(b.helperName || "").toLowerCase().includes(q) ||
        String(b.projectTitle || "").toLowerCase().includes(q)
      );
    }
    return true;
  });

  const filteredTransactions = transactions.filter((tx) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      String(tx.studentEmail || "").toLowerCase().includes(q) ||
      String(tx.reason || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#162774]/10 text-[#162774] text-xs font-extrabold uppercase tracking-wider mb-1.5">
            Admin &bull; Karma Coins &amp; Helpers
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#162774]">
            Helper Bookings &amp; Coin Ledger
          </h1>
          <p className="text-sm text-slate-600">
            Track every Karma Coin spend &amp; top-up, see who asked which expert for help, and send Google Meet links.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchData}
          className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#162774] text-slate-700 font-bold text-xs inline-flex items-center gap-2 self-start cursor-pointer"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          <span>Refresh Live Data</span>
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Total Help Requests", value: kpis.totalRequests, accent: "text-[#162774]" },
          { label: "Pending Meets", value: kpis.pendingMeets, accent: "text-amber-600" },
          { label: "Scheduled / Done", value: `${kpis.scheduledMeets} / ${kpis.completedMeets}`, accent: "text-emerald-700" },
          { label: "Total Coins Spent", value: `${kpis.totalCoinsSpent} c`, accent: "text-[#162774]" },
          { label: "Top-Up Revenue", value: `₹${kpis.totalTopUpRevenue}`, accent: "text-emerald-700" },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
            <div className="text-xs font-bold text-slate-500">{card.label}</div>
            <div className={`text-2xl font-black mt-1 ${card.accent}`}>{card.value}</div>
          </div>
        ))}
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("bookings")}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
              activeTab === "bookings"
                ? "bg-[#162774] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Helper Bookings ({bookings.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("ledger")}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
              activeTab === "ledger"
                ? "bg-[#162774] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Coins Spend &amp; Top-Up Ledger ({transactions.length})
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by email, helper, topic..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
          <Loader2 size={18} className="animate-spin text-[#162774]" />
          <span>Loading from Firestore...</span>
        </div>
      ) : activeTab === "bookings" ? (
        <div className="space-y-4">
          {/* Status Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {(["ALL", "PENDING", "SCHEDULED", "COMPLETED"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold cursor-pointer border ${
                  statusFilter === st
                    ? "bg-[#162774] text-white border-[#162774]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {filteredBookings.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
              No helper bookings found for this filter.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredBookings.map((b) => (
                <div
                  key={b.bookingId || b.id}
                  className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-slate-950 text-base">{b.studentName}</span>
                      <span className="text-xs font-semibold text-slate-500">({b.studentEmail})</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          b.status === "COMPLETED"
                            ? "bg-emerald-100 text-emerald-800"
                            : b.status === "SCHEDULED"
                            ? "bg-blue-100 text-[#162774]"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>

                    <div className="text-xs sm:text-sm text-slate-700">
                      Requested <strong className="text-[#162774]">{b.categoryLabel}</strong> with{" "}
                      <strong>{b.helperName}</strong> &bull; Spent{" "}
                      <strong className="text-rose-700">-{b.coinsSpent} Coins</strong>
                    </div>

                    <div className="text-xs text-slate-600">
                      <strong>Topic:</strong> {b.projectTitle} &bull; <strong>Preferred Slot:</strong> {b.preferredSlot}
                    </div>
                    {b.notes && (
                      <div className="text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                        Note: {b.notes}
                      </div>
                    )}
                    {b.meetLink && (
                      <div className="text-xs font-bold text-[#162774] flex items-center gap-2 pt-1">
                        <Video size={13} />
                        <span>{b.scheduledDateTime}</span>
                        <a
                          href={b.meetLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline inline-flex items-center gap-1"
                        >
                          Open Meet <ExternalLink size={11} />
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openScheduleModal(b)}
                      className="px-4 py-2.5 rounded-xl bg-[#162774] hover:bg-[#1D3189] text-white font-extrabold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send size={13} />
                      <span>{b.meetLink ? "Update Meet Link" : "Send Meet Link & Schedule"}</span>
                    </button>
                    {b.status === "SCHEDULED" && (
                      <button
                        type="button"
                        onClick={() => handleMarkCompleted(b.bookingId || b.id)}
                        className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 size={13} />
                        <span>Mark Completed</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Razorpay Top-ups */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#162774] flex items-center gap-2">
              <Coins size={18} /> Karma Coins Top-Ups via Razorpay ({topups.length})
            </h2>
            {topups.length === 0 ? (
              <p className="text-xs text-slate-500">No Razorpay Karma Coin top-ups yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-4">User</th>
                      <th className="py-2 pr-4">Pack</th>
                      <th className="py-2 pr-4">Coins</th>
                      <th className="py-2 pr-4">Paid</th>
                      <th className="py-2 pr-4">Payment ID</th>
                      <th className="py-2">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {topups.map((p) => (
                      <tr key={p.id}>
                        <td className="py-2.5 pr-4 font-bold text-slate-900">
                          {p.studentName} <span className="text-slate-500 font-normal">({p.studentEmail})</span>
                        </td>
                        <td className="py-2.5 pr-4">{p.itemName}</td>
                        <td className="py-2.5 pr-4 font-extrabold text-emerald-700">+{p.coinsCredited}</td>
                        <td className="py-2.5 pr-4 font-bold">₹{p.amount}</td>
                        <td className="py-2.5 pr-4 font-mono text-[11px]">{p.razorpayPaymentId}</td>
                        <td className="py-2.5 text-slate-500">
                          {p.createdAt ? new Date(p.createdAt).toLocaleDateString() : "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* All Wallet Spend & Earn Transactions */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#162774] flex items-center gap-2">
              <Users size={18} /> All Wallet Transactions ({filteredTransactions.length})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-4">User Email</th>
                    <th className="py-2 pr-4">Type</th>
                    <th className="py-2 pr-4">Coins</th>
                    <th className="py-2 pr-4">Reason</th>
                    <th className="py-2">Balance After</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredTransactions.map((tx) => (
                    <tr key={tx.id}>
                      <td className="py-2.5 pr-4 font-bold text-slate-800">{tx.studentEmail}</td>
                      <td className="py-2.5 pr-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                            tx.type === "SPEND" ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {tx.type}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4 font-extrabold">
                        {tx.type === "SPEND" ? `-${tx.amount}` : `+${tx.amount}`}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-700">{tx.reason}</td>
                      <td className="py-2.5 font-bold text-[#162774]">{tx.balanceAfter ?? "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Meet Modal */}
      {scheduleTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-[#162774]">Schedule Google Meet</h3>
                <p className="text-xs text-slate-600">
                  {scheduleTarget.studentName} ({scheduleTarget.studentEmail}) &bull; {scheduleTarget.helperName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setScheduleTarget(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Google Meet Link</label>
                <input
                  type="url"
                  required
                  value={meetLink}
                  onChange={(e) => setMeetLink(e.target.value)}
                  placeholder="https://meet.google.com/xxx-xxxx-xxx"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Confirmed Date &amp; Time</label>
                <input
                  type="text"
                  required
                  value={scheduledDateTime}
                  onChange={(e) => setScheduledDateTime(e.target.value)}
                  placeholder="e.g. Sun, 30 Nov at 7:30 PM IST"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Admin Note (Optional)</label>
                <textarea
                  rows={2}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Any prep instructions for the student..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={savingAction}
                className="w-full py-2.5 rounded-xl bg-[#162774] hover:bg-[#1D3189] text-white font-extrabold text-xs cursor-pointer"
              >
                {savingAction ? "Sending Email & Saving..." : "Send Meet Link & Mark Scheduled"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

