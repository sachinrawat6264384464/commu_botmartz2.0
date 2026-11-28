'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  BarChart3,
  GraduationCap,
  BookOpen,
  HelpCircle,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  MessageSquare
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
  currentPage?: string;
}

const navItems = [
  {
    category: 'OVERVIEW',
    items: [
      { id: 'dashboard', label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
      { id: 'analytics', label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    ]
  },
  {
    category: 'OPERATIONS',
    items: [
      { id: 'leads', label: 'Leads & CRM', href: '/admin/leads', icon: Users, badge: 'Live' },
      { id: 'cohorts', label: 'Cohorts', href: '/admin/cohorts', icon: GraduationCap },
      { id: 'courses', label: 'Courses', href: '/admin/courses', icon: BookOpen },
      { id: 'testimonials', label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
    ]
  },
  {
    category: 'MANAGEMENT',
    items: [
      { id: 'faqs', label: 'FAQ Management', href: '/admin/faqs', icon: HelpCircle },
      { id: 'settings', label: 'Settings', href: '/admin/settings', icon: Settings },
    ]
  }
];

export default function AdminLayout({ children, currentPage = 'dashboard' }: AdminLayoutProps) {
  const [userEmail, setUserEmail] = useState('soham@botmartz.com');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('crmUser');
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          if (user.email) {
            setUserEmail(user.email);
          }
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  const getInitials = (email: string) => {
    if (!email) return 'BM';
    const namePart = email.split('@')[0];
    if (namePart.length >= 2) {
      return namePart.slice(0, 2).toUpperCase();
    }
    return 'BM';
  };

  const getDisplayName = (email: string) => {
    if (!email) return 'Administrator';
    const namePart = email.split('@')[0];
    return namePart.charAt(0).toUpperCase() + namePart.slice(1);
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case 'dashboard': return 'Command Center';
      case 'analytics': return 'Performance & Analytics';
      case 'leads': return 'Leads & CRM Pipeline';
      case 'cohorts': return 'Cohort & Batch Management';
      case 'courses': return 'Course Catalog & Pricing';
      case 'faqs': return 'FAQ Configuration';
      case 'settings': return 'System Settings';
      default: return 'Admin Console';
    }
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] text-slate-900 overflow-hidden font-sans">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigation - Solid Midnight Theme */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#090d16] border-r border-slate-800 text-slate-300 flex flex-col justify-between transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
          }`}
      >
        {/* Brand Area */}
        <div className="flex flex-col flex-1 min-h-0">
          <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
            <Link
              href="/admin"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 group"
            >
              {/* Crisp clean Botmartz Mascot Logo - cleanly integrated without background box or outline */}
              <img
                src="/favicon.png"
                alt="Botmartz Mascot"
                className="w-9 h-9 object-contain group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-white font-black text-base tracking-tight font-display">
                    BOTMARTZ
                  </span>
                  <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider bg-blue-600 text-white rounded">
                    ADMIN
                  </span>
                </div>
                <span className="text-[10px] font-medium text-slate-400 -mt-0.5">
                  Executive Portal
                </span>
              </div>
            </Link>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-800">
            {navItems.map((group) => (
              <div key={group.category} className="space-y-1.5">
                <p className="px-3 text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                  {group.category}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center justify-between px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition-all rounded-lg group ${isActive
                          ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            size={18}
                            className={`flex-shrink-0 transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'
                              }`}
                          />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold uppercase ${isActive ? 'bg-white/20 text-white' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            }`}>
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Quick External Link to Live Site */}
            <div className="pt-2">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 text-xs text-slate-400 hover:text-blue-400 hover:bg-slate-800/40 rounded-lg transition-colors border border-dashed border-slate-800"
              >
                <div className="flex items-center gap-2.5 font-medium">
                  <ExternalLink size={15} />
                  <span>Public Academy Site</span>
                </div>
                <ChevronRight size={13} className="text-slate-600" />
              </a>
            </div>
          </nav>
        </div>

        {/* Sidebar Footer / User Profile */}
        <div className="p-4 border-t border-slate-800/80 bg-[#070a12]">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-extrabold text-xs flex items-center justify-center shadow-md flex-shrink-0">
                {getInitials(userEmail)}
              </div>
              <div className="min-w-0">
                <p className="text-white text-xs font-bold truncate leading-tight">
                  {getDisplayName(userEmail)}
                </p>
                <p className="text-slate-400 text-[11px] truncate mt-0.5">
                  {userEmail}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              if (typeof window !== 'undefined') {
                localStorage.removeItem('crmToken');
                localStorage.removeItem('crmUser');
                window.location.href = '/admin/login';
              }
            }}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/60 hover:bg-red-500/20 hover:border-red-500/30 border border-slate-700/60 rounded-lg transition-all"
          >
            <LogOut size={14} />
            <span>Sign Out of Console</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto flex flex-col min-w-0 bg-[#f8fafc]">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-slate-200/90 px-4 sm:px-8 py-3.5 sticky top-0 z-30 flex-shrink-0 shadow-xs">
          <div className="flex items-center justify-between gap-4">

            {/* Left: Mobile Toggle & Page Title */}
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors"
                aria-label="Open sidebar"
              >
                <Menu size={20} />
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight truncate">
                    {getPageTitle()}
                  </h1>
                </div>
                <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-500 font-medium">
                  <span className="text-blue-600 font-semibold font-mono">PORTAL</span>
                  <span>/</span>
                  <span className="capitalize">{currentPage}</span>
                </div>
              </div>
            </div>

            {/* Right: Status Pill & Live Site Action */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              {/* System Active Badge */}
              <div className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full text-xs font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                </span>
                <span>Firestore Live</span>
              </div>

              {/* View Site Button */}
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all shadow-sm"
              >
                <ExternalLink size={13} />
                <span className="hidden sm:inline">View Academy</span>
              </a>

              {/* User Avatar Chip */}
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                  {getInitials(userEmail)}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content Viewport */}
        <div className="p-4 sm:p-6 md:p-8 flex-1 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
