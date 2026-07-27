import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

const KV_KEY = 'portfolio_visitor_count'

async function kvGet(url: string, token: string) {
  const res = await fetch(`${url}/get/${KV_KEY}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  const data = await res.json()
  return data.result !== null ? parseInt(data.result, 10) : null
}

async function kvIncr(url: string, token: string) {
  const res = await fetch(`${url}/incr/${KV_KEY}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  const data = await res.json()
  return data.result
}

export async function GET() {
  const url = process.env.KV_REST_API_URL
  const token = process.env.KV_REST_API_TOKEN

  if (!url || !token) {
    return NextResponse.json({ count: null })
  }

  try {
    const cookieStore = await cookies()
    const visited = cookieStore.get('portfolio_visited')

    if (!visited) {
      const count = await kvIncr(url, token)
      const response = NextResponse.json({ count })
      response.cookies.set('portfolio_visited', 'true', {
        maxAge: 60 * 60 * 24 * 365,
        path: '/',
        sameSite: 'lax',
      })
      return response
    }

    const count = await kvGet(url, token)
    return NextResponse.json({ count: count ?? 0 })
  } catch {
    return NextResponse.json({ count: null })
  }
}
