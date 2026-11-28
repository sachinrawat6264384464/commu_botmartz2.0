import { NextRequest, NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { FieldValue } from 'firebase-admin/firestore'
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.hostinger.com',
  port: parseInt(process.env.EMAIL_PORT || '465'),
  secure: process.env.EMAIL_SECURE !== 'false',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

export async function POST(request: NextRequest) {
  try {
    let body: any
    const contentType = request.headers.get('content-type') || ''
    
    if (contentType.includes('application/json')) {
      body = await request.json()
    } else {
      const formData = await request.formData()
      body = {
        companyName: formData.get('companyName'),
        contactName: formData.get('contactName'),
        workEmail: formData.get('workEmail'),
        phone: formData.get('phone'),
        track: formData.get('track'),
        teamSize: formData.get('teamSize'),
        challenges: formData.get('challenges')
      }
    }

    const { companyName, contactName, workEmail, phone, track, teamSize, challenges } = body

    if (!companyName || !contactName || !workEmail || !phone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // 1. Save to Firestore in botmartz-main
    const docRef = await adminDb.collection('academy_corporate_inquiries').add({
      companyName,
      contactName,
      workEmail,
      phone,
      track: track || 'technical',
      teamSize: teamSize || '10-25',
      challenges: challenges || '',
      status: 'new',
      source: 'corporate-training-landing',
      createdAt: FieldValue.serverTimestamp()
    })

    // 2. Send email notification if configured
    try {
      if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
        await transporter.sendMail({
          from: `"Botmartz Enterprise" <${process.env.EMAIL_USER}>`,
          to: process.env.EMAIL_USER,
          subject: `⚡ New Corporate AI Training Inquiry: ${companyName} (${teamSize} Seats)`,
          text: `New Enterprise Training Request:\n\nCompany: ${companyName}\nContact: ${contactName}\nEmail: ${workEmail}\nPhone: ${phone}\nTrack: ${track}\nTeam Size: ${teamSize}\nObjectives: ${challenges}\n\nDocument ID: ${docRef.id}`,
        })
      }
    } catch (mailErr) {
      console.warn('Corporate email notification skipped:', mailErr)
    }

    // Redirect to thank you / confirmation or return JSON
    if (!contentType.includes('application/json')) {
      return NextResponse.redirect(new URL('/academy/corporate-training?submitted=true', request.url))
    }

    return NextResponse.json({
      success: true,
      message: 'Corporate inquiry submitted successfully',
      id: docRef.id
    })
  } catch (error: any) {
    console.error('Corporate inquiry error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
