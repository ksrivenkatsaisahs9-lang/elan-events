import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/client';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Validation
    if (!body.name || !body.email || !body.eventType || !body.message) {
      return NextResponse.json(
        { success: false, message: 'Please provide all required fields (name, email, occasion, message).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const supabase = createClient();

    // 2. Insert into Supabase inquiries table (Public INSERT allowed by RLS)
    const { error } = await supabase
      .from('inquiries')
      .insert([
        {
          name: body.name.trim(),
          email: body.email.trim(),
          phone: body.phone ? body.phone.trim() : null,
          event_type: body.eventType,
          event_date: body.eventDate || null,
          location: body.location || null,
          guest_count: body.guestCount || null,
          budget_range: body.budgetRange || null,
          message: body.message.trim(),
          referral_source: body.referralSource || null,
          status: 'NEW',
          created_at: new Date().toISOString(),
        },
      ]);

    if (error) {
      return NextResponse.json(
        { success: false, message: 'Unable to submit inquiry at this time. Please contact us directly.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Inquiry received successfully. Our executive team will respond within 24 hours.',
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Internal server error processing commission brief.' },
      { status: 500 }
    );
  }
}
