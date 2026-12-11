"use client";

import React, { useEffect, useState } from "react";
import { Check, CheckCircle2, ExternalLink, Loader2, Trash2, X } from "lucide-react";
import {
  calculateAwardedCoins,
  LATE_SUBMISSION_PENALTY,
  NO_DEPLOYED_LINK_PENALTY,
  ProjectRunStatus,
  ProjectSubmissionRecord,
} from "@/lib/project-tiers";

export default function AdminProjectSubmissionsPage() {
  const [submissions, setSubmissions] = useState<ProjectSubmissionRecord[]>([]);
  const [counts, setCounts] = useState({ all: 0, inProgress: 0, waitingForApproval: 0, approved: 0 });
  const [filter, setFilter] = useState<"ALL" | ProjectRunStatus>("WAITING_FOR_APPROVAL");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [banner, setBanner] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/project-submissions", { cache: "no-store" });
      const data = await res.json();
      if (data.success) {
        setSubmissions(data.submissions || []);
        setCounts(data.counts || { all: 0, inProgress: 0, waitingForApproval: 0, approved: 0 });
      }
    } catch (e) {
      console.error("Failed to fetch project submissions:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = submissions.filter((s) => (filter === "ALL" ? true : s.status === filter));

  const updateChecks = async (s: ProjectSubmissionRecord, onTime: boolean, isDeployed: boolean) => {
    setBusyId(s.id);
    try {
      const res = await fetch("/api/admin/project-submissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: s.id, action: "update_checks", onTime, isDeployed }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmissions((prev) =>
          prev.map((item) =>
            item.id === s.id ? { ...item, onTime, isDeployed, coinsAwarded: data.coinsAwarded } : item
          )
        );
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleApprove = async (s: ProjectSubmissionRecord) => {
    setBusyId(s.id);
    setBanner(null);
    try {
      const res = await fetch("/api/admin/project-submissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: s.id,
          action: "approve",
          onTime: s.onTime,
          isDeployed: s.isDeployed,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setBanner({ type: "success", text: data.message });
        await loadData();
      } else {
        setBanner({ type: "error", text: data.error || "Approval failed." });
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (s: ProjectSubmissionRecord) => {
    if (!confirm(`Delete record for ${s.userName} (${s.projectTitle})?`)) return;
    const res = await fetch(`/api/admin/project-submissions?id=${encodeURIComponent(s.id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (data.success) {
      setBanner({ type: "success", text: "Record deleted." });
      await loadData();
    }
  };

  return (
    <div className="p-6 sm:p-8 space-y-6 font-sans text-slate-900">
      <div>
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#162774]">
          TIMED PROJECT CHALLENGES • COIN VERIFICATION
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
          Project Starts, Submissions &amp; Coin Approvals
        </h1>
        <p className="text-xs text-slate-600 mt-1">
          Verify On-Time (✓/✗ -{LATE_SUBMISSION_PENALTY} coins) and Live Deployed Link (✓/✗ -{NO_DEPLOYED_LINK_PENALTY} coins) before approving Karma Coins.
        </p>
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

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("WAITING_FOR_APPROVAL")}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
            filter === "WAITING_FOR_APPROVAL"
              ? "bg-[#162774] text-white"
              : "bg-white border border-slate-200 text-slate-700"
          }`}
        >
          Submitted / Awaiting Approval ({counts.waitingForApproval})
        </button>
        <button
          type="button"
          onClick={() => setFilter("IN_PROGRESS")}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
            filter === "IN_PROGRESS"
              ? "bg-[#162774] text-white"
              : "bg-white border border-slate-200 text-slate-700"
          }`}
        >
          Started / In Progress ({counts.inProgress})
        </button>
        <button
          type="button"
          onClick={() => setFilter("APPROVED")}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
            filter === "APPROVED"
              ? "bg-emerald-600 text-white"
              : "bg-white border border-slate-200 text-slate-700"
          }`}
        >
          Approved ({counts.approved})
        </button>
        <button
          type="button"
          onClick={() => setFilter("ALL")}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
            filter === "ALL"
              ? "bg-slate-900 text-white"
              : "bg-white border border-slate-200 text-slate-700"
          }`}
        >
          All ({counts.all})
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Loader2 size={18} className="animate-spin text-[#162774]" />
          <span>Loading from Firestore...</span>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-extrabold">
                <tr>
                  <th className="px-4 py-3">User Info</th>
                  <th className="px-4 py-3">Project &amp; Tier</th>
                  <th className="px-4 py-3">Started / Deadline</th>
                  <th className="px-4 py-3">GitHub &amp; Deployed Links</th>
                  <th className="px-4 py-3">Verification (✓ / ✗)</th>
                  <th className="px-4 py-3">Coins &amp; Approval</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                      No records in this filter yet.
                    </td>
                  </tr>
                ) : (
                  filtered.map((s) => {
                    const computedCoins = calculateAwardedCoins(s.baseCoins, s.onTime, s.isDeployed);
                    const isBusy = busyId === s.id;
                    return (
                      <tr key={s.id} className="hover:bg-slate-50/60">
                        <td className="px-4 py-3.5">
                          <div className="font-bold text-slate-950">{s.userName}</div>
                          <div className="text-[11px] text-slate-600">{s.userEmail}</div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="font-bold text-slate-950">{s.projectTitle}</div>
                          <div className="text-[11px] text-[#1D3189] font-semibold">
                            {s.difficulty} ({s.timeLimitDays}d) • {s.selectedCategory || s.domain}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-[11px] text-slate-600">
                          <div>Start: {new Date(s.startedAt).toLocaleString()}</div>
                          <div>Due: {new Date(s.deadlineAt).toLocaleString()}</div>
                          {s.submittedAt && (
                            <div className="font-bold text-slate-800">
                              Submitted: {new Date(s.submittedAt).toLocaleString()}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3.5 space-y-1 text-[11px]">
                          {s.githubUrl ? (
                            <a
                              href={s.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#162774] font-bold underline"
                            >
                              <span>GitHub Repo</span>
                              <ExternalLink size={11} />
                            </a>
                          ) : (
                            <span className="text-slate-400">Not submitted yet</span>
                          )}
                          {s.deployedUrl ? (
                            <div>
                              <a
                                href={s.deployedUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-emerald-700 font-bold underline"
                              >
                                <span>Live Deployed</span>
                                <ExternalLink size={11} />
                              </a>
                            </div>
                          ) : (
                            s.githubUrl && <div className="text-rose-600 font-semibold">No Deployed Link</div>
                          )}
                        </td>
                        <td className="px-4 py-3.5 space-y-1.5">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-bold text-slate-500 w-16">On Time:</span>
                            <button
                              type="button"
                              disabled={s.status === "APPROVED" || isBusy}
                              onClick={() => updateChecks(s, true, s.isDeployed)}
                              className={`px-2 py-0.5 rounded-md font-bold text-[10px] flex items-center gap-0.5 cursor-pointer ${
                                s.onTime ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              <Check size={11} /> Yes
                            </button>
                            <button
                              type="button"
                              disabled={s.status === "APPROVED" || isBusy}
                              onClick={() => updateChecks(s, false, s.isDeployed)}
                              className={`px-2 py-0.5 rounded-md font-bold text-[10px] flex items-center gap-0.5 cursor-pointer ${
                                !s.onTime ? "bg-rose-600 text-white" : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              <X size={11} /> No (-80)
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-bold text-slate-500 w-16">Deployed:</span>
                            <button
                              type="button"
                              disabled={s.status === "APPROVED" || isBusy}
                              onClick={() => updateChecks(s, s.onTime, true)}
                              className={`px-2 py-0.5 rounded-md font-bold text-[10px] flex items-center gap-0.5 cursor-pointer ${
                                s.isDeployed ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              <Check size={11} /> Yes
                            </button>
                            <button
                              type="button"
                              disabled={s.status === "APPROVED" || isBusy}
                              onClick={() => updateChecks(s, s.onTime, false)}
                              className={`px-2 py-0.5 rounded-md font-bold text-[10px] flex items-center gap-0.5 cursor-pointer ${
                                !s.isDeployed ? "bg-rose-600 text-white" : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              <X size={11} /> No (-30)
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 space-y-2">
                          <div className="font-extrabold text-sm text-[#162774]">
                            {s.status === "APPROVED" ? `${s.coinsAwarded}` : `${computedCoins}`} / {s.baseCoins} Coins
                          </div>
                          {s.status === "APPROVED" && s.certificateId && (
                            <a
                              href={`/certificates?query=${encodeURIComponent(s.certificateId)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-extrabold hover:bg-emerald-100 transition-colors"
                            >
                              <span>{s.certificateId}</span>
                              <ExternalLink size={10} />
                            </a>
                          )}
                          <div className="flex items-center gap-2">
                            {s.status === "APPROVED" ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-700 font-extrabold text-[11px]">
                                <CheckCircle2 size={12} /> Approved
                              </span>
                            ) : s.status === "WAITING_FOR_APPROVAL" ? (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleApprove(s)}
                                className="px-3 py-1.5 rounded-lg bg-[#162774] hover:bg-[#1D3189] text-white font-bold text-[11px] cursor-pointer disabled:opacity-50"
                              >
                                {isBusy ? "Approving..." : "Approve & Credit"}
                              </button>
                            ) : (
                              <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#162774] font-bold text-[11px]">
                                In Progress
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDelete(s)}
                              className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                              title="Delete record"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
