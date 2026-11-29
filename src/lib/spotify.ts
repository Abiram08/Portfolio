export type NowPlaying = {
  title: string;
  artists: string;
  url: string;
};

/** Recently played track. Null when Spotify isn't configured or the request fails. */
export async function getNowPlaying(): Promise<NowPlaying | null> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) return null;

  try {
    const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
      cache: "no-store",
    });
    if (!tokenRes.ok) return null;

    const token = (await tokenRes.json()) as { access_token?: string };
    if (!token.access_token) return null;

    const recent = await fetch(
      "https://api.spotify.com/v1/me/player/recently-played?limit=1",
      {
        headers: { Authorization: `Bearer ${token.access_token}` },
        next: { revalidate: 60 },
      },
    );
    if (!recent.ok) return null;

    const data = (await recent.json()) as {
      items?: {
        track?: {
          name?: string;
          external_urls?: { spotify?: string };
          artists?: { name: string }[];
        };
      }[];
    };
    const track = data.items?.[0]?.track;
    if (!track?.name) return null;

    return {
      title: track.name,
      artists: (track.artists ?? []).map((artist) => artist.name).join(", "),
      url: track.external_urls?.spotify ?? "https://open.spotify.com",
    };
  } catch {
    return null;
  }
}
