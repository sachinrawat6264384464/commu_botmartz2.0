"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import AuthGate from "@/app/_components/AuthGate";
import { useAuth } from "@/lib/auth-context";
import {
  COIN_TOPUP_PACKS,
  EXPERT_HELPERS,
  HELP_CATEGORIES,
  HelpCategoryId,
  HelperBookingRecord,
  HelperProfile,
} from "@/lib/helpers";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Coins,
  ExternalLink,
  Loader2,
  Sparkles,
  Users,
  Video,
  Wallet,
  X,
} from "lucide-react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

function HelpersHubContent() {
  const { user } = useAuth();
  const [walletBalance, setWalletBalance] = useState<number>(0);
  const [totalEarned, setTotalEarned] = useState<number>(0);
  const [totalSpent, setTotalSpent] = useState<number>(0);
  const [loadingWallet, setLoadingWallet] = useState(true);

  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<"ALL" | HelpCategoryId>("ALL");
  const [bookings, setBookings] = useState<HelperBookingRecord[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);

  // Booking Modal State
  const [bookingHelper, setBookingHelper] = useState<HelperProfile | null>(null);
  const [bookingCategory, setBookingCategory] = useState<HelpCategoryId>("PROJECT_DOUBTS");
  const [projectTitle, setProjectTitle] = useState("");
  const [preferredSlot, setPreferredSlot] = useState("Weekday Evening (7 PM – 9 PM IST)");
  const [notes, setNotes] = useState("");
  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [bookingFeedback, setBookingFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Top-up State
  const [processingPackId, setProcessingPackId] = useState<string | null>(null);
  const [topupMessage, setTopupMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const loadWalletAndBookings = async () => {
    if (!user?.email) return;
    setLoadingWallet(true);
    setLoadingBookings(true);
    try {
      const [walletRes, bookRes] = await Promise.all([
        fetch(`/api/arena/wallet?email=${encodeURIComponent(user.email)}`),
        fetch(`/api/helpers/book?email=${encodeURIComponent(user.email)}`),
      ]);
      const walletJson = await walletRes.json();
      if (walletJson.success && walletJson.wallet) {
        setWalletBalance(Number(walletJson.wallet.balance) || 0);
        setTotalEarned(Number(walletJson.wallet.totalEarned) || 0);
        setTotalSpent(Number(walletJson.wallet.totalSpent) || 0);
      }
      const bookJson = await bookRes.json();
      if (bookJson.success && Array.isArray(bookJson.bookings)) {
        setBookings(bookJson.bookings);
      }
    } catch (err) {
      console.error("Failed to load wallet/bookings:", err);
    } finally {
      setLoadingWallet(false);
      setLoadingBookings(false);
    }
  };

  useEffect(() => {
    loadWalletAndBookings();
  }, [user?.email]);

  const filteredHelpers =
    selectedCategoryFilter === "ALL"
      ? EXPERT_HELPERS
      : EXPERT_HELPERS.filter((h) => h.categories.includes(selectedCategoryFilter));

  const openBookModal = (helper: HelperProfile) => {
    setBookingHelper(helper);
    const defaultCat =
      selectedCategoryFilter !== "ALL" && helper.categories.includes(selectedCategoryFilter)
        ? selectedCategoryFilter
        : helper.categories[0];
    setBookingCategory(defaultCat);
    setBookingFeedback(null);
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.email || !bookingHelper) return;
    setSubmittingBooking(true);
    setBookingFeedback(null);

    try {
      const res = await fetch("/api/helpers/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentEmail: user.email,
          studentName: user.displayName || user.email.split("@")[0],
          helperId: bookingHelper.id,
          categoryId: bookingCategory,
          projectTitle: projectTitle.trim() || "General / Career Prep",
          preferredSlot,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setBookingFeedback({
          type: "error",
          text: data.error || "Booking failed. Please check your Karma Coin balance.",
        });
      } else {
        setBookingFeedback({
          type: "success",
          text: "Helper session requested! Admin will email your Google Meet link soon.",
        });
        setWalletBalance(Number(data.newBalance));
        setProjectTitle("");
        setNotes("");
        await loadWalletAndBookings();
        setTimeout(() => {
          setBookingHelper(null);
          setBookingFeedback(null);
        }, 1600);
      }
    } catch (err: any) {
      setBookingFeedback({ type: "error", text: err?.message || "Network error." });
    } finally {
      setSubmittingBooking(false);
    }
  };

  const handleBuyPack = async (packId: string) => {
    if (!user?.email) return;
    setProcessingPackId(packId);
    setTopupMessage(null);

    try {
      const orderRes = await fetch("/api/helpers/topup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create-order",
          email: user.email,
          name: user.displayName || user.email.split("@")[0],
          packId,
        }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.success) {
        setTopupMessage({ type: "error", text: orderData.error || "Could not start payment." });
        setProcessingPackId(null);
        return;
      }

      if (!window.Razorpay) {
        setTopupMessage({ type: "error", text: "Razorpay checkout is loading. Please try again in a second." });
        setProcessingPackId(null);
        return;
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Botmartz Community",
        description: `${orderData.pack.name} — ${orderData.pack.coins} Karma Coins`,
        order_id: orderData.orderId,
        prefill: {
          name: user.displayName || "Builder",
          email: user.email,
        },
        theme: { color: "#162774" },
        handler: async (response: any) => {
          const verifyRes = await fetch("/api/helpers/topup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "verify-payment",
              email: user.email,
              name: user.displayName || user.email.split("@")[0],
              packId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok && verifyData.success) {
            setWalletBalance(Number(verifyData.newBalance));
            setTopupMessage({
              type: "success",
              text: `+${verifyData.coinsCredited} Karma Coins added! New balance: ${verifyData.newBalance} Coins.`,
            });
            loadWalletAndBookings();
          } else {
            setTopupMessage({ type: "error", text: verifyData.error || "Payment verification failed." });
          }
          setProcessingPackId(null);
        },
        modal: {
          ondismiss: () => setProcessingPackId(null),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: any) {
      setTopupMessage({ type: "error", text: err?.message || "Payment failed." });
      setProcessingPackId(null);
    }
  };

  const selectedCatObj = HELP_CATEGORIES.find((c) => c.id === bookingCategory);

  return (
    <div className="min-h-screen bg-white text-slate-900 pt-24 pb-20 font-sans">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        {/* 1. Hero & Live Karma Wallet Banner */}
        <div className="rounded-3xl bg-[#162774] text-white p-6 sm:p-10 shadow-xl border border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D9F83B] text-[#162774] text-xs font-extrabold uppercase tracking-wider">
                <Sparkles size={13} /> Karma Coins &amp; Expert Helpers Hub
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Spend Karma Coins for 1-on-1 Expert Help
              </h1>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                Use the Karma Coins you earned from building timed projects—or top-up your wallet anytime—to book
                <strong> Mock Interviews</strong>, <strong>Project Doubt Solving</strong>, <strong>PRD Walkthroughs</strong>,
                and <strong>Deployment Help</strong>.
              </p>
            </div>

            <div className="bg-white/10 border border-white/20 rounded-2xl p-5 min-w-[270px] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-200 flex items-center gap-1.5">
                  <Wallet size={14} /> Your Karma Wallet
                </span>
                <span className="text-[11px] font-bold text-[#D9F83B]">Logged In</span>
              </div>
              <div className="text-3xl font-black text-white flex items-center gap-2">
                <Coins size={26} className="text-[#D9F83B]" />
                {loadingWallet ? "..." : `${walletBalance} Coins`}
              </div>
              <div className="flex items-center justify-between text-xs text-blue-100/80 pt-1 border-t border-white/15">
                <span>Earned: {totalEarned}</span>
                <span>Spent: {totalSpent}</span>
              </div>
              <div className="flex gap-2 pt-1">
                <a
                  href="#topup"
                  className="flex-1 py-2 px-3 rounded-xl bg-[#D9F83B] hover:bg-[#cff227] text-[#162774] font-extrabold text-xs text-center transition-all"
                >
                  + Get Coins
                </a>
                <Link
                  href="/arena"
                  className="flex-1 py-2 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs text-center transition-all"
                >
                  Earn via Projects
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Where You Can Use Karma Coins (4 Clear Categories) */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#162774]">
                What Can You Unlock with Karma Coins?
              </h2>
              <p className="text-sm text-slate-600">
                Click any category below to filter experts for that help type.
              </p>
            </div>
            {selectedCategoryFilter !== "ALL" && (
              <button
                type="button"
                onClick={() => setSelectedCategoryFilter("ALL")}
                className="text-xs font-extrabold text-[#162774] underline cursor-pointer self-start"
              >
                Show All Helpers
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HELP_CATEGORIES.map((cat) => {
              const active = selectedCategoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryFilter(active ? "ALL" : cat.id)}
                  className={`text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    active
                      ? "bg-[#162774] text-white border-[#162774] shadow-lg"
                      : "bg-slate-50 hover:bg-white border-slate-200 hover:border-[#1D3189]/50 text-slate-900"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                          active ? "bg-[#D9F83B] text-[#162774]" : "bg-[#162774]/10 text-[#162774]"
                        }`}
                      >
                        {cat.duration}
                      </span>
                      <span className={`text-sm font-black ${active ? "text-[#D9F83B]" : "text-[#162774]"}`}>
                        {cat.coins} Coins
                      </span>
                    </div>
                    <h3 className="font-extrabold text-base">{cat.label}</h3>
                    <p className={`text-xs leading-relaxed ${active ? "text-blue-100" : "text-slate-600"}`}>
                      {cat.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Expert Helpers Directory */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#162774] flex items-center gap-2">
              <Users size={22} /> Available Experts &amp; Helpers ({filteredHelpers.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredHelpers.map((helper) => (
              <div
                key={helper.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md hover:border-[#1D3189]/40 transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-[#162774] text-[#D9F83B] font-black text-base flex items-center justify-center shrink-0">
                        {helper.avatarInitials}
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-950">{helper.name}</h3>
                        <p className="text-xs font-bold text-[#1D3189]">
                          {helper.role} &bull; {helper.company}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold shrink-0">
                      {helper.availability}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{helper.bio}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {helper.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-[11px] font-bold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
                    {helper.categories.map((catId) => {
                      const cat = HELP_CATEGORIES.find((c) => c.id === catId);
                      if (!cat) return null;
                      return (
                        <span
                          key={catId}
                          className="px-2.5 py-1 rounded-full bg-blue-50 text-[#162774] border border-blue-100 text-[11px] font-extrabold"
                        >
                          {cat.shortLabel} ({cat.coins}c)
                        </span>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openBookModal(helper)}
                  className="w-full py-3 px-5 rounded-xl bg-[#162774] hover:bg-[#1D3189] text-white font-extrabold text-sm flex items-center justify-between transition-all cursor-pointer"
                >
                  <span>Book 1-on-1 Help with {helper.name.split(" ")[0]}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 4. My Helper Bookings & Scheduled Meet Links */}
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold text-[#162774] flex items-center gap-2">
                <Calendar size={20} /> Your Helper Bookings &amp; Meet Links ({bookings.length})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Once Admin schedules your session, your Google Meet link appears right here and is emailed to you.
              </p>
            </div>
          </div>

          {loadingBookings ? (
            <div className="py-8 text-center text-sm text-slate-500">Loading your bookings...</div>
          ) : bookings.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-6 text-sm text-slate-600">
              You haven&apos;t booked a helper yet. Pick an expert above and spend your Karma Coins to get started!
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.map((b) => (
                <div
                  key={b.bookingId}
                  className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-slate-950 text-sm sm:text-base">
                        {b.categoryLabel} with {b.helperName}
                      </span>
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
                    <div className="text-xs text-slate-600">
                      Topic: <strong>{b.projectTitle}</strong> &bull; Preferred: {b.preferredSlot} &bull; Spent:{" "}
                      <strong>-{b.coinsSpent} Coins</strong>
                    </div>
                    {b.scheduledDateTime && (
                      <div className="text-xs font-bold text-[#162774]">
                        Confirmed Time: {b.scheduledDateTime}
                      </div>
                    )}
                  </div>

                  {b.meetLink ? (
                    <a
                      href={b.meetLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-[#D9F83B] hover:bg-[#cff227] text-[#162774] font-extrabold text-xs inline-flex items-center gap-2 shrink-0"
                    >
                      <Video size={14} />
                      <span>Join Google Meet</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="text-xs font-bold text-slate-500 shrink-0">
                      Awaiting Admin Meet Link
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 5. Top-Up / Get Karma Coins via Razorpay */}
        <div id="topup" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#162774]/10 text-[#162774] text-xs font-extrabold uppercase tracking-wider mb-2">
                Wallet Refill &bull; Razorpay
              </span>
              <h2 className="text-2xl font-extrabold text-[#162774]">
                Get More Karma Coins
              </h2>
              <p className="text-sm text-slate-600">
                Running low on coins? Top-up your Karma Wallet instantly or earn free coins by shipping projects.
              </p>
            </div>
          </div>

          {topupMessage && (
            <div
              className={`p-4 rounded-2xl text-sm font-bold flex items-center gap-2 ${
                topupMessage.type === "success"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-rose-50 text-rose-800 border border-rose-200"
              }`}
            >
              <CheckCircle2 size={16} />
              <span>{topupMessage.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COIN_TOPUP_PACKS.map((pack) => (
              <div
                key={pack.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex flex-col justify-between gap-4 hover:border-[#1D3189] transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-slate-950 text-base">{pack.name}</span>
                    {pack.badge && (
                      <span className="px-2 py-0.5 rounded-full bg-[#D9F83B] text-[#162774] text-[10px] font-extrabold">
                        {pack.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-2xl font-black text-[#162774] flex items-center gap-1.5">
                    <Coins size={20} /> {pack.coins} Coins
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{pack.description}</p>
                </div>

                <button
                  type="button"
                  disabled={processingPackId === pack.id}
                  onClick={() => handleBuyPack(pack.id)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#162774] hover:bg-[#1D3189] disabled:opacity-60 text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  {processingPackId === pack.id ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>Buy for ₹{pack.priceInr}</span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {bookingHelper && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-extrabold text-[#162774]">
                  Book Session with {bookingHelper.name}
                </h3>
                <p className="text-xs text-slate-600">{bookingHelper.role}</p>
              </div>
              <button
                type="button"
                onClick={() => setBookingHelper(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  Select Help Type
                </label>
                <select
                  value={bookingCategory}
                  onChange={(e) => setBookingCategory(e.target.value as HelpCategoryId)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 bg-white"
                >
                  {bookingHelper.categories.map((catId) => {
                    const c = HELP_CATEGORIES.find((x) => x.id === catId);
                    if (!c) return null;
                    return (
                      <option key={c.id} value={c.id}>
                        {c.label} — {c.coins} Coins ({c.duration})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  Project Name / Topic
                </label>
                <input
                  type="text"
                  required
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. Multi-Agent RAG System or System Design Interview"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  Preferred Time Slot
                </label>
                <input
                  type="text"
                  required
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                  What exact help do you need? (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your blocker, GitHub repo link, or interview focus..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900"
                />
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700">
                  Cost: <strong className="text-[#162774]">{selectedCatObj?.coins ?? 0} Karma Coins</strong>
                </span>
                <span className="font-bold text-slate-700">
                  Your Balance: <strong className="text-[#162774]">{walletBalance} Coins</strong>
                </span>
              </div>

              {bookingFeedback && (
                <div
                  className={`p-3 rounded-xl text-xs font-bold ${
                    bookingFeedback.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-rose-50 text-rose-800 border border-rose-200"
                  }`}
                >
                  {bookingFeedback.text}
                  {bookingFeedback.type === "error" && walletBalance < (selectedCatObj?.coins ?? 0) && (
                    <a
                      href="#topup"
                      onClick={() => setBookingHelper(null)}
                      className="block mt-1.5 text-[#162774] underline font-extrabold"
                    >
                      Top-up Karma Coins now &rarr;
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submittingBooking}
                className="w-full py-3 rounded-xl bg-[#162774] hover:bg-[#1D3189] disabled:opacity-60 text-white font-extrabold text-sm cursor-pointer transition-all"
              >
                {submittingBooking ? "Booking Session..." : `Confirm & Spend ${selectedCatObj?.coins ?? 0} Coins`}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HelpersPage() {
  return (
    <AuthGate
      featureTitle="Helpers & Karma Coins Hub"
      featureDescription="Sign in to spend your Karma Coins on 1-on-1 Mock Interviews, Project Doubt Solving, PRD Walkthroughs, or top-up your wallet."
    >
      <HelpersHubContent />
    </AuthGate>
  );
}

