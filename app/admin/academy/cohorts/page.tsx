'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, deleteDoc, updateDoc, doc, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { 
  Trash2, 
  PlusCircle, 
  Users, 
  Calendar, 
  Edit3, 
  Eye, 
  X, 
  Save, 
  Search
} from 'lucide-react';

interface Cohort {
  id: string;
  name: string;
  startDate: string;
  endDate?: string;
  maxCapacity: number;
  status?: 'active' | 'upcoming' | 'completed';
  createdAt: any;
}

interface LeadSummary {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: string;
  paymentStatus?: string;
  paymentAmount?: number;
  batchName?: string;
  createdAt: any;
  college?: string;
  branch?: string;
  city?: string;
  gradYear?: string;
  company?: string;
  position?: string;
  codingExperience?: string;
  pythonBase?: string;
  statisticsBase?: string;
  professionStatus?: string;
  notes?: string;
  comments?: string;
}

export default function CohortsPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cohorts, setCohorts] = useState<Cohort[]>([]);
  const [leads, setLeads] = useState<LeadSummary[]>([]);
  const [loading, setLoading] = useState(true);

  // New Cohort Form
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [newStartDate, setNewStartDate] = useState('');
  const [newEndDate, setNewEndDate] = useState('');
  const [newCapacity, setNewCapacity] = useState<number>(20);

  // Detail / Inspection Modal
  const [selectedCohort, setSelectedCohort] = useState<Cohort | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [rosterSearch, setRosterSearch] = useState('');

  // Edit Cohort Modal
  const [editingCohort, setEditingCohort] = useState<Cohort | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editSaveLoading, setEditSaveLoading] = useState(false);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('crmToken') : null;
    if (!token) {
      router.push('/admin/login');
      return;
    }
    setIsAuthenticated(true);
    fetchData();
  }, [router]);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch cohorts
      const cohortsCollection = collection(db, 'academy_cohorts');
      const qCohorts = query(cohortsCollection, orderBy('createdAt', 'desc'));
      const cohortsSnapshot = await getDocs(qCohorts);
      const cohortsData: Cohort[] = cohortsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Cohort[];
      setCohorts(cohortsData);

      // Fetch leads for cohort statistics and roster
      const leadsCollection = collection(db, 'academy_leads');
      const qLeads = query(leadsCollection, orderBy('createdAt', 'desc'));
      const leadsSnapshot = await getDocs(qLeads);
      const leadsData: LeadSummary[] = leadsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as LeadSummary[];
      setLeads(leadsData);
    } catch (error) {
      console.log('Error fetching cohorts/leads data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCohortLeads = (cohortName: string) => {
    if (!cohortName) return [];
    return leads.filter(l => l.batchName === cohortName);
  };

  const getCohortEnrolled = (cohortName: string) => {
    return getCohortLeads(cohortName).filter(l => l.status === 'enrolled' || l.paymentStatus === 'Paid');
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newStartDate || !newCapacity) return;

    try {
      setIsCreating(true);
      const cohortsCollection = collection(db, 'academy_cohorts');
      const docRef = await addDoc(cohortsCollection, {
        name: newName,
        startDate: newStartDate,
        endDate: newEndDate || '',
        maxCapacity: Number(newCapacity),
        status: 'active',
        createdAt: serverTimestamp(),
      });

      const newCohort: Cohort = {
        id: docRef.id,
        name: newName,
        startDate: newStartDate,
        endDate: newEndDate || '',
        maxCapacity: Number(newCapacity),
        status: 'active',
        createdAt: new Date(),
      };

      setCohorts([newCohort, ...cohorts]);
      setNewName('');
      setNewStartDate('');
      setNewEndDate('');
      setNewCapacity(40);
    } catch (error) {
      console.error('Failed to create cohort', error);
      alert('Failed to create cohort');
    } finally {
      setIsCreating(false);
    }
  };

  const handleSaveCohortEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCohort) return;

    try {
      setEditSaveLoading(true);
      const cohortRef = doc(db, 'academy_cohorts', editingCohort.id);
      const payload = {
        name: editingCohort.name,
        startDate: editingCohort.startDate,
        endDate: editingCohort.endDate || '',
        maxCapacity: Number(editingCohort.maxCapacity),
        status: editingCohort.status || 'active',
        updatedAt: serverTimestamp(),
      };

      await updateDoc(cohortRef, payload);

      setCohorts(cohorts.map(c => c.id === editingCohort.id ? { ...c, ...payload } : c));
      if (selectedCohort && selectedCohort.id === editingCohort.id) {
        setSelectedCohort({ ...selectedCohort, ...payload });
      }
      setIsEditModalOpen(false);
      setEditingCohort(null);
      alert('Cohort updated successfully!');
    } catch (error) {
      console.error('Failed to update cohort:', error);
      alert('Failed to update cohort');
    } finally {
      setEditSaveLoading(false);
    }
  };

  const handleDelete = async (cohortId: string) => {
    if (confirm('Are you sure you want to delete this cohort? Existing enrolled leads in this cohort will remain in your CRM, but the cohort will no longer be available for assignment.')) {
      try {
        await deleteDoc(doc(db, 'academy_cohorts', cohortId));
        setCohorts(cohorts.filter((c) => c.id !== cohortId));
        if (selectedCohort?.id === cohortId) {
          setIsDetailModalOpen(false);
          setSelectedCohort(null);
        }
      } catch (error) {
        console.log('Delete failed');
      }
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="p-4 sm:p-8 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Batch Administration</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 font-mono">Academic Schedule</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Cohort Management</h1>
          <p className="text-sm text-slate-500 mt-1">Configure student intake batches, schedules, and maximum cohort capacities.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
              {cohorts.length}
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Cohorts</p>
              <p className="text-xs font-bold text-slate-800">Ready for Enrollments</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        
        {/* Create Form */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs sticky top-24">
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <PlusCircle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Create New Cohort</h3>
                <p className="text-xs text-slate-400">Set up upcoming program intake</p>
              </div>
            </div>
            
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Cohort Name</label>
                <input
                  type="text"
                  placeholder="e.g. Batch E - August 2026"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 transition-all placeholder:text-slate-400"
                  required
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Start Date</label>
                <input
                  type="date"
                  value={newStartDate}
                  onChange={(e) => setNewStartDate(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 transition-all"
                  required
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Max Capacity</label>
                  <span className="text-xs font-bold text-blue-600">{newCapacity} students</span>
                </div>
                <input
                  type="number"
                  value={newCapacity}
                  onChange={(e) => setNewCapacity(Number(e.target.value))}
                  min="1"
                  max="100"
                  className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 transition-all"
                  required
                />
                <p className="text-[11px] text-slate-400 mt-1">Strictly capped at 20 candidates per batch</p>
              </div>

              <button
                type="submit"
                disabled={isCreating}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-all shadow-xs hover:shadow-md disabled:opacity-50 mt-2 flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                {isCreating ? 'Creating Batch...' : 'Publish Cohort'}
              </button>
            </form>
          </div>
        </div>

        {/* Cohorts List */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Users className="text-slate-400 w-4 h-4" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Configured Intake Batches</h3>
              </div>
              <span className="text-xs font-semibold text-slate-500 font-mono">
                {cohorts.length} Active Batches
              </span>
            </div>
            
            <div className="divide-y divide-slate-100">
              {loading ? (
                <div className="p-12 text-center text-slate-400 text-sm font-medium">
                  <div className="inline-block animate-spin w-5 h-5 border-2 border-slate-300 border-t-slate-600 rounded-full mb-2"></div>
                  <p>Loading active cohorts...</p>
                </div>
              ) : cohorts.length === 0 ? (
                <div className="p-12 text-center text-slate-400">
                  <Users className="w-10 h-10 mx-auto text-slate-300 mb-3" />
                  <p className="text-sm font-bold text-slate-700">No cohorts found</p>
                  <p className="text-xs mt-1 text-slate-400">Create your first cohort using the form on the left.</p>
                </div>
              ) : (
                cohorts.map((cohort) => {
                  const cohortLeads = getCohortLeads(cohort.name);
                  const enrolledCount = getCohortEnrolled(cohort.name).length;
                  const capacityPct = Math.min(100, Math.round((enrolledCount / (cohort.maxCapacity || 40)) * 100));
                  const isNearlyFull = capacityPct >= 85;
                  const isFull = capacityPct >= 100;

                  return (
                    <div key={cohort.id} className="p-5 hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h4 className="text-base font-bold text-slate-900 truncate">{cohort.name}</h4>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            isFull 
                              ? 'bg-purple-50 text-purple-700 border border-purple-200' 
                              : isNearlyFull 
                              ? 'bg-amber-50 text-amber-700 border border-amber-200' 
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}>
                            {isFull ? 'Batch Full' : isNearlyFull ? 'Filling Fast' : 'Active Intake'}
                          </span>
                        </div>

                        {/* Capacity meter */}
                        <div className="space-y-1.5 pt-1 max-w-md">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-slate-500">
                              Enrolled: <strong className="text-blue-700 font-mono">{enrolledCount}</strong> / {cohort.maxCapacity} seats
                            </span>
                            <span className={`font-mono ${isNearlyFull ? 'text-amber-700 font-bold' : 'text-slate-600'}`}>
                              {capacityPct}% occupied
                            </span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div 
                              className={`h-full transition-all duration-500 rounded-full ${
                                isFull ? 'bg-purple-600' : isNearlyFull ? 'bg-amber-500' : 'bg-blue-600'
                              }`}
                              style={{ width: `${capacityPct}%` }}
                            />
                          </div>
                        </div>

                        <div className="text-xs text-slate-500 flex items-center gap-4 flex-wrap pt-1">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span className="text-slate-400">Commences:</span>
                            <strong className="text-slate-800 font-mono font-semibold">{cohort.startDate || 'TBA'}</strong>
                          </span>
                          {cohort.endDate && (
                            <>
                              <span className="inline-block w-1 h-1 rounded-full bg-slate-300"></span>
                              <span className="flex items-center gap-1.5">
                                <span className="text-slate-400">Ends:</span>
                                <strong className="text-slate-800 font-mono font-semibold">{cohort.endDate}</strong>
                              </span>
                            </>
                          )}
                          <span className="inline-block w-1 h-1 rounded-full bg-slate-300"></span>
                          <span className="flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-slate-400" />
                            <span className="text-slate-400">Total Leads:</span>
                            <strong className="text-slate-800 font-semibold">{cohortLeads.length} leads assigned</strong>
                          </span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 pt-2 md:pt-0 self-end md:self-center shrink-0">
                        <button
                          onClick={() => {
                            setSelectedCohort(cohort);
                            setIsDetailModalOpen(true);
                          }}
                          className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-bold transition-all border border-blue-200/60 shadow-xs"
                          title="View Enrolled Students Roster & Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Roster ({enrolledCount})</span>
                        </button>

                        <button
                          onClick={() => {
                            setEditingCohort(cohort);
                            setIsEditModalOpen(true);
                          }}
                          className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl border border-slate-200 transition-all shadow-xs"
                          title="Edit Cohort Details"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDelete(cohort.id)}
                          className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 p-2 rounded-xl border border-transparent hover:border-rose-100 transition-all"
                          title="Delete Cohort"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Cohort Details & Enrolled Students Roster Modal */}
      {isDetailModalOpen && selectedCohort && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden my-6 max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-200 bg-slate-900 text-white flex justify-between items-start gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-400/30">
                    Cohort Roster
                  </span>
                  <span className="text-xs text-slate-300">Intake Schedule</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">{selectedCohort.name}</h3>
                <p className="text-xs text-slate-300 mt-1 flex items-center gap-3">
                  <span>Start: <strong>{selectedCohort.startDate || 'N/A'}</strong></span>
                  {selectedCohort.endDate && <span>End: <strong>{selectedCohort.endDate}</strong></span>}
                  <span>Ceiling: <strong>{selectedCohort.maxCapacity} students</strong></span>
                </p>
              </div>
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
              {/* Quick Cohort Health Stats */}
              {(() => {
                const assignedLeads = getCohortLeads(selectedCohort.name);
                const enrolledLeads = getCohortEnrolled(selectedCohort.name);
                const paidCount = assignedLeads.filter(l => l.paymentStatus === 'Paid').length;
                const capacityPct = Math.min(100, Math.round((enrolledLeads.length / (selectedCohort.maxCapacity || 40)) * 100));

                return (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                      <p className="text-[10px] font-bold uppercase text-slate-500">Enrolled</p>
                      <p className="text-lg font-black text-slate-900 mt-0.5">{enrolledLeads.length} <span className="text-xs font-normal text-slate-500">/ {selectedCohort.maxCapacity}</span></p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                      <p className="text-[10px] font-bold uppercase text-slate-500">Paid Confirmed</p>
                      <p className="text-lg font-black text-emerald-600 mt-0.5">{paidCount}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                      <p className="text-[10px] font-bold uppercase text-slate-500">Occupancy Rate</p>
                      <p className="text-lg font-black text-blue-600 mt-0.5">{capacityPct}%</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                      <p className="text-[10px] font-bold uppercase text-slate-500">Total Leads Assigned</p>
                      <p className="text-lg font-black text-slate-800 mt-0.5">{assignedLeads.length}</p>
                    </div>
                  </div>
                );
              })()}

              {/* Roster Search & Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  Assigned Candidates Roster ({getCohortLeads(selectedCohort.name).length})
                </h4>
                <div className="flex items-center gap-2">
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search candidate, college, email..."
                      value={rosterSearch}
                      onChange={(e) => setRosterSearch(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 font-medium"
                    />
                  </div>
                  <button
                    onClick={() => {
                      const roster = getCohortLeads(selectedCohort.name);
                      if (roster.length === 0) return alert('No candidates to export');
                      const headers = ['First Name', 'Last Name', 'Email', 'Phone', 'Status', 'Payment Status', 'College', 'Branch', 'Company', 'Position', 'City', 'Grad Year', 'Python Foundation', 'Stats Foundation', 'Comments', 'Notes'];
                      const rows = roster.map(l => [
                        `"${l.firstName || ''}"`,
                        `"${l.lastName || ''}"`,
                        `"${l.email || ''}"`,
                        `"${l.phone || ''}"`,
                        `"${l.status || ''}"`,
                        `"${l.paymentStatus || 'Unpaid'}"`,
                        `"${l.college || ''}"`,
                        `"${l.branch || ''}"`,
                        `"${l.company || ''}"`,
                        `"${l.position || ''}"`,
                        `"${l.city || ''}"`,
                        `"${l.gradYear || ''}"`,
                        `"${l.pythonBase || ''}"`,
                        `"${l.statisticsBase || ''}"`,
                        `"${(l.comments || '').replace(/"/g, '""')}"`,
                        `"${(l.notes || '').replace(/"/g, '""')}"`
                      ]);
                      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
                      const blob = new Blob([csvContent], { type: 'text/csv' });
                      const url = window.URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `cohort-${selectedCohort.name.toLowerCase().replace(/\s+/g, '-')}-roster.csv`;
                      a.click();
                    }}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 shadow-xs"
                    title="Export Cohort Roster to CSV"
                  >
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Candidates Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
                        <th className="p-3">Candidate & Contact</th>
                        <th className="p-3">College / Company</th>
                        <th className="p-3">Coding Background</th>
                        <th className="p-3">CRM Status</th>
                        <th className="p-3">Payment</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(() => {
                        const filtered = getCohortLeads(selectedCohort.name).filter(lead => {
                          if (!rosterSearch) return true;
                          const q = rosterSearch.toLowerCase();
                          return (
                            lead.firstName?.toLowerCase().includes(q) ||
                            lead.lastName?.toLowerCase().includes(q) ||
                            lead.email?.toLowerCase().includes(q) ||
                            lead.phone?.toLowerCase().includes(q) ||
                            lead.college?.toLowerCase().includes(q) ||
                            lead.company?.toLowerCase().includes(q) ||
                            lead.city?.toLowerCase().includes(q)
                          );
                        });

                        if (filtered.length === 0) {
                          return (
                            <tr>
                              <td colSpan={5} className="p-8 text-center text-slate-400">
                                No candidates found for this batch.
                              </td>
                            </tr>
                          );
                        }

                        return filtered.map((lead) => (
                          <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors">
                            <td className="p-3">
                              <p className="font-bold text-slate-900">{lead.firstName} {lead.lastName}</p>
                              <p className="text-[11px] text-slate-500 font-mono">{lead.email}</p>
                              <p className="text-[11px] text-slate-600 font-mono mt-0.5">{lead.phone || 'N/A'}</p>
                              {lead.city && (
                                <p className="text-[10px] text-slate-400 mt-0.5">📍 {lead.city}</p>
                              )}
                            </td>
                            <td className="p-3">
                              {lead.professionStatus === 'professional' ? (
                                <div>
                                  <span className="font-bold text-blue-900 block">{lead.company || 'Working Professional'}</span>
                                  <span className="text-[11px] text-slate-500">{lead.position || 'Software/Tech'}</span>
                                </div>
                              ) : (
                                <div>
                                  <span className="font-bold text-slate-900 block">{lead.college || 'Student'}</span>
                                  <span className="text-[11px] text-slate-500">
                                    {[lead.branch, lead.gradYear ? `'${lead.gradYear.slice(-2)}` : null].filter(Boolean).join(' • ') || 'N/A'}
                                  </span>
                                </div>
                              )}
                            </td>
                            <td className="p-3 space-y-1">
                              <div className="flex items-center gap-1.5">
                                <span className="text-slate-400 text-[10px]">Python:</span>
                                <span className={`font-bold text-[10px] px-1.5 py-0.2 rounded ${
                                  lead.pythonBase?.toLowerCase() === 'yes' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                                }`}>
                                  {lead.pythonBase?.toUpperCase() || 'NO'}
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-slate-400 text-[10px]">Stats:</span>
                                <span className={`font-bold text-[10px] px-1.5 py-0.2 rounded ${
                                  lead.statisticsBase?.toLowerCase() === 'yes' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                                }`}>
                                  {lead.statisticsBase?.toUpperCase() || 'NO'}
                                </span>
                              </div>
                              {(lead.comments || lead.notes) && (
                                <p className="text-[10px] text-slate-500 italic truncate max-w-[180px]" title={lead.comments || lead.notes}>
                                  💬 {lead.comments || lead.notes}
                                </p>
                              )}
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                lead.status === 'enrolled' 
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                  : lead.status === 'qualified'
                                  ? 'bg-purple-100 text-purple-800 border border-purple-200'
                                  : lead.status === 'not_interested' || lead.status === 'not interested'
                                  ? 'bg-slate-200 text-slate-800 border border-slate-300'
                                  : 'bg-slate-100 text-slate-700 border border-slate-200'
                              }`}>
                                {lead.status}
                              </span>
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                lead.paymentStatus === 'Paid' 
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : lead.paymentStatus === 'Link Sent'
                                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200'
                              }`}>
                                {lead.paymentStatus || 'Unpaid'}
                              </span>
                              {lead.paymentAmount && lead.paymentStatus === 'Paid' && (
                                <span className="block font-mono text-[10px] font-bold text-emerald-700 mt-0.5">
                                  ₹{lead.paymentAmount.toLocaleString('en-IN')}
                                </span>
                              )}
                            </td>
                          </tr>
                        ));
                      })()}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center">
              <button
                type="button"
                onClick={() => {
                  setEditingCohort(selectedCohort);
                  setIsDetailModalOpen(false);
                  setIsEditModalOpen(true);
                }}
                className="px-4 py-2 bg-white border border-slate-300 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-100 flex items-center gap-1.5 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit Cohort Info
              </button>
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Cohort Modal */}
      {isEditModalOpen && editingCohort && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden my-6">
            <div className="p-5 border-b border-slate-200 bg-slate-900 text-white flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold text-white">Edit Cohort Settings</h3>
                <p className="text-xs text-slate-300">Update batch name, dates, and max capacity</p>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCohortEdit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Batch / Cohort Name</label>
                <input
                  type="text"
                  value={editingCohort.name}
                  onChange={(e) => setEditingCohort({ ...editingCohort, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={editingCohort.startDate}
                    onChange={(e) => setEditingCohort({ ...editingCohort, startDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">End Date (Opt.)</label>
                  <input
                    type="date"
                    value={editingCohort.endDate || ''}
                    onChange={(e) => setEditingCohort({ ...editingCohort, endDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Max Ceiling Capacity (Seats)</label>
                <input
                  type="number"
                  min="1"
                  max="200"
                  value={editingCohort.maxCapacity}
                  onChange={(e) => setEditingCohort({ ...editingCohort, maxCapacity: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editSaveLoading}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  {editSaveLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
