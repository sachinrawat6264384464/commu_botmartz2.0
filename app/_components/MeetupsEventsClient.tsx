"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { Calendar, Check, CheckCircle2, Globe, Loader2, MapPin, Users, X } from "lucide-react";
import { ManagedSession, RsvpStatus, SessionProgramType, SessionRegistration } from "@/lib/meetups-events";
import { useAuth } from "@/lib/auth-context";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface SessionWithSeats extends ManagedSession {
  seatsLeft: number;
  registeredCount: number;
  yesCount: number;
  noCount: number;
}

interface Props {
  programType: SessionProgramType;
  badgeText: string;
  heading: string;
  subheading: string;
}

export default function MeetupsEventsClient({ programType, badgeText, heading, subheading }: Props) {
  const { user, studentProfile } = useAuth();
  const [sessions, setSessions] = useState<SessionWithSeats[]>([]);
  const [paymentEnabled, setPaymentEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState<SessionWithSeats | null>(null);
  const [chosenRsvp, setChosenRsvp] = useState<RsvpStatus>("YES");
  const [confirmed, setConfirmed] = useState<SessionRegistration | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const loadSessions = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/meetups-events?type=${programType}`, { cache: "no-store" });
      const data = await res.json();
      if (data.success) {
        setSessions(data.sessions || []);
        setPaymentEnabled(Boolean(data.paymentEnabled));
      }
    } catch (e) {
      console.error("Failed to load sessions:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSessions();
  }, [programType]);

  useEffect(() => {
    if (user || studentProfile) {
      setName((p) => p || studentProfile?.displayName || user?.displayName || "");
      setEmail((p) => p || studentProfile?.email || user?.email || "");
    }
  }, [user, studentProfile]);

  const onlineSessions = sessions.filter((s) => s.mode === "ONLINE");
  const offlineSessions = sessions.filter((s) => s.mode === "OFFLINE");

  const openModal = (s: SessionWithSeats, rsvp: RsvpStatus = "YES") => {
    setSelectedSession(s);
    setChosenRsvp(rsvp);
    setConfirmed(null);
    setErrorMsg("");
  };

  const isPaidSession = (s: SessionWithSeats) => paymentEnabled && Number(s.price || 0) > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSession) return;
    if (!name.trim() || !email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter your name and a valid email address.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      // Paid Flow when Admin has switched Payment Mode ON and session price > 0
      if (isPaidSession(selectedSession)) {
        const orderRes = await fetch("/api/meetups-events/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId: selectedSession.id,
            programType,
            email: email.trim(),
          }),
        });
        const orderData = await orderRes.json();
        if (!orderRes.ok || !orderData.success) {
          setErrorMsg(orderData.error || "Unable to initiate payment.");
          setSubmitting(false);
          return;
        }

        if (!window.Razorpay) {
          setErrorMsg("Payment gateway is still loading. Please try again in a second.");
          setSubmitting(false);
          return;
        }

        const rzp = new window.Razorpay({
          key: orderData.keyId,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "Botmartz Community",
          description: selectedSession.title,
          order_id: orderData.orderId,
          prefill: { name: name.trim(), email: email.trim(), contact: phone.trim() },
          theme: { color: "#162774" },
          handler: async (response: any) => {
            const vRes = await fetch("/api/meetups-events/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                sessionId: selectedSession.id,
                programType,
                name: name.trim(),
                email: email.trim(),
                phone: phone.trim(),
                organization: organization.trim(),
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              }),
            });
            const vData = await vRes.json();
            if (!vRes.ok || !vData.success) {
              setErrorMsg(vData.error || "Payment verification failed.");
            } else {
              setConfirmed(vData.registration);
              await loadSessions();
            }
            setSubmitting(false);
          },
          modal: { ondismiss: () => setSubmitting(false) },
        });
        rzp.open();
        return;
      }

      // Free Yes / No RSVP Flow when Payment Mode is OFF
      const res = await fetch("/api/meetups-events/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: selectedSession.id,
          programType,
          rsvpStatus: chosenRsvp,
          name: name.trim(),
          email: email.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Unable to submit your response.");
      } else {
        setConfirmed(data.registration);
        await loadSessions();
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Something went wrong.");
    } finally {
      if (!isPaidSession(selectedSession)) {
        setSubmitting(false);
      }
    }
  };

  const renderSection = (title: string, subtitle: string, icon: React.ReactNode, list: SessionWithSeats[]) => (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#162774] text-white flex items-center justify-center shrink-0">
            {icon}
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950">{title}</h2>
            <p className="text-xs sm:text-sm text-slate-600">{subtitle}</p>
          </div>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-500">
          No active sessions in this track right now.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {list.map((s) => {
            const isFull = s.seatsLeft <= 0;
            const paid = isPaidSession(s);
            return (
              <div
                key={s.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition-all p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#162774] text-white text-[11px] font-extrabold uppercase tracking-wider">
                      {s.mode === "ONLINE" ? <Globe size={12} /> : <MapPin size={12} />}
                      {s.mode} SESSION
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold ${
                        isFull ? "bg-rose-100 text-rose-700" : "bg-[#D9F83B] text-slate-950"
                      }`}
                    >
                      <Users size={12} />
                      {isFull ? "SEATS FULL" : `${s.seatsLeft} / ${s.seatLimit} Seats Left`}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-950 leading-snug">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm font-bold text-[#1D3189]">
                      Topic: {s.topic}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {s.description}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F4F6FB] border border-slate-200 text-xs space-y-2 text-slate-700">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-500">Timing</span>
                      <span className="font-bold text-slate-950 text-right">{s.scheduleTiming}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-500">Speaker</span>
                      <span className="font-bold text-slate-950 text-right">{s.speakerName}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-500">
                        {s.mode === "ONLINE" ? "Platform" : "Venue"}
                      </span>
                      <span className="font-semibold text-slate-800 text-right">{s.venueOrPlatform}</span>
                    </div>
                    {!paid && (
                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/70">
                        <span className="font-semibold text-slate-500">Responses</span>
                        <span className="font-bold text-slate-900">
                          Yes: <span className="text-emerald-700">{s.yesCount ?? s.registeredCount ?? 0}</span> • No:{" "}
                          <span className="text-rose-600">{s.noCount ?? 0}</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {paid ? (
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase text-slate-500 block">Registration Fee</span>
                      <span className="text-2xl font-extrabold text-[#162774]">₹{s.price}</span>
                    </div>
                    <button
                      type="button"
                      disabled={isFull}
                      onClick={() => openModal(s, "YES")}
                      className={`px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                        isFull
                          ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                          : "bg-[#162774] hover:bg-[#1D3189] text-white shadow-md"
                      }`}
                    >
                      {isFull ? "Seats Full" : `Register & Pay ₹${s.price} →`}
                    </button>
                  </div>
                ) : (
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Are you attending this session?
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        disabled={isFull}
                        onClick={() => openModal(s, "YES")}
                        className={`py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          isFull
                            ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                            : "bg-[#162774] hover:bg-[#1D3189] text-white shadow-sm"
                        }`}
                      >
                        <Check size={15} />
                        <span>{isFull ? "Full" : "Yes, I'll Join"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openModal(s, "NO")}
                        className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        <X size={15} />
                        <span>No, Not Joining</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );

  return (
    <div className="bg-white min-h-screen text-slate-900 pt-24 pb-20 font-sans">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 space-y-12">
        <div className="rounded-3xl bg-[#162774] p-7 sm:p-10 text-white shadow-xl space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D9F83B] text-slate-950 text-[11px] font-extrabold uppercase tracking-wider">
            <Calendar size={12} />
            {badgeText}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {heading}
          </h1>
          <p className="text-sm sm:text-base text-blue-100/90 max-w-3xl leading-relaxed">
            {subheading}
          </p>
        </div>

        {loading ? (
          <div className="py-16 flex items-center justify-center gap-3 text-slate-600 font-semibold text-sm">
            <Loader2 size={20} className="animate-spin text-[#162774]" />
            <span>Loading live seats from database...</span>
          </div>
        ) : (
          <div className="space-y-12">
            {renderSection(
              "Online Sessions (Live Interactive)",
              "Join from anywhere — joining link will be sent to your registered email.",
              <Globe size={20} />,
              onlineSessions
            )}
            {renderSection(
              "Offline Sessions (In-Person Indore Hub)",
              "Small-batch in-person seating for deep architecture reviews and networking.",
              <MapPin size={20} />,
              offlineSessions
            )}
          </div>
        )}
      </div>

      {/* Registration / RSVP Modal */}
      {selectedSession && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative space-y-5">
            <button
              type="button"
              onClick={() => setSelectedSession(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
            >
              <X size={16} />
            </button>

            {confirmed ? (
              <div className="space-y-4 text-center py-2">
                <div className="w-14 h-14 rounded-full bg-[#162774] text-[#D9F83B] flex items-center justify-center mx-auto">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-950">
                  {confirmed.rsvpStatus === "YES" ? "Seat Confirmed!" : "Response Recorded (No)"}
                </h3>
                <p className="text-xs text-slate-600">
                  {confirmed.rsvpStatus === "YES"
                    ? `Confirmation & platform details emailed to ${confirmed.email}.`
                    : `Thank you ${confirmed.name}, your "No" response has been saved.`}
                </p>
                {confirmed.rsvpStatus === "YES" && (
                  <div className="p-4 rounded-2xl bg-[#F4F6FB] border border-slate-200 text-left text-xs space-y-1.5">
                    {confirmed.amountPaid > 0 && (
                      <div><strong>Receipt:</strong> {confirmed.receiptNumber}</div>
                    )}
                    <div><strong>Pass Code:</strong> <span className="text-[#162774] font-extrabold">{confirmed.ticketCode}</span></div>
                    <div><strong>Mode:</strong> {confirmed.mode}</div>
                    <div><strong>Timing:</strong> {confirmed.scheduleTiming}</div>
                    {confirmed.amountPaid > 0 && <div><strong>Paid:</strong> ₹{confirmed.amountPaid} INR</div>}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedSession(null)}
                  className="w-full py-3 rounded-xl bg-[#162774] text-white font-bold text-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div>
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      chosenRsvp === "YES" ? "bg-[#D9F83B] text-slate-950" : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {isPaidSession(selectedSession) ? `PAID • ₹${selectedSession.price}` : `RSVP: ${chosenRsvp}`} •{" "}
                    {selectedSession.mode}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-950 mt-2">{selectedSession.title}</h3>
                  <p className="text-xs text-slate-600 mt-0.5">{selectedSession.scheduleTiming}</p>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#162774]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#162774]"
                    />
                  </div>
                  {isPaidSession(selectedSession) && (
                    <>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 9876543210"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#162774]"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">College / Company</label>
                        <input
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Optional"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#162774]"
                        />
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-[#162774] hover:bg-[#1D3189] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : isPaidSession(selectedSession) ? (
                      <span>Pay ₹{selectedSession.price} &amp; Confirm Seat →</span>
                    ) : (
                      <span>Submit ({chosenRsvp}) →</span>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
