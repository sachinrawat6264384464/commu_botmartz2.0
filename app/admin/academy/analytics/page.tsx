'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { db } from '@/lib/firebase';
import { collection, getDocs, query, limit, orderBy } from 'firebase/firestore';
import { 
  Users, 
  UserCheck, 
  TrendingUp, 
  Filter, 
  PieChart, 
  Target,
  Sparkles
} from 'lucide-react';

interface Lead {
  id: string;
  courseName: string;
  status: string;
  createdAt: any;
}

export default function AnalyticsPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [metrics, setMetrics] = useState({
    totalLeads: 0,
    newLeads: 0,
    qualifiedLeads: 0,
    enrolledLeads: 0,
    conversionRate: 0,
  });

  const [courseStats, setCourseStats] = useState<{name: string, count: number, percentage: number}[]>([]);

  const [pageViewsStats, setPageViewsStats] = useState({
    totalVisits: 0,
    dsaVisits: 0,
    topReferrers: [] as { name: string; count: number; percentage: number }[],
    campaigns: [] as { name: string; count: number }[],
  });

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('crmToken') : null;
    if (!token) {
      router.push('/admin/login');
      return;
    }
    setIsAuthenticated(true);
    fetchAnalyticsData();
  }, [router]);

  const fetchAnalyticsData = async () => {
    try {
      const leadsCollection = collection(db, 'academy_leads');
      const q = query(leadsCollection, limit(500));
      const snapshot = await getDocs(q);
      
      const leads: Lead[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Lead[];

      const total = leads.length;
      const newL = leads.filter(l => l.status === 'new').length;
      const qualified = leads.filter(l => l.status === 'qualified').length;
      const enrolled = leads.filter(l => l.status === 'enrolled').length;

      const conversionRate = total > 0 ? ((enrolled / total) * 100).toFixed(1) : '0.0';

      setMetrics({
        totalLeads: total,
        newLeads: newL,
        qualifiedLeads: qualified,
        enrolledLeads: enrolled,
        conversionRate: Number(conversionRate),
      });

      // Course Distribution
      const courseCounts: Record<string, number> = {};
      leads.forEach(l => {
        const cName = l.courseName || 'DSA with Python';
        courseCounts[cName] = (courseCounts[cName] || 0) + 1;
      });

      const distribution = Object.entries(courseCounts).map(([name, count]) => ({
        name,
        count,
        percentage: total > 0 ? Math.round((count / total) * 100) : 0
      })).sort((a, b) => b.count - a.count);

      setCourseStats(distribution);

      // Fetch dynamic analytics page views & ad sources
      try {
        const viewsSnapshot = await getDocs(query(collection(db, 'academy_analytics_views'), limit(500)));
        const viewsData = viewsSnapshot.docs.map(d => d.data());
        const totalVisits = viewsSnapshot.size;
        
        let dsaCount = 0;
        const referrerMap: Record<string, number> = {};
        const campaignMap: Record<string, number> = {};

        viewsData.forEach((v: any) => {
          const path = v.path || '';
          if (path.includes('dsa-python') || path.includes('dsa')) {
            dsaCount++;
          }
          const ref = v.referrer || 'direct';
          referrerMap[ref] = (referrerMap[ref] || 0) + 1;

          if (v.utmCampaign) {
            campaignMap[v.utmCampaign] = (campaignMap[v.utmCampaign] || 0) + 1;
          }
        });

        const topRefs = Object.entries(referrerMap)
          .map(([name, count]) => ({
            name: name.charAt(0).toUpperCase() + name.slice(1),
            count,
            percentage: totalVisits > 0 ? Math.round((count / totalVisits) * 100) : 0
          }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5);

        const campaigns = Object.entries(campaignMap)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count);

        setPageViewsStats({
          totalVisits,
          dsaVisits: dsaCount,
          topReferrers: topRefs,
          campaigns
        });
      } catch (err) {
        console.error('Error fetching page views:', err);
      }

    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
    setLoading(false);
  };

  if (!isAuthenticated) return null;

  return (
    <div className="p-4 sm:p-8 space-y-6">
      <div className="space-y-6">
        
        {/* Header Summary */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Target size={20} className="text-blue-600" />
              <span>Conversion Funnel & Analytics</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              End-to-end recruitment telemetry from initial registration to paid enrollment.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Live Firestore Sync</span>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 bg-white border border-slate-200 rounded-xl text-slate-400 text-xs">
            Calculating conversion metrics from database...
          </div>
        ) : (
          <>
            {/* Key KPI Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Total Leads</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">{metrics.totalLeads}</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                    <Users size={20} />
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-medium">100% of pipeline entries</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">New Inbound</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-blue-600 mt-1">{metrics.newLeads}</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                    <Sparkles size={20} />
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-medium">Awaiting qualification call</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Qualified Leads</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-purple-600 mt-1">{metrics.qualifiedLeads}</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-purple-50 text-purple-600 border border-purple-100">
                    <UserCheck size={20} />
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  {metrics.totalLeads > 0 ? Math.round((metrics.qualifiedLeads / metrics.totalLeads) * 100) : 0}% qualification rate
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Conversion Rate</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-1">{metrics.conversionRate}%</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100">
                    <TrendingUp size={20} />
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-medium">{metrics.enrolledLeads} total enrolled seats</p>
              </div>

            </div>

            {/* Deep Breakdown Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Enrollment Funnel Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                <div className="mb-6">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Filter size={18} className="text-blue-600" />
                    <span>Candidate Pipeline Funnel</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Progression through application lifecycle stages</p>
                </div>

                <div className="space-y-5">
                  {/* Step 1 */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-800">1. Total Inquiries & Applications</span>
                      <span className="font-mono font-bold text-slate-900">{metrics.totalLeads} candidates (100%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                      <div className="bg-blue-600 h-3 rounded-full transition-all duration-700" style={{ width: '100%' }} />
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-800">2. Qualified & Vetted Candidates</span>
                      <span className="font-mono font-bold text-purple-700">
                        {metrics.qualifiedLeads} ({metrics.totalLeads > 0 ? Math.round((metrics.qualifiedLeads / metrics.totalLeads) * 100) : 0}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-purple-600 h-3 rounded-full transition-all duration-700" 
                        style={{ width: `${metrics.totalLeads > 0 ? (metrics.qualifiedLeads / metrics.totalLeads) * 100 : 0}%` }} 
                      />
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-800">3. Confirmed & Paid Registrations</span>
                      <span className="font-mono font-bold text-emerald-700">
                        {metrics.enrolledLeads} ({metrics.conversionRate}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-emerald-600 h-3 rounded-full transition-all duration-700" 
                        style={{ width: `${Math.min(metrics.conversionRate, 100)}%` }} 
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
                  <span>Target benchmark: 15% conversion</span>
                  <span className={`font-bold ${metrics.conversionRate >= 15 ? 'text-emerald-600' : 'text-slate-700'}`}>
                    Current: {metrics.conversionRate}%
                  </span>
                </div>
              </div>

              {/* Course Distribution Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                <div className="mb-6">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <PieChart size={18} className="text-indigo-600" />
                    <span>Demand Distribution by Course</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Which programs drive the highest candidate interest</p>
                </div>

                <div className="space-y-4 flex-1">
                  {courseStats.length > 0 ? courseStats.map((stat, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-slate-800 truncate pr-3">{stat.name}</span>
                        <span className="font-mono font-bold text-slate-900 flex-shrink-0">
                          {stat.count} ({stat.percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                        <div 
                          className={`h-2.5 rounded-full transition-all duration-700 ${
                            idx === 0 ? 'bg-blue-600' : idx === 1 ? 'bg-indigo-600' : 'bg-purple-600'
                          }`} 
                          style={{ width: `${stat.percentage}%` }} 
                        />
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-10 text-slate-400 text-xs">
                      No applications recorded yet.
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-6 border-t border-slate-100 text-xs">
                  <span className="text-slate-500 font-medium">
                    Top performer: <strong className="text-slate-800">{courseStats[0]?.name || 'DSA with Python'}</strong>
                  </span>
                </div>
              </div>

            </div>

            {/* Ad Campaigns & Web Telemetry Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Traffic Telemetry Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <TrendingUp size={18} className="text-blue-600" />
                    <span>Page Traffic & DSA Visits</span>
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-bold uppercase">
                    Live Telemetry
                  </span>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase text-slate-500 font-mono">Total Page Impressions</p>
                      <p className="text-2xl font-black text-slate-900 mt-0.5">{pageViewsStats.totalVisits.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-bold uppercase text-blue-600 font-mono">DSA Page Visits</p>
                      <p className="text-2xl font-black text-blue-600 mt-0.5">{pageViewsStats.dsaVisits.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">
                    Tagged across Google Analytics 4 (<code>G-YMB691XDS0</code>), Meta Pixel (<code>1085289949827054</code>), Microsoft Clarity, and Firebase Analytics.
                  </div>
                </div>
              </div>

              {/* Traffic Sources Breakdown */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
                <div className="mb-4">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Filter size={18} className="text-emerald-600" />
                    <span>Ad & Referral Channels</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Where candidate visits originate</p>
                </div>
                <div className="space-y-3">
                  {pageViewsStats.topReferrers.length > 0 ? pageViewsStats.topReferrers.map((ref, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span className="font-semibold text-slate-800">{ref.name}</span>
                      </div>
                      <div className="font-mono text-slate-600 font-bold">
                        {ref.count} ({ref.percentage}%)
                      </div>
                    </div>
                  )) : (
                    <p className="text-xs text-slate-400 py-4 text-center">No referral channels recorded yet.</p>
                  )}
                </div>
              </div>

              {/* Active UTM Campaigns */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs">
                <div className="mb-4">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Target size={18} className="text-purple-600" />
                    <span>Ad Campaigns (UTM)</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Parameters tagged from active ads</p>
                </div>
                <div className="space-y-2.5">
                  {pageViewsStats.campaigns.length > 0 ? pageViewsStats.campaigns.map((camp, idx) => (
                    <div key={idx} className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-mono text-purple-700 font-bold truncate max-w-[180px]">{camp.name}</span>
                      <span className="font-mono text-slate-700 font-semibold">{camp.count} clicks</span>
                    </div>
                  )) : (
                    <div className="text-center py-4 space-y-1">
                      <p className="text-xs text-slate-400">Ready for ad traffic.</p>
                      <p className="text-[11px] text-slate-500 font-mono">Use ?utm_source=google&utm_campaign=dsa_batch1</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </>
        )}

      </div>
    </div>
  );
}
