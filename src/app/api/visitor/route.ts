import { NextResponse } from 'next/server'

export async function GET() {
  const url = process.env.KV_REST_API_URL
  const token = process.env.KV_REST_API_TOKEN

  if (!url || !token) {
    return NextResponse.json({ count: null })
  }

  try {
    const res = await fetch(`${url}/incr/portfolio_visitor_count`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await res.json()
    return NextResponse.json({ count: data.result })
  } catch {
    return NextResponse.json({ count: null })
  }
}
