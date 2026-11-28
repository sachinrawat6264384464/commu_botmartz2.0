'use client';

import React, { useEffect, useState } from 'react';
import { useRouter as useNextRouter } from 'next/navigation';

import { db } from '@/lib/firebase';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { Course } from '@/types/academy';
import { staticCourses } from '@/data/academy-courses';
import { 
  BookOpen, 
  Sparkles, 
  BrainCircuit, 
  Code2, 
  Edit3, 
  X, 
  Save 
} from 'lucide-react';

function getCourseIcon(courseId: string) {
  switch (courseId) {
    case 'dsa-python':
      return <Code2 className="w-6 h-6 text-blue-600" />;
    case 'gen-ai-bootcamp':
      return <BrainCircuit className="w-6 h-6 text-purple-600" />;
    case 'advanced-gen-ai':
      return <Sparkles className="w-6 h-6 text-amber-500" />;
    default:
      return <BookOpen className="w-6 h-6 text-emerald-600" />;
  }
}

export default function CoursesPage() {
  const router = useNextRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  // Comma-separated array states for editing
  const [topicsInput, setTopicsInput] = useState('');
  const [whatYouWillLearnInput, setWhatYouWillLearnInput] = useState('');
  const [opportunitiesInput, setOpportunitiesInput] = useState('');

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('crmToken') : null;
    if (!token) {
      router.push('/admin/login');
      return;
    }
    setIsAuthenticated(true);
    fetchCourses();
  }, [router]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const coursesCollection = collection(db, 'academy_courses');
      const snapshot = await getDocs(coursesCollection);
      
      if (snapshot.empty) {
        // Initialize Firestore with defaults
        for (const defaultCourse of staticCourses) {
          const courseRef = doc(db, 'academy_courses', defaultCourse.id);
          await setDoc(courseRef, defaultCourse);
        }
        setCourses(staticCourses);
      } else {
        const coursesData = snapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            ...data,
            id: doc.id,
            createdAt: data.createdAt?.toDate?.() || new Date(data.createdAt || Date.now()),
            updatedAt: data.updatedAt?.toDate?.() || new Date(data.updatedAt || Date.now()),
          };
        }) as unknown as Course[];
        
        // Ensure any missing defaults/fields are populated
        const mergedCourses = staticCourses.map((def: Course) => {
          const found = coursesData.find(c => c.id === def.id);
          return found ? { ...def, ...found } : def;
        });
        setCourses(mergedCourses);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
      setCourses(staticCourses);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (course: Course) => {
    setEditingCourse({ ...course });
    setTopicsInput(Array.isArray(course.topics) ? course.topics.join(', ') : '');
    setWhatYouWillLearnInput(Array.isArray(course.whatYouWillLearn) ? course.whatYouWillLearn.join(', ') : '');
    setOpportunitiesInput(Array.isArray(course.opportunities) ? course.opportunities.join(', ') : '');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourse) return;

    try {
      setSaveLoading(true);
      const updatedCourse: Course = {
        ...editingCourse,
        basePrice: Number(editingCourse.basePrice) || 0,
        totalPrice: Number(editingCourse.totalPrice || editingCourse.basePrice) || 0,
        usdPrice: Number(editingCourse.usdPrice) || 0,
        internationalTotalPrice: Number(editingCourse.usdPrice) || 0,
        maxSeats: Number(editingCourse.maxSeats) || 20,
        displaySeats: Number(editingCourse.maxSeats) || 20,
        students: Number(editingCourse.students) || 0,
        totalHours: Number(editingCourse.totalHours) || 0,
        headline: editingCourse.headline || '',
        topics: topicsInput.split(',').map((t) => t.trim()).filter(Boolean),
        whatYouWillLearn: whatYouWillLearnInput.split(',').map((t) => t.trim()).filter(Boolean),
        opportunities: opportunitiesInput.split(',').map((t) => t.trim()).filter(Boolean),
        updatedAt: new Date(),
      };

      const courseRef = doc(db, 'academy_courses', updatedCourse.id);
      await setDoc(courseRef, updatedCourse);
      
      setCourses(
        courses.map((c) => (c.id === updatedCourse.id ? updatedCourse : c))
      );
      setIsModalOpen(false);
      setEditingCourse(null);
      alert('Course updated successfully!');
    } catch (error) {
      console.error('Error updating course:', error);
      alert('Failed to save changes.');
    } finally {
      setSaveLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="p-4 sm:p-8 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Curriculum & Offerings</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-500"></span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600 font-mono">Academic Portfolio</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Courses & Programs</h1>
          <p className="text-sm text-slate-500 mt-1">Manage program details, pricing structures, syllabus topics, and instructor profiles.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-xs">
              {courses.length}
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Offerings</p>
              <p className="text-xs font-bold text-slate-800">Public Programs</p>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400">
          <div className="inline-block animate-spin w-6 h-6 border-2 border-slate-300 border-t-purple-600 rounded-full mb-3"></div>
          <p className="text-sm font-medium">Loading program catalog...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {courses.map((course) => {
            const price = Number(course.basePrice || course.price || 0);
            return (
              <div 
                key={course.id} 
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                        {getCourseIcon(course.id)}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                          {course.level || 'Program'}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-1">{course.title}</h3>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleEditClick(course)}
                      className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors border border-transparent hover:border-slate-200"
                      title="Edit Course Details"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">
                    {course.shortDescription || course.description}
                  </p>

                  <div className="grid grid-cols-3 gap-2 py-3 px-3.5 bg-slate-50 rounded-xl border border-slate-100 text-center mb-4">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Duration</p>
                      <p className="text-xs font-bold text-slate-800 mt-0.5">{course.duration}</p>
                    </div>
                    <div className="border-x border-slate-200/80">
                      <p className="text-[10px] uppercase font-bold text-slate-400">Hours</p>
                      <p className="text-xs font-bold text-slate-800 mt-0.5">{course.totalHours}h</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Instructor</p>
                      <p className="text-xs font-bold text-slate-800 mt-0.5 truncate">{course.instructor?.split(' ')[0] || 'Faculty'}</p>
                    </div>
                  </div>
                </div>

                {/* Pricing & Status Footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Base Tuition {course.usdPrice ? `(or $${course.usdPrice})` : ''}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-lg font-black text-slate-900">₹{price.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] text-slate-400 font-medium">+ GST</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="inline-block px-2.5 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-mono font-bold rounded-full">
                      Strictly {course.maxSeats || 20} Seats
                    </span>
                    {course.isWaitlistOnly ? (
                      <span className="inline-block px-3 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold rounded-full">
                        Waitlist Only
                      </span>
                    ) : (
                      <span className="inline-block px-3 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold rounded-full">
                        Open for Admissions
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Course Modal */}
      {isModalOpen && editingCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  {getCourseIcon(editingCourse.id)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Edit Program Configuration</h3>
                  <p className="text-xs text-slate-500 font-mono">{editingCourse.id}</p>
                </div>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-5 flex-1">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Course Title</label>
                <input 
                  type="text" 
                  value={editingCourse.title}
                  onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Base Price (₹ INR)</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold text-sm">₹</span>
                    <input 
                      type="number" 
                      value={editingCourse.basePrice || 0}
                      onChange={(e) => setEditingCourse({ ...editingCourse, basePrice: parseInt(e.target.value) || 0 })}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 pl-8 pr-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Baseline Students</label>
                  <input 
                    type="number" 
                    value={editingCourse.students || 0}
                    onChange={(e) => setEditingCourse({ ...editingCourse, students: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Duration</label>
                  <input 
                    type="text" 
                    value={editingCourse.duration}
                    onChange={(e) => setEditingCourse({ ...editingCourse, duration: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Total Hours</label>
                  <input 
                    type="number" 
                    value={editingCourse.totalHours || 0}
                    onChange={(e) => setEditingCourse({ ...editingCourse, totalHours: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Max Batch Seats</label>
                  <input 
                    type="number" 
                    min="1"
                    max="100"
                    value={editingCourse.maxSeats || 20}
                    onChange={(e) => setEditingCourse({ ...editingCourse, maxSeats: parseInt(e.target.value) || 20, displaySeats: parseInt(e.target.value) || 20 })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                    required
                  />
                  <span className="text-[10px] text-purple-600 font-bold block mt-1">Strictly 20 per batch</span>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Enrollment Status</label>
                  <select
                    value={editingCourse.enrollmentStatus || (editingCourse.isWaitlistOnly ? 'waitlist' : 'enrolling')}
                    onChange={(e) => setEditingCourse({ 
                      ...editingCourse, 
                      enrollmentStatus: e.target.value as any,
                      isWaitlistOnly: e.target.value === 'waitlist'
                    })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10 cursor-pointer"
                  >
                    <option value="enrolling">Open for Admissions</option>
                    <option value="waitlist">Waitlist Only</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Global / US ($ USD)</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold text-sm">$</span>
                    <input 
                      type="number" 
                      value={editingCourse.usdPrice || 0}
                      onChange={(e) => setEditingCourse({ ...editingCourse, usdPrice: parseInt(e.target.value) || 0, internationalTotalPrice: parseInt(e.target.value) || 0 })}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-900 pl-8 pr-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Headline &amp; Value Hook</label>
                <input 
                  type="text" 
                  value={editingCourse.headline || ''}
                  onChange={(e) => setEditingCourse({ ...editingCourse, headline: e.target.value })}
                  placeholder="e.g. Stop playing with toys. Build production-grade AI systems from first principles."
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Course Level</label>
                  <select
                    value={editingCourse.level}
                    onChange={(e) => setEditingCourse({ ...editingCourse, level: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                    required
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Beginner to Intermediate">Beginner to Intermediate</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Intermediate to Advanced">Intermediate to Advanced</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Instructor Name</label>
                  <input 
                    type="text" 
                    value={editingCourse.instructor}
                    onChange={(e) => setEditingCourse({ ...editingCourse, instructor: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Short Overview</label>
                <textarea 
                  value={editingCourse.shortDescription}
                  onChange={(e) => setEditingCourse({ ...editingCourse, shortDescription: e.target.value })}
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Topics Covered (comma-separated)</label>
                <textarea 
                  value={topicsInput}
                  onChange={(e) => setTopicsInput(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:bg-white focus:border-purple-500 focus:ring-3 focus:ring-purple-500/10"
                  placeholder="Topic 1, Topic 2, Topic 3..."
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={saveLoading}
                  className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 flex items-center gap-2 shadow-xs hover:shadow-md"
                >
                  <Save className="w-4 h-4" />
                  {saveLoading ? 'Updating Course...' : 'Save Configuration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
