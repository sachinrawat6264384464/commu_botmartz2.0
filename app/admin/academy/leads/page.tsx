'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { db } from '@/lib/firebase';
import { collection, getDocs, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { 
  MessageCircle, 
  Trash2, 
  Edit2, 
  CheckCircle2, 
  AlertTriangle, 
  Users,
  CreditCard,
  Tag,
  Sparkles,
  Check,
  Zap,
  Copy,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Bot
} from 'lucide-react';

interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  courseId: string;
  courseName: string;
  status: string;
  createdAt: any;
  updatedAt: any;
  notes?: string;
  comments?: string;
  batchName?: string;
  paymentStatus?: 'Paid' | 'Unpaid' | 'Link Sent' | string;
  paymentLinkId?: string;
  paymentLink?: string;
  paymentAmount?: number;
  paymentMethod?: string;
  paymentCapturedAt?: any;
  paymentDetails?: any;
  pythonBase?: string;
  statisticsBase?: string;
  codingExperience?: string;
  professionStatus?: string;
  college?: string;
  branch?: string;
  city?: string;
  gradYear?: string;
  company?: string;
  position?: string;
  otherDetails?: string;
  github?: string;
  linkedin?: string;
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

interface Cohort {
  id: string;
  name: string;
  maxCapacity: number;
}

export default function LeadsPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [batches, setBatches] = useState<Cohort[]>([]);
  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [whatsappSending, setWhatsappSending] = useState<string | null>(null);
  
  // Bulk Actions States
  const [selectedLeadIds, setSelectedLeadIds] = useState<string[]>([]);
  const [bulkCohortId, setBulkCohortId] = useState<string>('');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);

  // Edit Modal States
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [modalMessage, setModalMessage] = useState<{type: 'success' | 'error' | 'info', text: string} | null>(null);

  // Manual Payment Capture & Custom Invoice Modal States
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentLead, setPaymentLead] = useState<Lead | null>(null);
  const [paymentActionTab, setPaymentActionTab] = useState<'manual' | 'link'>('manual');
  const [originalPrice, setOriginalPrice] = useState<number>(65000);
  const [discountType, setDiscountType] = useState<'percentage' | 'flat'>('percentage');
  const [discountValue, setDiscountValue] = useState<number>(0);
  const [discountReason, setDiscountReason] = useState<string>('');
  const [customFinalAmount, setCustomFinalAmount] = useState<number>(65000);
  const [paymentMode, setPaymentMode] = useState<string>('UPI');
  const [paymentRefId, setPaymentRefId] = useState<string>('');
  const [paymentNotes, setPaymentNotes] = useState<string>('');
  const [sendReceiptEmail, setSendReceiptEmail] = useState<boolean>(true);
  const [autoEnrollOnPayment, setAutoEnrollOnPayment] = useState<boolean>(true);
  const [selectedPaymentBatch, setSelectedPaymentBatch] = useState<string>('');
  const [paymentSubmitting, setPaymentSubmitting] = useState<boolean>(false);
  const [paymentSuccessData, setPaymentSuccessData] = useState<{
    receiptNo?: string;
    finalAmount?: number;
    paymentLink?: string;
    message?: string;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('crmToken') : null;
    if (!token) {
      router.push('/admin/login');
      return;
    }
    setIsAuthenticated(true);
    fetchLeads();
    fetchBatches();
  }, [router]);

  useEffect(() => {
    applyFilters();
  }, [leads, searchQuery, statusFilter, courseFilter]);

  const fetchLeads = async () => {
    try {
      const leadsCollection = collection(db, 'academy_leads');
      const q = query(leadsCollection, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const leadsData: Lead[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Lead[];
      setLeads(leadsData);
    } catch (error) {
      console.log('Error fetching leads from Firestore:', error);
    }
    setLoading(false);
  };

  const fetchBatches = async () => {
    try {
      const cohortsCollection = collection(db, 'academy_cohorts');
      const q = query(cohortsCollection, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const cohortsData: Cohort[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        name: doc.data().name,
        maxCapacity: doc.data().maxCapacity,
      }));
      setBatches(cohortsData);
    } catch (error) {
      console.log('Error fetching batches from Firestore:', error);
    }
  };

  const applyFilters = () => {
    let filtered = leads;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (lead) =>
          lead.firstName.toLowerCase().includes(q) ||
          lead.lastName.toLowerCase().includes(q) ||
          lead.email.toLowerCase().includes(q) ||
          lead.phone.includes(searchQuery) ||
          (lead.courseName && lead.courseName.toLowerCase().includes(q)) ||
          (lead.college && lead.college.toLowerCase().includes(q)) ||
          (lead.company && lead.company.toLowerCase().includes(q))
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter((lead) => lead.status === statusFilter);
    }

    if (courseFilter !== 'all') {
      if (courseFilter === 'genai') {
        filtered = filtered.filter((lead) => 
          lead.courseId === 'gen-ai-bootcamp' || 
          (lead.courseName && (
            lead.courseName.toLowerCase().includes('gen ai') || 
            lead.courseName.toLowerCase().includes('generative') ||
            lead.courseName.toLowerCase().includes('llm') ||
            lead.courseName.toLowerCase().includes('agent')
          ))
        );
      } else if (courseFilter === 'dsa') {
        filtered = filtered.filter((lead) => 
          lead.courseId === 'dsa-python' || 
          (lead.courseName && (
            lead.courseName.toLowerCase().includes('dsa') || 
            lead.courseName.toLowerCase().includes('data structure')
          ))
        );
      }
    }

    setFilteredLeads(filtered);
    setCurrentPage(1);
  };

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    try {
      const leadRef = doc(db, 'academy_leads', leadId);
      await updateDoc(leadRef, {
        status: newStatus,
        updatedAt: new Date(),
      });
      setLeads(
        leads.map((lead) =>
          lead.id === leadId ? { ...lead, status: newStatus, updatedAt: new Date() } : lead
        )
      );
    } catch (error) {
      console.log('Status update failed');
    }
  };

  const handleDelete = async (leadId: string) => {
    if (confirm('Are you sure you want to delete this lead?')) {
      try {
        await deleteDoc(doc(db, 'academy_leads', leadId));
        setLeads(leads.filter((lead) => lead.id !== leadId));
      } catch (error) {
        console.log('Delete failed');
      }
    }
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const currentLeads = filteredLeads.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
      setSelectedLeadIds(currentLeads.map(l => l.id));
    } else {
      setSelectedLeadIds([]);
    }
  };

  const handleSelectLead = (id: string) => {
    setSelectedLeadIds(prev => prev.includes(id) ? prev.filter(l => l !== id) : [...prev, id]);
  };

  const handleBulkDelete = async () => {
    if (confirm(`Are you sure you want to delete ${selectedLeadIds.length} leads?`)) {
      setLoading(true);
      for (const id of selectedLeadIds) {
        try {
          await deleteDoc(doc(db, 'academy_leads', id));
        } catch (e) {
          console.error('Delete failed', e);
        }
      }
      setLeads(leads.filter(l => !selectedLeadIds.includes(l.id)));
      setSelectedLeadIds([]);
      setLoading(false);
    }
  };

  const handleBulkAssignCohort = async () => {
    if (!bulkCohortId) return alert('Please select a cohort first');
    if (confirm(`Assign ${selectedLeadIds.length} leads to ${bulkCohortId}?`)) {
      setLoading(true);
      for (const id of selectedLeadIds) {
        try {
          await updateDoc(doc(db, 'academy_leads', id), {
            batchName: bulkCohortId,
            status: 'enrolled',
            updatedAt: new Date()
          });
        } catch (e) {
          console.error('Update failed', e);
        }
      }
      setLeads(leads.map(l => selectedLeadIds.includes(l.id) ? { ...l, batchName: bulkCohortId, status: 'enrolled' } : l));
      setSelectedLeadIds([]);
      setBulkCohortId('');
      setLoading(false);
    }
  };

  const handleWhatsApp = async (lead: Lead) => {
    setWhatsappSending(lead.id);
    try {
      const response = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: lead.phone,
          studentName: lead.firstName,
          courseName: lead.courseName,
          coursePrice: (lead.courseId === 'forward-deployed-engineer' || lead.courseId === 'gen-ai-bootcamp' || (lead.courseName && (lead.courseName.toLowerCase().includes('forward') || lead.courseName.toLowerCase().includes('gen') || lead.courseName.toLowerCase().includes('fde'))))
            ? '₹65,000'
            : '₹1,999',
        }),
      });

      const data = await response.json();
      if (data.link) {
        window.open(data.link, '_blank');
      } else if (data.success) {
        alert('WhatsApp message sent successfully!');
      } else {
        alert('Failed to send WhatsApp message');
      }
    } catch (error) {
      console.error('Error sending WhatsApp:', error);
      alert('Error sending WhatsApp message');
    } finally {
      setWhatsappSending(null);
    }
  };

  const formatDate = (dateVal: any) => {
    if (!dateVal) return 'N/A';
    if (dateVal.toDate) return dateVal.toDate().toLocaleDateString('en-IN');
    if (dateVal.seconds) return new Date(dateVal.seconds * 1000).toLocaleDateString('en-IN');
    const d = new Date(dateVal);
    return isNaN(d.getTime()) ? 'N/A' : d.toLocaleDateString('en-IN');
  };

  const handleExportCSV = () => {
    const csv = [
      ['Name', 'Email', 'Phone', 'Python', 'Stats', 'Status', 'Batch', 'Payment Status', 'Date'],
      ...filteredLeads.map((lead) => [
        `${lead.firstName} ${lead.lastName}`,
        lead.email,
        lead.phone,
        lead.pythonBase || 'N/A',
        lead.statisticsBase || 'N/A',
        lead.status,
        lead.batchName || 'N/A',
        lead.paymentStatus || 'Unpaid',
        formatDate(lead.createdAt),
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getBatchCount = (batchName: string) => {
    if (!batchName) return 0;
    return leads.filter((l) => l.batchName === batchName && l.status === 'enrolled').length;
  };

  const handleSaveEnrollment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLead) return;

    try {
      setSaveLoading(true);
      const leadRef = doc(db, 'academy_leads', editingLead.id);
      
      const payload = {
        firstName: editingLead.firstName,
        lastName: editingLead.lastName,
        email: editingLead.email,
        phone: editingLead.phone,
        courseName: editingLead.courseName || '',
        status: editingLead.status,
        batchName: editingLead.batchName || '',
        paymentStatus: editingLead.paymentStatus || 'Unpaid',
        notes: editingLead.notes || '',
        comments: editingLead.comments || '',
        pythonBase: editingLead.pythonBase || 'no',
        statisticsBase: editingLead.statisticsBase || 'no',
        professionStatus: editingLead.professionStatus || 'student',
        college: editingLead.college || '',
        branch: editingLead.branch || '',
        city: editingLead.city || '',
        gradYear: editingLead.gradYear || '',
        company: editingLead.company || '',
        position: editingLead.position || '',
        otherDetails: editingLead.otherDetails || '',
        github: editingLead.github || '',
        linkedin: editingLead.linkedin || '',
        codingExperience: editingLead.codingExperience || '',
        updatedAt: new Date(),
      };

      await updateDoc(leadRef, payload);
      
      setLeads(
        leads.map((l) => (l.id === editingLead.id ? { ...l, ...payload } : l))
      );
      setIsEditModalOpen(false);
      setEditingLead(null);
      alert('Enrollment details saved!');
    } catch (error) {
      console.error('Failed to update lead:', error);
      alert('Failed to save details.');
    } finally {
      setSaveLoading(false);
    }
  };


  const handleVerifyPayment = async () => {
    if (!editingLead || !editingLead.paymentLinkId) return;
    setModalMessage(null);
    try {
      setVerifyLoading(true);
      const response = await fetch('/api/admin/razorpay/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId: editingLead.id }),
      });
      const data = await response.json();
      
      if (data.success) {
        if (data.paymentStatus === 'Paid' || data.paymentStatus === 'paid') {
          setModalMessage({ type: 'success', text: 'Payment verified! Lead is now marked as Paid and Enrolled.' });
          setEditingLead({
            ...editingLead,
            paymentStatus: 'Paid',
            status: 'enrolled'
          });
          fetchLeads(); // refresh
        } else if (data.paymentStatus === 'partially_paid') {
          setModalMessage({ type: 'info', text: 'Lead has made a partial payment! Check Razorpay for amount.' });
          setEditingLead({
            ...editingLead,
            paymentStatus: 'Partially Paid'
          });
          fetchLeads();
        } else {
          setModalMessage({ type: 'info', text: `Payment status is still: ${data.paymentStatus}` });
        }
      } else {
        setModalMessage({ type: 'error', text: data.error || 'Failed to verify payment' });
      }
    } catch (error) {
      console.error(error);
      setModalMessage({ type: 'error', text: 'Error verifying payment' });
    } finally {
      setVerifyLoading(false);
    }
  };

  const getBaseCoursePrice = (lead: Lead) => {
    const isDSA = lead.courseId === 'dsa-python' || (lead.courseName && lead.courseName.toLowerCase().includes('dsa'));
    return isDSA ? 1999 : 65000;
  };

  const openPaymentModal = (lead: Lead, defaultTab: 'manual' | 'link' = 'manual') => {
    const base = getBaseCoursePrice(lead);
    setPaymentLead(lead);
    setPaymentActionTab(defaultTab);
    setOriginalPrice(base);
    setDiscountType('percentage');
    setDiscountValue(0);
    setDiscountReason('');
    setCustomFinalAmount(base);
    setPaymentMode('UPI');
    setPaymentRefId('');
    setPaymentNotes('');
    setSendReceiptEmail(true);
    setAutoEnrollOnPayment(true);
    setSelectedPaymentBatch(lead.batchName || '');
    setPaymentSuccessData(null);
    setCopiedLink(false);
    setIsPaymentModalOpen(true);
  };

  const applyDiscountPreset = (type: 'percentage' | 'flat', val: number, reason: string) => {
    setDiscountType(type);
    setDiscountValue(val);
    setDiscountReason(reason);

    let calculated = originalPrice;
    if (type === 'percentage') {
      const discount = Math.round((originalPrice * val) / 100);
      calculated = Math.max(0, originalPrice - discount);
    } else {
      calculated = Math.max(0, originalPrice - val);
    }
    setCustomFinalAmount(calculated);
  };

  const handleDiscountChange = (type: 'percentage' | 'flat', val: number) => {
    setDiscountType(type);
    setDiscountValue(val);

    let calculated = originalPrice;
    if (type === 'percentage') {
      const discount = Math.round((originalPrice * val) / 100);
      calculated = Math.max(0, originalPrice - discount);
    } else {
      calculated = Math.max(0, originalPrice - val);
    }
    setCustomFinalAmount(calculated);
  };

  const handleRecordManualPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentLead) return;

    try {
      setPaymentSubmitting(true);
      const res = await fetch('/api/admin/razorpay/record-manual-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: paymentLead.id,
          originalAmount: originalPrice,
          discountType,
          discountValue,
          discountReason,
          finalAmount: customFinalAmount,
          paymentMode,
          referenceId: paymentRefId,
          notes: paymentNotes,
          sendReceipt: sendReceiptEmail,
          autoEnroll: autoEnrollOnPayment,
          batchName: selectedPaymentBatch,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setPaymentSuccessData({
          receiptNo: data.receiptNumber,
          finalAmount: data.finalAmount,
          message: 'Payment captured successfully! Admission receipt issued.'
        });
        
        // Update local state leads
        setLeads(prev => prev.map(l => {
          if (l.id === paymentLead.id) {
            return {
              ...l,
              paymentStatus: 'Paid',
              paymentAmount: customFinalAmount,
              paymentMethod: `Manual (${paymentMode})`,
              status: autoEnrollOnPayment ? 'enrolled' : l.status,
              batchName: selectedPaymentBatch || l.batchName,
            };
          }
          return l;
        }));

        if (editingLead && editingLead.id === paymentLead.id) {
          setEditingLead({
            ...editingLead,
            paymentStatus: 'Paid',
            status: autoEnrollOnPayment ? 'enrolled' : editingLead.status,
            batchName: selectedPaymentBatch || editingLead.batchName,
          });
        }
      } else {
        alert(data.error || 'Failed to capture manual payment');
      }
    } catch (err: any) {
      console.error(err);
      alert('Error recording payment: ' + (err.message || 'Network error'));
    } finally {
      setPaymentSubmitting(false);
    }
  };

  const handleGenerateCustomPaymentLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentLead) return;

    try {
      setPaymentSubmitting(true);
      const res = await fetch('/api/admin/razorpay/create-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: paymentLead.id,
          customAmount: customFinalAmount,
          discountType,
          discountValue,
          discountReason,
          customDescription: discountReason 
            ? `Tuition for ${paymentLead.courseName || 'Academy Program'} (${discountReason})` 
            : undefined,
        }),
      });

      const data = await res.json();
      if (data.success && data.paymentLink) {
        setPaymentSuccessData({
          finalAmount: customFinalAmount,
          paymentLink: data.paymentLink,
          message: 'Custom discounted payment link created & emailed successfully!'
        });

        setLeads(prev => prev.map(l => {
          if (l.id === paymentLead.id) {
            return {
              ...l,
              paymentStatus: 'Link Sent',
              paymentLink: data.paymentLink,
              status: 'contacted'
            };
          }
          return l;
        }));

        if (editingLead && editingLead.id === paymentLead.id) {
          setEditingLead({
            ...editingLead,
            paymentStatus: 'Link Sent',
            paymentLink: data.paymentLink,
            status: 'contacted'
          });
        }
      } else if (data.message === 'Payment link already generated') {
        setPaymentSuccessData({
          paymentLink: data.paymentLink,
          message: 'A payment link was already created for this lead.'
        });
      } else {
        alert(data.error || 'Failed to generate custom payment link');
      }
    } catch (err: any) {
      console.error(err);
      alert('Error generating payment link: ' + (err.message || 'Network error'));
    } finally {
      setPaymentSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);
  const currentLeads = filteredLeads.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="p-4 sm:p-8 space-y-6">
      {/* Header */}
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Users size={22} className="text-blue-600" />
            <span>Candidate CRM & Leads Pipeline</span>
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Vet Python and Statistics prerequisites, assign approved candidates to cohorts, and issue Razorpay payment links.
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-xs self-start sm:self-auto"
        >
          <span>Export Pipeline CSV</span>
        </button>
      </div>

      {/* Stats KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-6">
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-slate-500 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider">Total Leads</p>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">{leads.length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-blue-600 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider">New Inbound</p>
          <p className="text-xl sm:text-2xl font-extrabold text-blue-600 mt-1">{leads.filter((l) => l.status === 'new').length}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-purple-600 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider">Qualified</p>
          <p className="text-xl sm:text-2xl font-extrabold text-purple-600 mt-1">
            {leads.filter((l) => l.status === 'qualified').length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-emerald-600 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider">Enrolled</p>
          <p className="text-xl sm:text-2xl font-extrabold text-emerald-600 mt-1">
            {leads.filter((l) => l.status === 'enrolled').length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-rose-600 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider">Abandoned</p>
          <p className="text-xl sm:text-2xl font-extrabold text-rose-600 mt-1">
            {leads.filter((l) => l.status === 'abandoned').length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-slate-600 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider">Not Interested</p>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-700 mt-1">
            {leads.filter((l) => l.status === 'not_interested' || l.status === 'not interested').length}
          </p>
        </div>
      </div>

      {/* Filters Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 mb-6 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-slate-700 text-xs font-bold uppercase font-mono tracking-wider mb-1.5">Search Candidate</label>
            <input
              type="text"
              placeholder="Search by name, email, phone, college..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50/70 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-xs sm:text-sm font-medium"
            />
          </div>
          <div>
            <label className="block text-slate-700 text-xs font-bold uppercase font-mono tracking-wider mb-1.5">Filter Pipeline Stage</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-slate-50/70 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-xs sm:text-sm font-medium cursor-pointer"
            >
              <option value="all">All Statuses ({leads.length})</option>
              <option value="new">New ({leads.filter(l => l.status === 'new').length})</option>
              <option value="contacted">Contacted ({leads.filter(l => l.status === 'contacted').length})</option>
              <option value="qualified">Qualified ({leads.filter(l => l.status === 'qualified').length})</option>
              <option value="abandoned">Abandoned (Partial) ({leads.filter(l => l.status === 'abandoned').length})</option>
              <option value="not_interested">Not Interested ({leads.filter(l => l.status === 'not_interested' || l.status === 'not interested').length})</option>
              <option value="enrolled">Enrolled ({leads.filter(l => l.status === 'enrolled').length})</option>
            </select>
          </div>
          <div>
            <label className="block text-slate-700 text-xs font-bold uppercase font-mono tracking-wider mb-1.5">Course / Track Filter</label>
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="w-full bg-slate-50/70 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 text-xs sm:text-sm font-medium cursor-pointer"
            >
              <option value="all">All Programs ({leads.length})</option>
              <option value="dsa">DSA with Python ({leads.filter(l => l.courseId === 'dsa-python' || (l.courseName && l.courseName.toLowerCase().includes('dsa'))).length})</option>
              <option value="genai">🚀 Gen AI Bootcamp ({leads.filter(l => l.courseId === 'gen-ai-bootcamp' || (l.courseName && (l.courseName.toLowerCase().includes('gen') || l.courseName.toLowerCase().includes('llm') || l.courseName.toLowerCase().includes('agent')))).length})</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedLeadIds.length > 0 && (
        <div className="bg-blue-50/80 border border-blue-200 rounded-xl p-4 mb-6 shadow-xs flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="text-xs sm:text-sm font-bold text-blue-900 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-mono text-xs flex items-center justify-center">
              {selectedLeadIds.length}
            </span>
            <span>candidates selected</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <select
              value={bulkCohortId}
              onChange={(e) => setBulkCohortId(e.target.value)}
              className="bg-white border border-slate-300 text-slate-900 px-3 py-1.5 rounded-lg focus:outline-none focus:border-blue-600 text-xs font-semibold flex-1 sm:flex-initial"
            >
              <option value="">Select Target Cohort...</option>
              {batches.map(b => (
                <option key={b.id} value={b.name}>{b.name}</option>
              ))}
            </select>
            <button
              onClick={handleBulkAssignCohort}
              className="bg-blue-600 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors shadow-xs"
            >
              Assign to Cohort
            </button>
            <button
              onClick={handleBulkDelete}
              className="bg-red-600 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold hover:bg-red-700 transition-colors shadow-xs"
            >
              Delete
            </button>
          </div>
        </div>
      )}

      {/* Leads Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-500 font-mono text-[10px] uppercase tracking-wider">
                <th className="py-3.5 px-4 w-12 text-center">
                  <input type="checkbox" onChange={handleSelectAll} checked={currentLeads.length > 0 && currentLeads.every(l => selectedLeadIds.includes(l.id))} className="w-4 h-4 rounded border-slate-300 text-blue-600 cursor-pointer" />
                </th>
                <th className="py-3.5 px-4 font-bold">Applicant Details</th>
                <th className="py-3.5 px-4 font-bold">Prerequisite Vet</th>
                <th className="py-3.5 px-4 font-bold">Pipeline Stage</th>
                <th className="py-3.5 px-4 font-bold">Cohort & Billing</th>
                <th className="py-3.5 px-4 font-bold">Timestamp</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentLeads.length > 0 ? (
                currentLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-[var(--line)] hover:bg-[var(--surface-2)] transition-colors">
                    <td className="py-4 px-6">
                      <input type="checkbox" checked={selectedLeadIds.includes(lead.id)} onChange={() => handleSelectLead(lead.id)} className="w-4 h-4 cursor-pointer" />
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[var(--text)] text-sm">{lead.firstName} {lead.lastName}</span>
                        {(lead.courseId === 'gen-ai-bootcamp' || (lead.courseName && (lead.courseName.toLowerCase().includes('gen') || lead.courseName.toLowerCase().includes('llm') || lead.courseName.toLowerCase().includes('agent')))) ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-100 border border-purple-300 text-purple-900 text-[10px] font-extrabold uppercase tracking-wide">
                            <Bot className="w-3 h-3 text-purple-700" />
                            Gen AI
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-bold">
                            DSA
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[var(--muted)] font-mono">{lead.email}</div>
                      <div className="text-xs text-slate-600 font-mono mt-0.5">{lead.phone}</div>
                      {lead.courseName && (
                        <div className="text-[11px] font-semibold text-slate-600 truncate max-w-xs mt-0.5">
                          📚 {lead.courseName}
                        </div>
                      )}
                      {(lead.college || lead.company || lead.city) && (
                        <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 flex-wrap">
                          {lead.college && <span className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[10px] font-medium truncate max-w-[150px]">{lead.college}</span>}
                          {lead.company && <span className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-[10px] font-medium truncate max-w-[120px]">{lead.company}</span>}
                          {lead.city && <span className="text-slate-400 text-[10px]">📍 {lead.city}</span>}
                        </div>
                      )}
                      {(lead.source || lead.utm_source || lead.utm_campaign) && (
                        <div className="text-[10px] text-slate-600 mt-1 flex items-center gap-1 flex-wrap">
                          <span className="font-mono bg-purple-50 text-purple-700 border border-purple-200 px-1.5 py-0.5 rounded font-bold">
                            🎯 {lead.utm_source || lead.source || 'direct'}
                          </span>
                          {lead.utm_campaign && (
                            <span className="font-mono bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded">
                              ad: {lead.utm_campaign}
                            </span>
                          )}
                        </div>
                      )}
                      {(lead.comments || lead.notes) && (
                        <div className="mt-1.5 p-1.5 bg-amber-50/80 border border-amber-200/80 rounded-md text-[11px] text-amber-900 max-w-xs line-clamp-2">
                          <span className="font-bold uppercase text-[9px] text-amber-700 mr-1">💬 Note:</span>
                          {lead.comments || lead.notes}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6 text-sm">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[var(--muted)] w-16">Python:</span>
                        <span className={`font-semibold ${lead.pythonBase?.toLowerCase() === 'yes' ? 'text-green-600' : 'text-amber-600'}`}>
                          {lead.pythonBase ? lead.pythonBase.toUpperCase() : 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[var(--muted)] w-16">Stats:</span>
                        <span className={`font-semibold ${lead.statisticsBase?.toLowerCase() === 'yes' ? 'text-green-600' : 'text-amber-600'}`}>
                          {lead.statisticsBase ? lead.statisticsBase.toUpperCase() : 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[var(--muted)] w-16">Status:</span>
                        <span className="font-semibold text-[var(--text)] capitalize">
                          {lead.professionStatus || 'N/A'}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold border-0 cursor-pointer ${
                          lead.status === 'new'
                            ? 'bg-blue-100 text-blue-800'
                            : lead.status === 'contacted'
                            ? 'bg-yellow-100 text-yellow-800'
                            : lead.status === 'qualified'
                            ? 'bg-purple-100 text-purple-800'
                            : lead.status === 'abandoned'
                            ? 'bg-red-100 text-red-800'
                            : lead.status === 'not_interested' || lead.status === 'not interested'
                            ? 'bg-slate-200 text-slate-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="abandoned">Abandoned</option>
                        <option value="not_interested">Not Interested</option>
                        <option value="enrolled">Enrolled</option>
                      </select>
                    </td>
                    <td className="py-4 px-6 text-xs text-[var(--text-mid)] space-y-1">
                      <div>Batch: <span className="font-semibold text-[var(--text)]">{lead.batchName || 'N/A'}</span></div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        Payment: 
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full font-bold text-[10px] ${
                          lead.paymentStatus === 'Paid' 
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                            : lead.paymentStatus === 'Link Sent'
                            ? 'bg-blue-100 text-blue-800 border border-blue-300'
                            : 'bg-rose-100 text-rose-800 border border-rose-300'
                        }`}>
                          {lead.paymentStatus === 'Paid' && <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600 inline" />}
                          {lead.paymentStatus || 'Unpaid'}
                        </span>
                        {lead.paymentAmount && lead.paymentStatus === 'Paid' && (
                          <span className="font-mono text-[10px] font-bold text-emerald-700">₹{lead.paymentAmount.toLocaleString('en-IN')}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-[var(--muted)] text-sm">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openPaymentModal(lead, 'manual')}
                          className="px-2 py-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg text-xs font-bold shadow-xs hover:shadow-md flex items-center gap-1 transition-all"
                          title="Capture Payment & Issue Receipt"
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          <span className="hidden xl:inline">Capture</span>
                        </button>
                        <button
                          onClick={() => handleWhatsApp(lead)}
                          disabled={whatsappSending === lead.id}
                          className="text-green-600 hover:text-green-500 disabled:opacity-50 transition-colors p-1.5 hover:bg-green-50 rounded-lg animate-none"
                          title="Send WhatsApp Message"
                        >
                          <MessageCircle className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => {
                            setEditingLead(lead);
                            setIsEditModalOpen(true);
                          }}
                          className="text-[var(--gold)] hover:text-blue-500 transition-colors p-1.5 hover:bg-[var(--gold-soft)] rounded-lg"
                          title="Vet Application & Edit"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(lead.id)}
                          className="text-red-600 hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded-lg"
                          title="Delete lead"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-8 px-6 text-center text-[var(--muted)]">
                    {loading ? 'Loading applications...' : 'No applications found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* High-Performance Proactive Pagination Bar */}
      {filteredLeads.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-xs">
          {/* Left: Range and Total Counts */}
          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600 font-medium">
            <span>
              Showing <strong className="text-slate-900 font-bold font-mono">{filteredLeads.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}</strong> to{' '}
              <strong className="text-slate-900 font-bold font-mono">{Math.min(currentPage * itemsPerPage, filteredLeads.length)}</strong> of{' '}
              <strong className="text-slate-900 font-bold font-mono">{filteredLeads.length}</strong> candidates
            </span>
            <div className="hidden md:flex items-center gap-1.5 pl-3 border-l border-slate-200">
              <span className="text-[11px] uppercase tracking-wider text-slate-600 font-bold">Per page:</span>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-slate-50 border border-slate-200 text-slate-800 rounded px-2 py-1 text-xs font-semibold focus:outline-none focus:border-blue-600 cursor-pointer"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
          </div>

          {/* Right: Page Navigation Buttons */}
          <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap justify-center">
            {/* First Page */}
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(1)}
              className="p-1.5 sm:px-2.5 sm:py-1.5 border border-slate-200 rounded-lg disabled:opacity-40 hover:bg-slate-50 transition-colors text-slate-700 font-semibold text-xs flex items-center gap-1"
              title="First Page"
            >
              <ChevronsLeft className="w-4 h-4" />
              <span className="hidden lg:inline text-[11px]">First</span>
            </button>

            {/* Previous Page */}
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="p-1.5 sm:px-3 sm:py-1.5 border border-slate-200 rounded-lg disabled:opacity-40 hover:bg-slate-50 transition-colors text-slate-700 font-semibold text-xs flex items-center gap-1"
              title="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline text-xs">Prev</span>
            </button>

            {/* Numeric Page Buttons with Smart Ellipsis */}
            <div className="flex items-center gap-1">
              {(() => {
                const pages: (number | string)[] = [];
                const maxButtons = 5;

                if (totalPages <= maxButtons) {
                  for (let i = 1; i <= totalPages; i++) pages.push(i);
                } else {
                  pages.push(1);
                  let start = Math.max(2, currentPage - 1);
                  let end = Math.min(totalPages - 1, currentPage + 1);

                  if (currentPage <= 3) {
                    start = 2;
                    end = 4;
                  } else if (currentPage >= totalPages - 2) {
                    start = totalPages - 3;
                    end = totalPages - 1;
                  }

                  if (start > 2) pages.push('...');
                  for (let i = start; i <= end; i++) pages.push(i);
                  if (end < totalPages - 1) pages.push('...');
                  pages.push(totalPages);
                }

                return pages.map((page, idx) => {
                  if (typeof page === 'string') {
                    return (
                      <span key={`dots-${idx}`} className="px-1 text-slate-400 font-bold text-xs select-none">
                        •••
                      </span>
                    );
                  }

                  const isActive = currentPage === page;
                  return (
                    <button
                      key={`page-${page}`}
                      onClick={() => setCurrentPage(page)}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-xs font-bold transition-all flex items-center justify-center ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-xs font-mono'
                          : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {page}
                    </button>
                  );
                });
              })()}
            </div>

            {/* Next Page */}
            <button
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="p-1.5 sm:px-3 sm:py-1.5 border border-slate-200 rounded-lg disabled:opacity-40 hover:bg-slate-50 transition-colors text-slate-700 font-semibold text-xs flex items-center gap-1"
              title="Next Page"
            >
              <span className="hidden sm:inline text-xs">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Last Page */}
            <button
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(totalPages)}
              className="p-1.5 sm:px-2.5 sm:py-1.5 border border-slate-200 rounded-lg disabled:opacity-40 hover:bg-slate-50 transition-colors text-slate-700 font-semibold text-xs flex items-center gap-1"
              title="Last Page"
            >
              <span className="hidden lg:inline text-[11px]">Last</span>
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Edit/Vet Application Modal */}
      {isEditModalOpen && editingLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl w-full max-w-2xl my-8 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-[var(--line)] flex items-center justify-between bg-[var(--surface-2)] rounded-t-2xl">
              <div>
                <h3 className="text-xl font-extrabold text-[var(--text)]">Application Review</h3>
                <p className="text-sm text-[var(--muted)] mt-1">{editingLead.firstName} {editingLead.lastName} - {editingLead.courseName}</p>
              </div>
              <button 
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditingLead(null);
                }}
                className="text-[var(--muted)] hover:text-[var(--text-mid)] transition-colors font-bold text-lg"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleSaveEnrollment} className="p-6 space-y-6">
              {modalMessage && (
                <div className={`p-4 rounded-lg flex items-start gap-3 ${modalMessage.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : modalMessage.type === 'error' ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-blue-50 text-blue-800 border border-blue-200'}`}>
                  {modalMessage.type === 'success' ? <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" /> : modalMessage.type === 'error' ? <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" /> : <div className="w-5 h-5 flex items-center justify-center bg-blue-200 rounded-full flex-shrink-0 mt-0.5 text-blue-700 font-bold text-xs">i</div>}
                  <p className="text-sm font-medium">{modalMessage.text}</p>
                </div>
              )}
              
              {/* Applicant Data - Fully Editable */}
              <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Candidate Profile & Academic Prerequisites</h4>
                    <p className="text-[11px] text-slate-500">All fields are editable for corrections and admin adjustments.</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-100 text-blue-700">
                    Live Editable
                  </span>
                </div>

                {/* Name & Contact Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">First Name</label>
                    <input
                      type="text"
                      value={editingLead.firstName || ''}
                      onChange={(e) => setEditingLead({ ...editingLead, firstName: e.target.value })}
                      className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Last Name</label>
                    <input
                      type="text"
                      value={editingLead.lastName || ''}
                      onChange={(e) => setEditingLead({ ...editingLead, lastName: e.target.value })}
                      className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={editingLead.email || ''}
                      onChange={(e) => setEditingLead({ ...editingLead, email: e.target.value })}
                      className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={editingLead.phone || ''}
                      onChange={(e) => setEditingLead({ ...editingLead, phone: e.target.value })}
                      className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Course Program</label>
                  <input
                    type="text"
                    value={editingLead.courseName || ''}
                    onChange={(e) => setEditingLead({ ...editingLead, courseName: e.target.value })}
                    className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>

                {/* Prerequisite & Status Selects */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 border-t border-slate-200/80">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Python Foundation</label>
                    <select
                      value={editingLead.pythonBase?.toLowerCase() === 'yes' ? 'yes' : 'no'}
                      onChange={(e) => setEditingLead({ ...editingLead, pythonBase: e.target.value })}
                      className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                    >
                      <option value="yes">YES (Comfortable)</option>
                      <option value="no">NO (Needs prep)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Statistics Foundation</label>
                    <select
                      value={editingLead.statisticsBase?.toLowerCase() === 'yes' ? 'yes' : 'no'}
                      onChange={(e) => setEditingLead({ ...editingLead, statisticsBase: e.target.value })}
                      className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                    >
                      <option value="yes">YES (Comfortable)</option>
                      <option value="no">NO (Needs prep)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Current Status</label>
                    <select
                      value={editingLead.professionStatus || 'student'}
                      onChange={(e) => setEditingLead({ ...editingLead, professionStatus: e.target.value })}
                      className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600 capitalize"
                    >
                      <option value="student">Student</option>
                      <option value="professional">Working Professional</option>
                      <option value="entrepreneur">Entrepreneur</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Comprehensive Educational & Professional Profile (All Editable) */}
                <div className="pt-2 border-t border-slate-200/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700">Educational & Location Information</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">College / University</label>
                      <input
                        type="text"
                        value={editingLead.college || ''}
                        onChange={(e) => setEditingLead({ ...editingLead, college: e.target.value })}
                        placeholder="e.g. B R Harne College, IIT, NIT..."
                        className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Branch / Degree</label>
                      <input
                        type="text"
                        value={editingLead.branch || ''}
                        onChange={(e) => setEditingLead({ ...editingLead, branch: e.target.value })}
                        placeholder="e.g. Information Technology, CS..."
                        className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Graduation Year</label>
                      <input
                        type="text"
                        value={editingLead.gradYear || ''}
                        onChange={(e) => setEditingLead({ ...editingLead, gradYear: e.target.value })}
                        placeholder="e.g. 2026, 2027, 2028..."
                        className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Current Company / Org</label>
                      <input
                        type="text"
                        value={editingLead.company || ''}
                        onChange={(e) => setEditingLead({ ...editingLead, company: e.target.value })}
                        placeholder="e.g. TCS, Infosys, Startup..."
                        className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Job Designation / Role</label>
                      <input
                        type="text"
                        value={editingLead.position || ''}
                        onChange={(e) => setEditingLead({ ...editingLead, position: e.target.value })}
                        placeholder="e.g. SDE-1, Intern, Analyst..."
                        className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">City / Location</label>
                      <input
                        type="text"
                        value={editingLead.city || ''}
                        onChange={(e) => setEditingLead({ ...editingLead, city: e.target.value })}
                        placeholder="e.g. Mumbai, Bengaluru, Pune..."
                        className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Additional Candidate Context / Other Details</label>
                    <input
                      type="text"
                      value={editingLead.otherDetails || ''}
                      onChange={(e) => setEditingLead({ ...editingLead, otherDetails: e.target.value })}
                      placeholder="e.g. 2 yrs exp, preparing for FAANG, referral info, etc."
                      className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                {/* Profiles & Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-200/80">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">GitHub Profile URL / Handle</label>
                    <input
                      type="text"
                      value={editingLead.github || ''}
                      onChange={(e) => setEditingLead({ ...editingLead, github: e.target.value })}
                      placeholder="e.g. https://github.com/username or N/A"
                      className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">LinkedIn Profile URL</label>
                    <input
                      type="text"
                      value={editingLead.linkedin || ''}
                      onChange={(e) => setEditingLead({ ...editingLead, linkedin: e.target.value })}
                      placeholder="e.g. https://linkedin.com/in/username or N/A"
                      className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                {/* Coding Experience */}
                <div className="pt-2 border-t border-slate-200/80">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Coding Experience Details</label>
                  <textarea
                    value={editingLead.codingExperience || ''}
                    onChange={(e) => setEditingLead({ ...editingLead, codingExperience: e.target.value })}
                    placeholder="Candidate's coding experience, projects, or background..."
                    rows={2}
                    className="w-full bg-white border border-slate-200 text-slate-900 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              {/* Status and Batch Pipeline Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Application Status</label>
                  <select 
                    value={editingLead.status}
                    onChange={(e) => setEditingLead({ ...editingLead, status: e.target.value })}
                    className="w-full bg-white border border-slate-300 text-slate-900 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-blue-600"
                  >
                    <option value="new">New / Pending Review</option>
                    <option value="contacted">Contacted (Emailed Link)</option>
                    <option value="qualified">Qualified</option>
                    <option value="abandoned">Abandoned (Partial)</option>
                    <option value="not_interested">Not Interested</option>
                    <option value="enrolled">Enrolled & Paid</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Payment Status</label>
                  <select 
                    value={editingLead.paymentStatus || 'Unpaid'}
                    onChange={(e) => setEditingLead({ ...editingLead, paymentStatus: e.target.value as 'Paid' | 'Unpaid' })}
                    className="w-full bg-white border border-slate-300 text-slate-900 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-blue-600"
                  >
                    <option value="Unpaid">Unpaid</option>
                    <option value="Link Sent">Link Sent</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Assign to Cohort</label>
                <select 
                  value={editingLead.batchName || ''}
                  onChange={(e) => setEditingLead({ ...editingLead, batchName: e.target.value })}
                  className="w-full bg-white border border-slate-300 text-slate-900 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-blue-600"
                >
                  <option value="">No Batch Assigned</option>
                  {batches.map((batch) => {
                    const count = getBatchCount(batch.name);
                    return (
                      <option key={batch.id} value={batch.name}>
                        {batch.name} ({count} / {batch.maxCapacity} students)
                      </option>
                    );
                  })}
                </select>

                {/* Batch Count Warnings / Guidance */}
                {editingLead.batchName && editingLead.status === 'enrolled' && (() => {
                  const selectedBatch = batches.find(b => b.name === editingLead.batchName);
                  if (!selectedBatch) return null;

                  const count = getBatchCount(editingLead.batchName) + (editingLead.batchName === leads.find(l => l.id === editingLead.id)?.batchName ? 0 : 1);
                  
                  if (count > selectedBatch.maxCapacity) {
                    return (
                      <div className="mt-2 p-2.5 bg-red-50 border border-red-200 text-red-800 rounded-lg flex items-start gap-2 text-xs font-semibold">
                        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-600" />
                        <span>Warning: This batch will exceed its max capacity ({count}/{selectedBatch.maxCapacity}). Please select another batch.</span>
                      </div>
                    );
                  }
                  if (count < 10) {
                    return (
                      <div className="mt-2 p-2.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg flex items-start gap-2 text-xs font-semibold">
                        <Users className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-600" />
                        <span>Notice: This batch is currently below the minimum capacity of 10 students ({count}/{selectedBatch.maxCapacity}).</span>
                      </div>
                    );
                  }
                  return (
                    <div className="mt-2 p-2.5 bg-green-50 border border-green-200 text-green-800 rounded-lg flex items-start gap-2 text-xs font-semibold">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-600" />
                      <span>Capacity looks good! Batch has {count}/{selectedBatch.maxCapacity} students.</span>
                    </div>
                  );
                })()}
              </div>

              {/* Administrative Notes & Team Comments */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Administrative Notes</label>
                  <textarea 
                    value={editingLead.notes || ''}
                    onChange={(e) => setEditingLead({ ...editingLead, notes: e.target.value })}
                    placeholder="E.g., application vetted, sent payment link, pending response..."
                    rows={3}
                    className="w-full bg-white border border-slate-300 text-slate-900 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Internal Comments & Follow-up Log</label>
                  <textarea 
                    value={editingLead.comments || ''}
                    onChange={(e) => setEditingLead({ ...editingLead, comments: e.target.value })}
                    placeholder="Add team remarks, reason for not interested, call logs, callback time..."
                    rows={3}
                    className="w-full bg-white border border-slate-300 text-slate-900 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleWhatsApp(editingLead)}
                    disabled={whatsappSending === editingLead.id}
                    className="px-3.5 sm:px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-1.5 sm:gap-2 flex-1 sm:flex-initial justify-center"
                    title="Send WhatsApp Onboarding / Syllabus Message"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Candidate</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openPaymentModal(editingLead, 'manual')}
                    className="px-3.5 sm:px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-1.5 sm:gap-2 flex-1 sm:flex-initial justify-center"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Capture Payment / Discount</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openPaymentModal(editingLead, 'link')}
                    disabled={editingLead.paymentStatus === 'Paid'}
                    className="px-3.5 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50 flex items-center gap-1.5 sm:gap-2 flex-1 sm:flex-initial justify-center"
                  >
                    💳 Custom Payment Link
                  </button>
                  {editingLead.paymentLinkId && editingLead.paymentStatus !== 'Paid' && (
                    <button
                      type="button"
                      onClick={handleVerifyPayment}
                      disabled={verifyLoading}
                      className="px-3.5 sm:px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50 flex items-center gap-1.5 sm:gap-2 flex-1 sm:flex-initial justify-center"
                    >
                      {verifyLoading ? 'Verifying...' : '🔄 Verify Payment'}
                    </button>
                  )}
                </div>
                <div className="flex gap-2 sm:gap-3 justify-end">
                  <button 
                    type="button"
                    onClick={() => {
                      setIsEditModalOpen(false);
                      setEditingLead(null);
                    }}
                    className="px-3.5 sm:px-4 py-2 border border-[var(--line-strong)] text-[var(--text-mid)] rounded-lg text-xs sm:text-sm font-semibold hover:bg-[var(--surface-2)] transition-colors flex-1 sm:flex-initial text-center"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={saveLoading}
                    className="px-3.5 sm:px-4 py-2 bg-[var(--gold)] text-[#1A1305] hover:bg-[var(--gold-deep)] text-white rounded-lg text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50 flex-1 sm:flex-initial text-center"
                  >
                    {saveLoading ? 'Saving...' : 'Save Decision'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Eye-Catching Manual Payment Capture & Discount Modal */}
      {isPaymentModalOpen && paymentLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#111827] via-[#0d131f] to-[#080c14] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-6">
            
            {/* Ambient Top Glow */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-teal-400"></div>

            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-800 flex items-start justify-between bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-inner">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 font-mono">Financial Terminal</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-800/80 text-emerald-300 font-semibold">Live Capture</span>
                  </div>
                  <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2 mt-0.5">
                    Capture Payment & Grant Discount
                  </h3>
                  <p className="text-xs text-slate-400">
                    Candidate: <strong className="text-slate-200">{paymentLead.firstName} {paymentLead.lastName}</strong> ({paymentLead.email})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsPaymentModalOpen(false);
                  setPaymentLead(null);
                  setPaymentSuccessData(null);
                }}
                className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800/60 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Success State Overlay if Completed */}
            {paymentSuccessData ? (
              <div className="p-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10 animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-white">Transaction Success!</h4>
                  <p className="text-sm text-slate-300 mt-1">{paymentSuccessData.message}</p>
                </div>

                {paymentSuccessData.receiptNo && (
                  <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl max-w-md mx-auto text-left space-y-2 font-mono text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Receipt Number:</span>
                      <strong className="text-amber-400">{paymentSuccessData.receiptNo}</strong>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Captured Amount:</span>
                      <strong className="text-emerald-400 text-sm">₹{paymentSuccessData.finalAmount?.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Email Delivery:</span>
                      <span className="text-blue-400 font-sans">Official Receipt Dispatched ✓</span>
                    </div>
                  </div>
                )}

                {paymentSuccessData.paymentLink && (
                  <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl max-w-md mx-auto text-left space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Generated Payment Link:</span>
                    <div className="flex items-center gap-2">
                      <input 
                        type="text" 
                        readOnly 
                        value={paymentSuccessData.paymentLink} 
                        className="w-full bg-slate-950 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-mono select-all"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(paymentSuccessData.paymentLink || '');
                          setCopiedLink(true);
                          setTimeout(() => setCopiedLink(false), 2000);
                        }}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1 flex-shrink-0"
                      >
                        {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedLink ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-4 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPaymentModalOpen(false);
                      setPaymentLead(null);
                      setPaymentSuccessData(null);
                      fetchLeads();
                    }}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-emerald-600/20 transition-all"
                  >
                    Done & Return to Leads
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={paymentActionTab === 'manual' ? handleRecordManualPayment : handleGenerateCustomPaymentLink} className="p-5 sm:p-6 space-y-5">
                
                {/* Method Switcher Tabs */}
                <div className="grid grid-cols-2 p-1 bg-slate-950 border border-slate-800 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setPaymentActionTab('manual')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      paymentActionTab === 'manual' 
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Direct Manual Capture</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentActionTab('link')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      paymentActionTab === 'link' 
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Discounted Payment Link</span>
                  </button>
                </div>

                {/* Course Details & Base Pricing Ribbon */}
                <div className="p-3.5 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Enrolling Program</span>
                    <span className="text-sm font-bold text-white line-clamp-1">
                      {paymentLead.courseName || '4-Week Live DSA with Python Cohort'}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Standard Tuition</span>
                    <span className="text-sm font-mono font-bold text-slate-300 line-through">
                      ₹{originalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Quick Discount Presets */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Catchy Discount Presets</span>
                    </label>
                    <span className="text-[10px] text-slate-400">Click to auto-apply instant offer</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => applyDiscountPreset('percentage', 10, 'Early Bird Special (10% Off)')}
                      className="px-2.5 py-2 bg-slate-900 hover:bg-amber-950/40 border border-slate-800 hover:border-amber-500/50 rounded-xl text-left transition-all group"
                    >
                      <span className="text-xs font-black text-amber-300 block group-hover:scale-105 transition-transform">10% OFF</span>
                      <span className="text-[10px] text-slate-400 block truncate">Early Bird</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => applyDiscountPreset('percentage', 20, 'Merit & Fast-Track Scholarship (20% Off)')}
                      className="px-2.5 py-2 bg-slate-900 hover:bg-emerald-950/40 border border-slate-800 hover:border-emerald-500/50 rounded-xl text-left transition-all group"
                    >
                      <span className="text-xs font-black text-emerald-400 block group-hover:scale-105 transition-transform">20% SCHOLARSHIP</span>
                      <span className="text-[10px] text-slate-400 block truncate">Merit Waiver</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => applyDiscountPreset('percentage', 50, 'Exclusive Academic Fellowship (50% Off)')}
                      className="px-2.5 py-2 bg-slate-900 hover:bg-purple-950/40 border border-slate-800 hover:border-purple-500/50 rounded-xl text-left transition-all group"
                    >
                      <span className="text-xs font-black text-purple-400 block group-hover:scale-105 transition-transform">50% FELLOWSHIP</span>
                      <span className="text-[10px] text-slate-400 block truncate">Half Tuition</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => applyDiscountPreset('percentage', 100, 'Full 100% Merit Waiver (Complimentary)')}
                      className="px-2.5 py-2 bg-slate-900 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-500/50 rounded-xl text-left transition-all group"
                    >
                      <span className="text-xs font-black text-rose-400 block group-hover:scale-105 transition-transform">100% FREE</span>
                      <span className="text-[10px] text-slate-400 block truncate">Full Grant</span>
                    </button>
                  </div>
                </div>

                {/* Custom Discount Configuration Form */}
                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Discount Mode</label>
                      <div className="grid grid-cols-2 p-1 bg-slate-900 border border-slate-700/80 rounded-lg">
                        <button
                          type="button"
                          onClick={() => handleDiscountChange('percentage', discountValue)}
                          className={`py-1 text-xs font-bold rounded ${discountType === 'percentage' ? 'bg-amber-500 text-black' : 'text-slate-400'}`}
                        >
                          Percentage (%)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDiscountChange('flat', discountValue)}
                          className={`py-1 text-xs font-bold rounded ${discountType === 'flat' ? 'bg-amber-500 text-black' : 'text-slate-400'}`}
                        >
                          Flat (₹)
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Discount Value {discountType === 'percentage' ? '(%)' : '(₹)'}
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          min="0"
                          max={discountType === 'percentage' ? 100 : originalPrice}
                          value={discountValue || ''}
                          onChange={(e) => handleDiscountChange(discountType, Number(e.target.value))}
                          placeholder={discountType === 'percentage' ? 'e.g. 25' : 'e.g. 5000'}
                          className="w-full bg-slate-900 border border-slate-700 text-white font-mono px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:border-amber-400"
                        />
                        <span className="absolute right-3 top-1.5 text-xs text-slate-500 font-bold">
                          {discountType === 'percentage' ? '%' : '₹'}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Final Net Amount (₹)
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          min="0"
                          value={customFinalAmount}
                          onChange={(e) => setCustomFinalAmount(Number(e.target.value))}
                          className="w-full bg-slate-900 border border-emerald-500/80 text-emerald-400 font-mono font-bold px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-400"
                        />
                        <span className="absolute right-3 top-1.5 text-xs text-emerald-500/70 font-bold">INR</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Privilege / Discount Reason (Appears on Student Receipt)
                    </label>
                    <input
                      type="text"
                      value={discountReason}
                      onChange={(e) => setDiscountReason(e.target.value)}
                      placeholder="e.g. Academic Excellence Scholarship, Festival Promo, Founder Referral..."
                      className="w-full bg-slate-900 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Final Price Highlight Badge */}
                <div className="p-4 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-teal-950/40 border border-emerald-500/30 rounded-xl flex items-center justify-between shadow-inner">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      <span>Grand Total To Capture</span>
                    </span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-2xl font-black text-white font-mono tracking-tight">
                        ₹{customFinalAmount.toLocaleString('en-IN')}
                      </span>
                      {originalPrice > customFinalAmount && (
                        <span className="text-xs text-emerald-400 font-bold">
                          (Save ₹{(originalPrice - customFinalAmount).toLocaleString('en-IN')})
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Status Target</span>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-500/40">
                      Paid & Enrolled
                    </span>
                  </div>
                </div>

                {/* Conditional Fields: Manual Capture Details */}
                {paymentActionTab === 'manual' ? (
                  <div className="space-y-3 pt-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          Payment Mode
                        </label>
                        <select
                          value={paymentMode}
                          onChange={(e) => setPaymentMode(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-slate-200 px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-emerald-400"
                        >
                          <option value="UPI">UPI (Google Pay / PhonePe / Paytm)</option>
                          <option value="Bank Transfer">Bank Transfer (NEFT / IMPS / RTGS)</option>
                          <option value="Direct Razorpay">Direct Razorpay / Card Offline</option>
                          <option value="Cash / Cheque">Cash / Physical Cheque</option>
                          <option value="Scholarship / Waiver">100% Sponsored / Scholarship</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          Transaction Ref / UTR / Cheque No.
                        </label>
                        <input
                          type="text"
                          value={paymentRefId}
                          onChange={(e) => setPaymentRefId(e.target.value)}
                          placeholder="e.g. UTR-3098234823 or BANK-REF"
                          className="w-full bg-slate-900 border border-slate-700 text-slate-200 px-3 py-2 rounded-lg text-xs font-mono focus:outline-none focus:border-emerald-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          Assign Batch
                        </label>
                        <select
                          value={selectedPaymentBatch}
                          onChange={(e) => setSelectedPaymentBatch(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-slate-200 px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-emerald-400"
                        >
                          <option value="">Keep current cohort</option>
                          {batches.map(b => (
                            <option key={b.id} value={b.name}>{b.name}</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col justify-end space-y-2">
                        <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                          <input
                            type="checkbox"
                            checked={sendReceiptEmail}
                            onChange={(e) => setSendReceiptEmail(e.target.checked)}
                            className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-900 border-slate-700"
                          />
                          <span>Email Official Admission Receipt to Student</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                          <input
                            type="checkbox"
                            checked={autoEnrollOnPayment}
                            onChange={(e) => setAutoEnrollOnPayment(e.target.checked)}
                            className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-900 border-slate-700"
                          />
                          <span>Automatically Mark Application as Enrolled</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Administrative Audit Notes
                      </label>
                      <input
                        type="text"
                        value={paymentNotes}
                        onChange={(e) => setPaymentNotes(e.target.value)}
                        placeholder="Internal audit notes (e.g. verified on bank account statement)"
                        className="w-full bg-slate-900 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-blue-950/30 border border-blue-800/40 rounded-xl space-y-2 text-xs text-blue-200">
                    <p className="font-semibold text-blue-300 flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-blue-400" />
                      <span>Instant Dynamic Razorpay Link</span>
                    </p>
                    <p className="text-slate-400 leading-relaxed">
                      Generates a secure checkout link locked to <strong className="text-white">₹{customFinalAmount.toLocaleString('en-IN')}</strong> with your customized scholarship reason. An automated email with direct checkout will be dispatched to <span className="text-blue-300 underline">{paymentLead.email}</span>.
                    </p>
                  </div>
                )}

                {/* Modal Footer Controls */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPaymentModalOpen(false);
                      setPaymentLead(null);
                    }}
                    className="px-4 py-2 border border-slate-700 text-slate-400 hover:text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={paymentSubmitting}
                    className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white shadow-lg transition-all flex items-center gap-2 ${
                      paymentActionTab === 'manual'
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-900/30'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-900/30'
                    } disabled:opacity-50`}
                  >
                    {paymentSubmitting ? (
                      <span>Processing...</span>
                    ) : paymentActionTab === 'manual' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Confirm Manual Payment (₹{customFinalAmount.toLocaleString('en-IN')})</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4" />
                        <span>Send Custom Link (₹{customFinalAmount.toLocaleString('en-IN')})</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
