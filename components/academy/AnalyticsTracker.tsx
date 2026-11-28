'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { analytics } from '@/lib/firebase'
import { logEvent } from 'firebase/analytics'
import { clarityPageView, clarityTag } from '@/lib/clarity'

export default function AnalyticsTracker() {
  const pathname = usePathname()

  useEffect(() => {
    // Skip tracking for admin paths, API calls, or files
    if (
      pathname.startsWith('/admin') || 
      pathname.startsWith('/api') || 
      pathname.includes('.')
    ) {
      return
    }

    const trackView = async () => {
      try {
        let ref = 'direct'
        if (typeof document !== 'undefined' && document.referrer) {
          try {
            const referrerURL = new URL(document.referrer)
            ref = referrerURL.hostname || 'direct'
            
            // Check for common search/social sources
            if (ref.includes('instagram.com') || ref.includes('l.instagram.com')) {
              ref = 'instagram'
            } else if (ref.includes('linkedin.com') || ref.includes('lnkd.in')) {
              ref = 'linkedin'
            } else if (ref.includes('facebook.com') || ref.includes('l.facebook.com')) {
              ref = 'facebook'
            } else if (ref.includes('google.com') || ref.includes('googleads')) {
              ref = 'google'
            } else if (ref.includes('youtube.com')) {
              ref = 'youtube'
            }
          } catch (e) {
            ref = document.referrer || 'direct'
          }
        }

        // Parse UTM parameters for running ads (Google Ads, Meta Ads, etc.)
        let utmSource = ''
        let utmMedium = ''
        let utmCampaign = ''
        let utmTerm = ''
        let utmContent = ''

        if (typeof window !== 'undefined') {
          const params = new URLSearchParams(window.location.search)
          utmSource = params.get('utm_source') || params.get('source') || ''
          utmMedium = params.get('utm_medium') || ''
          utmCampaign = params.get('utm_campaign') || ''
          utmTerm = params.get('utm_term') || ''
          utmContent = params.get('utm_content') || ''

          if (utmSource) {
            ref = utmSource
          }
        }

        const isFDEPage = pathname.includes('forward-deployed') || pathname.includes('gen-ai') || pathname === '/'
        const pageTitle = isFDEPage 
          ? 'Forward Deployed AI Engineer (FDE) Masterclass' 
          : pathname

        // 1. Tag Microsoft Clarity
        clarityPageView(pathname, ref)
        if (utmCampaign) clarityTag('utm_campaign', utmCampaign)
        if (utmSource) clarityTag('utm_source', utmSource)
        if (isFDEPage) clarityTag('course_category', 'fde-masterclass')

        // 2. Google Analytics (gtag) Page View & Ads custom event
        if (typeof window !== 'undefined' && (window as any).gtag) {
          try {
            ;(window as any).gtag('event', 'page_view', {
              page_title: pageTitle,
              page_location: window.location.href,
              page_path: pathname,
              referrer: ref,
              utm_source: utmSource || undefined,
              utm_medium: utmMedium || undefined,
              utm_campaign: utmCampaign || undefined,
            })

            // Fire specialized ad event when visitor lands on the FDE course page
            if (isFDEPage) {
              ;(window as any).gtag('event', 'view_item', {
                items: [{
                  item_id: 'forward-deployed-engineer',
                  item_name: 'Forward Deployed AI Engineer (FDE) Masterclass',
                  item_category: 'AI Systems Engineering',
                  price: 65000,
                  currency: 'INR'
                }],
                traffic_source: ref,
                campaign: utmCampaign || undefined
              })
            }
          } catch (e) {
            console.warn('GA4 tracking exception:', e)
          }
        }

        // 3. Meta Pixel (Facebook / Instagram Ads)
        if (typeof window !== 'undefined' && (window as any).fbq) {
          try {
            ;(window as any).fbq('track', 'PageView')
            if (isFDEPage) {
              ;(window as any).fbq('track', 'ViewContent', {
                content_name: 'Forward Deployed AI Engineer (FDE) Masterclass',
                content_category: 'Flagship Course',
                content_ids: ['forward-deployed-engineer'],
                value: 65000,
                currency: 'INR',
              })
            }
          } catch (e) {
            console.warn('Meta Pixel tracking exception:', e)
          }
        }

        // 4. Firebase Analytics SDK
        try {
          const fbAnalytics = analytics
          if (fbAnalytics) {
            logEvent(fbAnalytics, 'page_view', {
              page_path: pathname,
              page_title: pageTitle,
              referrer: ref,
              utm_source: utmSource,
              utm_campaign: utmCampaign
            })
            if (isFDEPage) {
              logEvent(fbAnalytics, 'view_item', {
                item_id: 'forward-deployed-engineer',
                item_name: 'Forward Deployed AI Engineer (FDE) Masterclass',
                item_category: 'Course',
                value: 65000,
                currency: 'INR'
              })
            }
          }
        } catch (e) {
          // Firebase Analytics not available in this environment
        }

      } catch (err) {
        console.error('Analytics tracking failed:', err)
      }
    }

    trackView()

    // 1. CTA and Click Tracking
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      const clickable = target.closest('a, button, [role="button"], .brutalist-btn, [data-cta]')
      if (clickable) {
        const text = clickable.textContent?.trim() || ''
        const href = clickable.getAttribute('href') || ''
        const ctaType = clickable.getAttribute('data-cta') || clickable.className || 'button'

        const eventName = `click_${text.toLowerCase().replace(/[^a-z0-9]/g, '_').substring(0, 30)}`
        if (typeof window !== 'undefined') {
          if ((window as any).clarity) {
            try {
              ;(window as any).clarity('event', eventName)
            } catch (e) {}
          }
          if ((window as any).gtag) {
            try {
              ;(window as any).gtag('event', 'select_content', {
                content_type: ctaType,
                item_id: eventName,
                link_url: href,
                link_text: text.substring(0, 50),
              })
            } catch (e) {}
          }
        }
      }
    }

    document.addEventListener('click', handleGlobalClick)

    // 2. Scroll Depth Tracking
    const trackedScrollDepths = new Set<number>()
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) return

      const scrollPercent = Math.round((scrollTop / docHeight) * 100)
      const milestones = [25, 50, 75, 100]

      milestones.forEach((milestone) => {
        if (scrollPercent >= milestone && !trackedScrollDepths.has(milestone)) {
          trackedScrollDepths.add(milestone)

          if (typeof window !== 'undefined') {
            if ((window as any).clarity) {
              try {
                ;(window as any).clarity('event', `scroll_${milestone}`)
              } catch (e) {}
            }
            if ((window as any).gtag) {
              try {
                ;(window as any).gtag('event', 'scroll', {
                  percent_scrolled: milestone
                })
              } catch (e) {}
            }
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)

    // 3. Time on Page (Session Duration) Tracking
    const timeMilestones = [10, 30, 60, 180, 300]
    const timers = timeMilestones.map((milestone) => {
      return setTimeout(() => {
        if (typeof window !== 'undefined') {
          if ((window as any).clarity) {
            try {
              ;(window as any).clarity('event', `duration_${milestone}s`)
            } catch (e) {}
          }
          if ((window as any).gtag) {
            try {
              ;(window as any).gtag('event', 'user_engagement', {
                engagement_time_msec: milestone * 1000
              })
            } catch (e) {}
          }
        }
      }, milestone * 1000)
    })

    return () => {
      document.removeEventListener('click', handleGlobalClick)
      window.removeEventListener('scroll', handleScroll)
      timers.forEach(clearTimeout)
    }
  }, [pathname])

  return null
}
