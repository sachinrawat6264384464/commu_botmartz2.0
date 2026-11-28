import React from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore';

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  tag: string;
  rating?: number;
  isVisible?: boolean;
}

export default async function TestimonialsSection() {
  let visibleTestimonials: TestimonialItem[] = [];

  if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
    return null;
  }

  try {
    const q = query(
      collection(db, 'testimonials'),
      where('isVisible', '==', true),
      orderBy('order', 'asc'),
      limit(9)
    );
    const snapshot = await getDocs(q);
    visibleTestimonials = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as TestimonialItem[];
  } catch (error) {
    // If none are visible or error, it remains empty
    visibleTestimonials = [];
  }

  // When no testimonials are marked visible in the admin portal, the section is completely hidden from the public website
  if (visibleTestimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-12 sm:py-16 bg-white border-y border-brand-border relative overflow-hidden">
      <div className="absolute inset-0 tech-dot-grid opacity-40 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-primary">
            Student Proof &amp; Engineering Outcomes
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-brand-navy tracking-tight">
            Trusted by 2,000+ developers building real systems.
          </h2>
          <p className="text-xs sm:text-sm text-brand-body">
            Here is what practicing engineers, alumni, and cohort participants say about our engineering mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleTestimonials.map((t) => (
            <div 
              key={t.id}
              className="p-6 rounded-3xl bg-brand-bgUltra royal-border flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-1 text-sm">
                    {'★'.repeat(t.rating || 5)}
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-white border border-brand-border text-brand-primary">
                    {t.tag}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-brand-navy leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-brand-border/60 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-navy text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs text-brand-navy">
                    {t.author}
                  </h4>
                  <p className="text-[11px] text-brand-muted">
                    {t.role} {t.company ? `· ${t.company}` : ''}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
