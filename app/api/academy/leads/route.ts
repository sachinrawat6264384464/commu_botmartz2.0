import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { FieldValue } from 'firebase-admin/firestore'
import nodemailer from 'nodemailer'
import Razorpay from 'razorpay'

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.hostinger.com',
  port: parseInt(process.env.EMAIL_PORT || '465'),
  secure: process.env.EMAIL_SECURE !== 'false', // true for port 465, false for 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { leadId, firstName, lastName, email, phone, github, linkedin, courseId, courseName, source, pythonBase, statisticsBase, codingExperience, professionStatus, college, branch, city, gradYear, company, position, otherDetails } = body

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !courseId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Determine batch assignment automatically based on current count
    let assignedBatchName = 'Batch 01 (05.10.26 – 31.10.26)'
    let assignedBatchDates = '05.10.26 – 31.10.26'
    let assignedZoomDate = '3rd October 2026'
    const isDSA = courseId === 'dsa-python' || (courseName && courseName.toLowerCase().includes('dsa'))

    if (isDSA) {
      try {
        const batch1Snap = await adminDb.collection('academy_leads')
          .where('courseId', 'in', ['dsa-python', 'dsa'])
          .limit(20)
          .get()
        let batch1Count = 0
        batch1Snap.forEach((d) => {
          const data = d.data()
          if (data.batchName && (data.batchName.includes('Batch 01') || data.batchName.includes('Batch 1'))) {
            batch1Count++
          }
        })
        if (batch1Count >= 20) {
          assignedBatchName = 'Batch 02 (16.11.26 – 12.12.26)'
          assignedBatchDates = '16.11.26 – 12.12.26'
          assignedZoomDate = '14th November 2026'
        }
      } catch (err) {
        console.warn('Could not determine batch count from Firestore, defaulting to Batch 01', err)
      }
    }

    let leadIdToUse = leadId
    const leadData = {
      firstName,
      lastName,
      email,
      phone,
      courseId,
      courseName,
      source: source || body.utm_source || 'landing',
      utm_source: body.utm_source || source || '',
      utm_medium: body.utm_medium || '',
      utm_campaign: body.utm_campaign || '',
      utm_term: body.utm_term || '',
      utm_content: body.utm_content || '',
      pythonBase: pythonBase || 'unknown',
      statisticsBase: statisticsBase || 'unknown',
      codingExperience: codingExperience || 'none provided',
      professionStatus: professionStatus || 'unknown',
      github: github || '',
      linkedin: linkedin || '',
      college: college || '',
      branch: branch || '',
      city: city || '',
      gradYear: gradYear || '',
      company: company || '',
      position: position || '',
      otherDetails: otherDetails || '',
      status: body.intent === 'demo' ? 'demo_registered' : 'new',
      intent: body.intent === 'demo' ? 'demo' : 'direct',
      demoSessionDate: body.intent === 'demo' ? 'November 21 & 22, 2026 · 7:00 PM IST' : '',
      paymentStatus: 'Pending',
      paymentLinkId: '',
      paymentLink: '',
      batchName: (courseId === 'workshop-weekend-rag-langgraph' || courseId === 'workshop')
        ? 'Weekly Weekend Masterclass'
        : (isDSA ? assignedBatchName : 'March 2027 Founding Online Cohort (20 Seats)'),
      consentGiven: body.consentGiven ?? true,
      consentTimestamp: body.consentTimestamp || new Date().toISOString(),
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    }

    const isDemo = body.intent === 'demo'
    let paymentUrl: string | null = null
    const isWorkshop = courseId === 'workshop-weekend-rag-langgraph' || courseId === 'workshop' || (courseName && courseName.toLowerCase().includes('workshop'))
    const isFDE = courseId === 'forward-deployed-engineer' || courseId === 'gen-ai-bootcamp' || (courseName && (courseName.toLowerCase().includes('forward deployed') || courseName.toLowerCase().includes('fde') || courseName.toLowerCase().includes('generative ai')))

    const razorpayKeyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET

    if (!isDemo && (isDSA || isFDE || isWorkshop) && razorpayKeyId && razorpayKeySecret) {
      try {
        const razorpay = new Razorpay({
          key_id: razorpayKeyId,
          key_secret: razorpayKeySecret,
        })

        // Workshop: ₹999 INR / $19 USD | FDE: Early Bird ₹60,000 INR / $1,000 USD
        const isInternational = body.currency === 'USD' || body.region === 'global' || body.region === 'us'
        const amountInPaise = isWorkshop
          ? (isInternational ? 19 * 100 : 999 * 100)
          : (isFDE
            ? (isInternational ? 1000 * 100 : 60000 * 100)
            : 1999 * 100)

        const currencyCode = isInternational && (isFDE || isWorkshop) ? 'USD' : 'INR'

        const linkPayload: any = {
          amount: amountInPaise,
          currency: currencyCode,
          accept_partial: false,
          description: isWorkshop
            ? `Registration: Enterprise Grounded RAG Weekend Masterclass (100% credited to March 2027 cohort)`
            : (isFDE
              ? `Early Bird Tuition: Forward Deployed AI Engineer Foundry (March 2027 · Strictly 20 Seats)`
              : `Enrollment Fee: 4-Week Live DSA with Python (${assignedBatchName})`),
          customer: {
            name: `${firstName} ${lastName}`,
            email: email,
            contact: phone || '',
          },
          notify: {
            sms: false,
            email: true,
          },
          reminder_enable: true,
          notes: {
            leadId: leadIdToUse || '',
            courseId: courseId || (isWorkshop ? 'workshop-weekend-rag-langgraph' : (isFDE ? 'forward-deployed-engineer' : 'dsa-python')),
            batchName: isWorkshop ? 'Weekly Weekend Masterclass' : (isFDE ? 'March 2027 Founding Online Cohort' : assignedBatchName),
            region: isInternational ? 'global' : 'india',
          },
        }

        const paymentLink = await razorpay.paymentLink.create(linkPayload)
        if (paymentLink && paymentLink.short_url) {
          paymentUrl = paymentLink.short_url
          leadData.paymentStatus = 'Link Sent'
          leadData.paymentLinkId = paymentLink.id
          leadData.paymentLink = paymentLink.short_url
        }
      } catch (rzpErr) {
        console.error('Auto Razorpay payment link creation failed:', rzpErr)
      }
    }

    if (leadIdToUse) {
      await adminDb.collection('academy_leads').doc(leadIdToUse).set(leadData, { merge: true })
    } else {
      const docRef = await adminDb.collection('academy_leads').add(leadData)
      leadIdToUse = docRef.id
    }

    // Send emails
    try {
      if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
        // 1. Notify Administrators
        await transporter.sendMail({
          from: '"Botmartz AI Solutions" <info@botmartz.com>',
          to: 'neelank@botmartz.com, soham@botmartz.com',
          subject: `New Lead: ${firstName} ${lastName} - ${courseName} [${assignedBatchName}]`,
          html: `
            <h3>New Lead Captured</h3>
            <p><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Assigned Cohort:</strong> ${assignedBatchName}</p>
            <p><strong>Course:</strong> ${courseName} (${courseId})</p>
            ${paymentUrl ? `<p><strong>Payment Link:</strong> <a href="${paymentUrl}">${paymentUrl}</a></p>` : ''}
            <p><strong>Python Base:</strong> ${pythonBase}</p>
            <p><strong>Statistics Base:</strong> ${statisticsBase}</p>
            <p><strong>Coding Experience:</strong> ${codingExperience}</p>
            <p><strong>Profession/Status:</strong> ${professionStatus}</p>
            ${college ? `<p><strong>College:</strong> ${college} (${branch}, ${city}, ${gradYear})</p>` : ''}
            ${company ? `<p><strong>Company:</strong> ${company} (${position})</p>` : ''}
            ${otherDetails ? `<p><strong>Other Details:</strong> ${otherDetails}</p>` : ''}
            <p><strong>GitHub:</strong> ${github}</p>
            <p><strong>LinkedIn:</strong> ${linkedin}</p>
            <p><strong>Source:</strong> ${source || 'landing'}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
          `,
        })
        console.log('Admin notification email sent successfully')

        // 2. Send Thank You Email to the User
        const userEmailSubject = isDemo
          ? `Demo Confirmed: Live FDE Architecture Masterclass (Nov 21 & 22) 🚀`
          : (isDSA
            ? `Registration Confirmed: DSA with Python Cohort (${assignedBatchName})`
            : `Application Received: ${courseName} · Batch 1 🚀`);

        const userEmailBody = isDSA ? `
          <div style="font-family: Arial, Helvetica, sans-serif; max-width: 620px; margin: 0 auto; color: #1e293b; line-height: 1.65; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
            <div style="background-color: #0f172a; padding: 28px 32px; text-align: left; border-bottom: 3px solid #1d4ed8;">
              <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 700;">Botmartz Academy</h1>
              <p style="color: #94a3b8; margin: 6px 0 0 0; font-size: 13px;">Live Technical Cohorts & Engineering Mentorship</p>
            </div>
            
            <div style="padding: 32px;">
              <h2 style="color: #0f172a; font-size: 20px; margin-top: 0; margin-bottom: 16px;">Welcome aboard, ${firstName}! 👋</h2>
              <p style="font-size: 15px; margin-bottom: 20px;">
                We have successfully recorded your registration for the <strong>4-Week Live DSA with Python Cohort (${assignedBatchName})</strong>.
              </p>

              <!-- Zoom Link Delivery Notice -->
              <div style="background-color: #eff6ff; border-left: 4px solid #1d4ed8; border-radius: 6px; padding: 18px 20px; margin: 24px 0;">
                <h3 style="color: #1e40af; margin: 0 0 8px 0; font-size: 16px; display: flex; align-items: center;">
                  📹 Zoom Meeting Link & Access Details
                </h3>
                <p style="margin: 0; color: #1e3a8a; font-size: 14px; line-height: 1.5;">
                  The exclusive <strong>live Zoom meeting link and private cohort onboarding credentials</strong> will be sent to your registered email (<strong>${email}</strong>) and WhatsApp on <strong>${assignedZoomDate}</strong>.
                </p>
                <p style="margin: 10px 0 0 0; color: #1d4ed8; font-size: 13px; font-weight: 600;">
                  ⚠️ Note: Access links are strictly confidential and shared only with verified registered candidates.
                </p>
              </div>

              ${paymentUrl ? `
              <!-- Immediate Payment Lock Card -->
              <div style="background-color: #fefce8; border: 2px solid #ca8a04; border-radius: 8px; padding: 22px; margin: 24px 0; text-align: center;">
                <h3 style="color: #854d0e; margin: 0 0 8px 0; font-size: 17px; font-weight: 700;">
                  ⚡ Complete Your Tuition Fee (${isFDE ? (body.currency === 'USD' || body.region === 'global' ? '$1,000 USD' : '₹65,000 INR') : '₹1,999 INR'})
                </h3>
                <p style="margin: 0 0 16px 0; color: #713f12; font-size: 14px; line-height: 1.5;">
                  Your seat in <strong>${isFDE ? 'Batch 1 · Strictly 20 Seats' : assignedBatchName}</strong> is reserved pending payment. Lock your seat directly using Razorpay below:
                </p>
                <a href="${paymentUrl}" style="background-color: #1d4ed8; color: #ffffff; padding: 13px 28px; text-decoration: none; font-weight: bold; border-radius: 6px; display: inline-block; font-size: 15px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                  Complete Enrollment on Razorpay Now →
                </a>
                <p style="margin: 12px 0 0 0; color: #a16207; font-size: 12px;">
                  Supports UPI (GPay, PhonePe, Paytm), International & Domestic Credit/Debit Cards, and Net Banking.
                </p>
              </div>
              ` : ''}

              <!-- Cohort Summary Card -->
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin: 24px 0;">
                <h4 style="margin: 0 0 12px 0; color: #334155; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Cohort Schedule & Details</h4>
                <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                  <tr>
                    <td style="padding: 6px 0; color: #64748b; width: 140px;">Program:</td>
                    <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">DSA with Python</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;">Assigned Batch:</td>
                    <td style="padding: 6px 0; color: #1d4ed8; font-weight: 700;">${assignedBatchName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;">Batch Dates:</td>
                    <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">${assignedBatchDates}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;">Zoom Link Release:</td>
                    <td style="padding: 6px 0; color: #1d4ed8; font-weight: 700;">${assignedZoomDate}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;">Lead Instructor:</td>
                    <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">Soham Sharma (Principal Architect)</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;">Batch Policy:</td>
                    <td style="padding: 6px 0; color: #059669; font-weight: 600;">Strictly 20 students maximum per batch</td>
                  </tr>
                </table>
              </div>

              <!-- Cohort Prerequisites & Preparation Checklist -->
              <div style="background-color: #fdfaf3; border: 1px solid #fed7aa; border-radius: 8px; padding: 20px; margin: 24px 0;">
                <h4 style="margin: 0 0 10px 0; color: #9a3412; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">
                  📋 Prerequisites & Onboarding Checklist
                </h4>
                <p style="margin: 0 0 12px 0; color: #7c2d12; font-size: 13.5px; line-height: 1.5;">
                  To ensure you get the absolute most out of every live session from Day 1, please review these essential prerequisites:
                </p>
                <ul style="margin: 0; padding-left: 20px; color: #431407; font-size: 13.5px; line-height: 1.6;">
                  <li style="margin-bottom: 6px;"><strong>Python 3 Setup:</strong> Install Python 3.10+ and Visual Studio Code (or Jupyter Notebooks) on your laptop.</li>
                  <li style="margin-bottom: 6px;"><strong>Basic Syntax:</strong> Familiarity with variables, loops, conditional statements, functions, and list operations in Python.</li>
                  <li style="margin-bottom: 6px;"><strong>Interview Problem Dedication:</strong> Willingness to commit to live sessions and solve weekly interview problem sets.</li>
                  <li style="margin-bottom: 0;"><strong>Active Curiosity:</strong> Ready to participate in whiteboard problem deconstructions, edge case defenses, and mock interview drills.</li>
                </ul>
              </div>

              <p style="font-size: 14px; color: #475569; line-height: 1.6;">
                If you need any immediate assistance, have queries about the curriculum, or want to verify your enrollment, our admissions desk is available directly:
              </p>

              <!-- Contact Card -->
              <div style="margin: 20px 0; padding: 14px 18px; background-color: #f1f5f9; border-radius: 6px; font-size: 13px; color: #334155;">
                <div>📞 <strong>Phone / WhatsApp Support:</strong> <a href="tel:+919407328842" style="color: #2563eb; text-decoration: none; font-weight: 600;">+91 94073 28842</a></div>
                <div style="margin-top: 6px;">✉️ <strong>Official Email:</strong> <a href="mailto:info@botmartz.com" style="color: #2563eb; text-decoration: none; font-weight: 600;">info@botmartz.com</a></div>
              </div>

              <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
                <p style="margin: 0; color: #0f172a; font-weight: 600; font-size: 14px;">Warm regards,</p>
                <p style="margin: 4px 0 0 0; color: #2563eb; font-weight: 700; font-size: 15px;">Soham Sharma</p>
                <p style="margin: 2px 0 0 0; color: #64748b; font-size: 13px;">Founder & Principal Architect, Botmartz AI Solutions Private Limited</p>
              </div>
            </div>

            <div style="background-color: #f8fafc; padding: 16px 32px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
              Botmartz AI Solutions Private Limited • India • +91 94073 28842 • info@botmartz.com
            </div>
          </div>
        ` : `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; color: #1e293b; line-height: 1.65; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
            <div style="background-color: #0f172a; padding: 28px 32px; text-align: left; border-bottom: 3px solid #3b82f6;">
              <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 700;">Botmartz Academy</h1>
              <p style="color: #94a3b8; margin: 6px 0 0 0; font-size: 13px;">Advanced AI Engineering & LLMOps</p>
            </div>

            <div style="padding: 32px;">
              <h2 style="color: #0f172a; font-size: 20px; margin-top: 0; margin-bottom: 16px;">Hi ${firstName}, welcome to the waitlist! 🚀</h2>
              <p style="font-size: 15px;">
                We have registered your application on our priority waitlist for the <strong>8-Week Gen AI Engineering Bootcamp</strong>.
              </p>
              
              <!-- Priority Status Banner -->
              <div style="background-color: #f0fdf4; border-left: 4px solid #16a34a; border-radius: 6px; padding: 16px 20px; margin: 20px 0;">
                <p style="margin: 0; color: #166534; font-size: 14px; font-weight: 600;">
                  ✓ Priority Waitlist Ticket Confirmed (#GAI-${leadIdToUse.slice(0, 6).toUpperCase()})
                </p>
                <p style="margin: 6px 0 0 0; color: #15803d; font-size: 13px;">
                  Our admissions faculty will review your background and reach out with your personalized onboarding orientation before public registration opens.
                </p>
              </div>

              <!-- Program Highlights -->
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin: 24px 0;">
                <h4 style="margin: 0 0 12px 0; color: #334155; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Bootcamp Architecture & Deliverables</h4>
                <table style="width: 100%; border-collapse: collapse; font-size: 13.5px;">
                  <tr>
                    <td style="padding: 6px 0; color: #64748b; width: 150px;">Duration:</td>
                    <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">8 Weeks (80+ hours of live instruction & hands-on builds)</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;">Core Modules:</td>
                    <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">Transformers, Advanced RAG (Pinecone/Weaviate), LangGraph Multi-Agents, LLMOps (Ragas)</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;">3 Capstones:</td>
                    <td style="padding: 6px 0; color: #2563eb; font-weight: 600;">Enterprise Ecommerce, Autonomous Logistics, Healthcare AI</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;">Architecture Stack:</td>
                    <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">FastAPI, PostgreSQL, MLflow, LangChain, LangGraph</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;">Lead Mentor:</td>
                    <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">Soham Sharma (Principal Architect)</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;">Fee Structure:</td>
                    <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">₹65,000 (All Inclusive) / USD $1,000 (IDFC FIRST Bank 0% EMI from ₹5,416/mo)</td>
                  </tr>
                </table>
              </div>

              <!-- Recommended Preparations -->
              <div style="background-color: #fdfaf3; border: 1px solid #fed7aa; border-radius: 8px; padding: 18px 20px; margin: 24px 0;">
                <h4 style="margin: 0 0 10px 0; color: #9a3412; font-size: 13.5px; text-transform: uppercase; letter-spacing: 0.5px;">
                  ⚡ Recommended Next Steps:
                </h4>
                <ul style="margin: 0; padding-left: 20px; color: #431407; font-size: 13px; line-height: 1.6;">
                  <li style="margin-bottom: 5px;">Refresh intermediate Python concepts (asyncio, type hints, dataclasses).</li>
                  <li style="margin-bottom: 5px;">Ensure you have an active GitHub account and access to Google Colab / local VSCode.</li>
                  <li style="margin-bottom: 0;">Watch your WhatsApp and email for cohort seat allocation updates.</li>
                </ul>
              </div>

              <div style="margin: 20px 0; padding: 14px 18px; background-color: #f1f5f9; border-radius: 6px; font-size: 13px; color: #334155;">
                <div>📞 <strong>Direct Admissions WhatsApp:</strong> <a href="https://wa.me/919407328842?text=Hi%2C%20I%20applied%20for%20the%20Gen%20AI%20Engineering%20Bootcamp%20waitlist" style="color: #2563eb; text-decoration: none; font-weight: 600;">+91 94073 28842</a></div>
                <div style="margin-top: 6px;">✉️ <strong>Admissions Email:</strong> <a href="mailto:info@botmartz.com" style="color: #2563eb; text-decoration: none; font-weight: 600;">info@botmartz.com</a></div>
              </div>

              <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
                <p style="margin: 0; color: #0f172a; font-weight: 600; font-size: 14px;">Best regards,</p>
                <p style="margin: 4px 0 0 0; color: #2563eb; font-weight: 700; font-size: 15px;">Soham Sharma</p>
                <p style="margin: 2px 0 0 0; color: #64748b; font-size: 13px;">Principal Architect & AI Mentor, Botmartz AI Solutions Private Limited</p>
              </div>
            </div>

            <div style="background-color: #f8fafc; padding: 16px 32px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
              Botmartz AI Solutions Private Limited • India • +91 94073 28842 • info@botmartz.com
            </div>
          </div>
        `;

        await transporter.sendMail({
          from: '"Botmartz Academy" <info@botmartz.com>',
          replyTo: 'info@botmartz.com',
          to: email,
          subject: userEmailSubject,
          html: userEmailBody,
        })
        console.log('User confirmation email sent successfully')
      } else {
        console.log('Email configuration not found. Skipping email notifications.')
      }
    } catch (mailError) {
      console.error('Failed to send emails:', mailError)
    }

    return NextResponse.json(
      {
        success: true,
        message: isDemo ? 'Demo registered successfully' : 'Lead created successfully',
        leadId: leadIdToUse,
        isDemo,
        demoSession: isDemo ? 'Saturday, Nov 21 & Sunday, Nov 22 · 7:00 PM IST (9:30 AM EST)' : undefined,
        paymentUrl: paymentUrl || undefined,
        assignedBatchName: isWorkshop
          ? 'Weekly Weekend Masterclass'
          : (isDSA ? assignedBatchName : 'March 2027 Founding Online Cohort (20 Seats)'),
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Lead submission error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    // Check for admin authentication
    const authHeader = request.headers.get('authorization')
    if (!authHeader) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Fetch all leads from Firestore
    // const leadsCollection = collection(db, 'academy_leads')
    // Note: This is a simplified example. In production, use proper queries
    // const snapshot = await getDocs(leadsCollection)
    // const leads = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))

    return NextResponse.json({
      success: true,
      leads: [],
    })
  } catch (error) {
    console.error('Get leads error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
