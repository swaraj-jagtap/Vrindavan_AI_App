import { createClient } from "@supabase/supabase-js"
import { NextRequest, NextResponse } from "next/server"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name } = body

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      )
    }

    // Check if already subscribed
    const { data: existing } = await supabase
      .from("newsletter_subscribers")
      .select("id")
      .eq("email", email)
      .single()

    if (existing) {
      return NextResponse.json(
        {
          success: true,
          message: "You are already subscribed to our newsletter!",
        },
        { status: 200 }
      )
    }

    const { data, error } = await supabase
      .from("newsletter_subscribers")
      .insert({
        email,
        name: name || null,
        status: "subscribed",
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(
      {
        success: true,
        message: "Successfully subscribed to our newsletter!",
        data,
      },
      { status: 201 }
    )
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
