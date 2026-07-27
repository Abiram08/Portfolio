import { NextResponse } from 'next/server'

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

export async function GET(req: Request) {
  const url = process.env.KV_REST_API_URL
  const token = process.env.KV_REST_API_TOKEN

  if (!url || !token) {
    return NextResponse.json({ count: null })
  }

  try {
    const { searchParams } = new URL(req.url)
    const register = searchParams.get('register') === 'true'

    if (register) {
      const count = await kvIncr(url, token)
      return NextResponse.json({ count })
    }

    const count = await kvGet(url, token)
    return NextResponse.json({ count: count ?? 0 })
  } catch {
    return NextResponse.json({ count: null })
  }
}
