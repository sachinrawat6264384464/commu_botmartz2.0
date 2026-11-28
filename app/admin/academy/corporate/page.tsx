'use client'

import React, { useEffect, useState } from 'react'
import { db } from '@/lib/firebase'
import { collection, getDocs, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore'
import {
  Building2,
  Mail,
  Phone,
  Trash2,
  CheckCircle2,
  Clock,
  Briefcase,
  Users,
  Search,
  Filter,
  RefreshCw
} from 'lucide-react'

interface CorporateInquiry {
  id: string
  companyName: string
  contactName: string
  workEmail: string
  phone: string
  track: string
  teamSize: string
  challenges: string
  status: string
  createdAt: any
}

export default function AdminCorporateInquiriesPage() {
  const [inquiries, setInquiries] = useState<CorporateInquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterTrack, setFilterTrack] = useState('all')

  const fetchInquiries = async () => {
    setLoading(true)
    try {
      const q = query(collection(db, 'academy_corporate_inquiries'), orderBy('createdAt', 'desc'))
      const snap = await getDocs(q)
      const data: CorporateInquiry[] = snap.docs.map(d => ({ id: d.id, ...d.data() } as CorporateInquiry))
      setInquiries(data)
    } catch (e: any) {
      console.error('Failed to fetch corporate inquiries:', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInquiries()
  }, [])

  const updateStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, 'academy_corporate_inquiries', id), { status })
      setInquiries(prev => prev.map(item => item.id === id ? { ...item, status } : item))
    } catch (e) {
      console.error('Failed to update inquiry status:', e)
    }
  }

  const deleteInquiry = async (id: string) => {
    if (!confirm('Are you sure you want to delete this corporate inquiry?')) return
    try {
      await deleteDoc(doc(db, 'academy_corporate_inquiries', id))
      setInquiries(prev => prev.filter(item => item.id !== id))
    } catch (e) {
      console.error('Failed to delete inquiry:', e)
    }
  }

  const filtered = inquiries.filter(item => {
    const matchesSearch =
      (item.companyName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.contactName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.workEmail || '').toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTrack = filterTrack === 'all' || item.track === filterTrack
    return matchesSearch && matchesTrack
  })

  return (
    <div className="p-4 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-admin-border/50 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-[#0088CC]" />
            <h1 className="text-2xl font-bold text-admin-text tracking-tight">Corporate AI Training Inquiries</h1>
          </div>
          <p className="text-sm text-admin-text-muted mt-1">
            Enterprise team training requests for Technical & Executive cohorts.
          </p>
        </div>
        <button
          onClick={fetchInquiries}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-admin-card border border-admin-border text-admin-text hover:bg-admin-bg transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh Inquiries
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-admin-text-muted absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by company, contact, or email..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-admin-border bg-admin-card text-admin-text text-sm"
          />
        </div>
        <select
          value={filterTrack}
          onChange={e => setFilterTrack(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-admin-border bg-admin-card text-admin-text text-sm"
        >
          <option value="all">All Tracks</option>
          <option value="technical">Track A: Technical</option>
          <option value="non-technical">Track B: Executive</option>
          <option value="hybrid">Hybrid</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-16 text-sm text-admin-text-muted">Loading inquiries...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-sm text-admin-text-muted bg-admin-card rounded-2xl border border-admin-border">
          No corporate training inquiries found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map(inq => (
            <div
              key={inq.id}
              className="p-6 rounded-2xl bg-admin-card border border-admin-border hover:border-admin-border-hover transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-admin-border/50 pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-base text-admin-text">{inq.companyName}</span>
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    {inq.track} track
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {inq.teamSize} seats
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={inq.status || 'new'}
                    onChange={e => updateStatus(inq.id, e.target.value)}
                    className="text-xs font-bold px-3 py-1.5 rounded-lg border border-admin-border bg-admin-bg text-admin-text"
                  >
                    <option value="new">New</option>
                    <option value="discovery_scheduled">Discovery Scheduled</option>
                    <option value="proposal_sent">Proposal Sent</option>
                    <option value="contract_signed">Contract Signed</option>
                    <option value="closed">Closed / Archived</option>
                  </select>
                  <button
                    onClick={() => deleteInquiry(inq.id)}
                    className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-admin-text-muted">
                <div>
                  <span className="font-bold text-admin-text block">Contact Person:</span>
                  {inq.contactName}
                </div>
                <div>
                  <span className="font-bold text-admin-text block">Work Email:</span>
                  <a href={`mailto:${inq.workEmail}`} className="text-sky-400 hover:underline">
                    {inq.workEmail}
                  </a>
                </div>
                <div>
                  <span className="font-bold text-admin-text block">Direct Phone:</span>
                  <a href={`tel:${inq.phone}`} className="text-sky-400 hover:underline">
                    {inq.phone}
                  </a>
                </div>
              </div>

              {inq.challenges && (
                <div className="p-3 rounded-xl bg-admin-bg/60 border border-admin-border/50 text-xs">
                  <span className="font-bold text-admin-text block mb-1">Company AI Objectives / Challenges:</span>
                  <p className="text-admin-text-muted leading-relaxed">{inq.challenges}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
