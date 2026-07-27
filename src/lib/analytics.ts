export type AnalyticsData = {
  visitors: number
  sessions: number
  views: number
}

export async function fetchAnalytics(): Promise<AnalyticsData | null> {
  const clientId = process.env.OPENPANEL_CLIENT_ID

  if (!clientId) {
    return null
  }

  try {
    const response = await fetch(
      `https://api.openpanel.dev/v1/stats?client_id=${clientId}`,
      { next: { revalidate: 3600 } }
    )

    if (!response.ok) return null

    const data = await response.json()
    return {
      visitors: data.visitors ?? 0,
      sessions: data.sessions ?? 0,
      views: data.views ?? 0,
    }
  } catch {
    return null
  }
}
