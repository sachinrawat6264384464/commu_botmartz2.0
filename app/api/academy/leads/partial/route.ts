import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { FieldValue } from 'firebase-admin/firestore'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      leadId,
      firstName,
      lastName,
      email,
      phone,
      courseId,
      courseName,
      source,
      pythonBase,
      statisticsBase,
      codingExperience,
      professionStatus,
      college,
      branch,
      city,
      gradYear,
      company,
      position,
      otherDetails
    } = body

    if (!leadId) {
      return NextResponse.json(
        { error: 'Missing leadId parameter' },
        { status: 400 }
      )
    }

    await adminDb.collection('academy_leads').doc(leadId).set({
      firstName: firstName || '',
      lastName: lastName || '',
      email: email || '',
      phone: phone || '',
      courseId: courseId || 'unknown',
      courseName: courseName || 'Unknown Course',
      source: source || 'landing',
      pythonBase: pythonBase || 'unknown',
      statisticsBase: statisticsBase || 'unknown',
      codingExperience: codingExperience || '',
      professionStatus: professionStatus || 'unknown',
      college: college || '',
      branch: branch || '',
      city: city || '',
      gradYear: gradYear || '',
      company: company || '',
      position: position || '',
      otherDetails: otherDetails || '',
      status: 'abandoned', // default status for partial leads
      updatedAt: FieldValue.serverTimestamp(),
      createdAt: FieldValue.serverTimestamp(), // Will be updated on final submit
    }, { merge: true })

    // Trigger abandonment recovery email if valid email is captured
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (email && emailRegex.test(email) && body.sendAbandonmentEmail) {
      try {
        if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
          const nodemailer = (await import('nodemailer')).default
          const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST || 'smtp.hostinger.com',
            port: parseInt(process.env.EMAIL_PORT || '465'),
            secure: process.env.EMAIL_SECURE !== 'false',
            auth: {
              user: process.env.EMAIL_USER,
              pass: process.env.EMAIL_PASSWORD,
            },
          })

          const isDSA = courseId === 'dsa-python' || (courseName && courseName.toLowerCase().includes('dsa'))

          // 1. Send Recovery Email to Applicant
          const recoverySubject = isDSA
            ? `Complete Your DSA Cohort Registration (Batch 01 & Batch 02 Admissions Open)`
            : `Finish your registration for ${courseName}`;

          const recoveryBody = `
            <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; line-height: 1.6; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
              <div style="background-color: #0f172a; padding: 24px 30px; text-align: left;">
                <h1 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 700;">Botmartz Academy</h1>
                <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 13px;">Live DSA with Python Cohort (Batch 01 & Batch 02)</p>
              </div>

              <div style="padding: 28px 30px;">
                <h2 style="color: #0f172a; font-size: 18px; margin-top: 0;">Hi ${firstName || 'there'},</h2>
                <p>We noticed you started your registration for the <strong>${courseName || '4-Week Live DSA with Python Cohort'}</strong>, but didn't complete your submission.</p>
                
                <div style="background-color: #fef2f2; border-left: 4px solid #ef4444; padding: 14px 18px; margin: 20px 0; border-radius: 4px;">
                  <p style="margin: 0; color: #991b1b; font-weight: 600; font-size: 14px;">
                    ⚡ Batch capacity is strictly capped at 40 students maximum per batch (Batch 01: 05.10.26 – 31.10.26 · Batch 02: 16.11.26 – 12.12.26).
                  </p>
                </div>

                <div style="background-color: #eff6ff; border-left: 4px solid #1d4ed8; padding: 14px 18px; margin: 20px 0; border-radius: 4px;">
                  <p style="margin: 0; color: #1e40af; font-size: 14px;">
                    📹 <strong>Important:</strong> Live Zoom access credentials and onboarding invites are sent directly before cohort commencement to confirmed applicants.
                  </p>
                </div>

                <p style="font-size: 14px; color: #475569;">
                  Don't lose your spot for live doubt clearing, whiteboard problem solving, and comprehensive solved interview problems with Soham Sharma.
                </p>

                <div style="margin: 28px 0; text-align: center;">
                  <a href="https://academy.botmartz.com/course/${courseId || 'dsa-python'}#enroll" 
                     style="background-color: #1d4ed8; color: #ffffff; padding: 14px 28px; text-decoration: none; font-weight: bold; border-radius: 6px; display: inline-block; font-size: 15px;">
                    Complete Your Registration Now →
                  </a>
                </div>

                <div style="margin-top: 24px; padding: 12px 16px; background-color: #f8fafc; border-radius: 6px; font-size: 13px; color: #475569;">
                  <div>📞 <strong>Phone Support:</strong> <a href="tel:+919407328842" style="color: #2563eb; text-decoration: none;">+91 94073 28842</a></div>
                  <div style="margin-top: 4px;">✉️ <strong>Direct Email:</strong> <a href="mailto:info@botmartz.com" style="color: #2563eb; text-decoration: none;">info@botmartz.com</a></div>
                </div>

                <div style="margin-top: 28px; padding-top: 16px; border-top: 1px solid #e2e8f0;">
                  <p style="margin: 0; font-size: 13px; color: #64748b;">Best regards,</p>
                  <p style="margin: 4px 0 0 0; font-weight: 700; color: #0f172a; font-size: 14px;">Soham Sharma</p>
                  <p style="margin: 2px 0 0 0; font-size: 12px; color: #94a3b8;">Founder & Principal Architect, Botmartz AI Solutions</p>
                </div>
              </div>
            </div>
          `

          await transporter.sendMail({
            from: '"Botmartz Academy" <info@botmartz.com>',
            replyTo: 'info@botmartz.com',
            to: email,
            subject: recoverySubject,
            html: recoveryBody,
          })

          // 2. Alert Admins of Form Abandonment with Captured Contact Details
          await transporter.sendMail({
            from: '"Botmartz Abandonment Alert" <info@botmartz.com>',
            to: 'neelank@botmartz.com, soham@botmartz.com',
            subject: `⚠️ Form Abandonment: ${firstName || 'Incomplete'} ${lastName || ''} - ${courseName}`,
            html: `
              <h3>Form Abandonment Detected</h3>
              <p>A prospect started filling the application form but did not complete final submission:</p>
              <p><strong>Name:</strong> ${firstName || 'Not provided'} ${lastName || ''}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
              <p><strong>Course:</strong> ${courseName} (${courseId})</p>
              <p><strong>Status:</strong> Abandoned (Automated recovery email dispatched)</p>
              <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
            `,
          })
          console.log('Abandonment emails sent successfully to user and admin')
        }
      } catch (mailErr) {
        console.error('Failed to dispatch abandonment email:', mailErr)
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Partial lead saved successfully',
        leadId,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Partial lead submission error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
