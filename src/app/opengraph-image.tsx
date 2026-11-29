import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Nellai Abiram, developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/*
 * Share card in the site's dark theme: a stippled off-white tree and brush on
 * a #121212 panel (scripts/og-scene.py -> public/images/og-scene.png). Name in
 * Geist Mono (semibold, tight tracking), role in the same face, muted.
 */
const FG = "#ededed"; // site --fg
const MUTED = "rgba(237, 237, 237, 0.5)";
const PAD = 28; // panel inset baked into og-scene.png

export default async function OpengraphImage() {
  const root = process.cwd();
  const [scene, avatar, medium, regular] = await Promise.all([
    readFile(join(root, "public/images/og-scene.png")),
    readFile(join(root, "public/images/avatar-og.png")),
    readFile(join(root, "node_modules/geist/dist/fonts/geist-mono/GeistMono-SemiBold.ttf")),
    readFile(join(root, "node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.ttf")),
  ]);
  const sceneSrc = `data:image/png;base64,${scene.toString("base64")}`;
  const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ position: "relative", display: "flex", width: "100%", height: "100%", fontFamily: "Geist Mono" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sceneSrc} width={size.width} height={size.height} alt="" style={{ position: "absolute", inset: 0 }} />

        <div
          style={{
            position: "absolute",
            left: PAD + 72,
            top: PAD + 92,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            width={76}
            height={76}
            alt=""
            style={{ borderRadius: 999, border: "2px solid rgba(237, 237, 237, 0.16)", objectFit: "cover" }}
          />
          <div
            style={{
              marginTop: 34,
              color: FG,
              fontSize: 70,
              fontWeight: 600,
              letterSpacing: "-0.055em",
              lineHeight: 1,
            }}
          >
            Nellai Abiram
          </div>
          <div
            style={{
              marginTop: 20,
              color: MUTED,
              fontSize: 32,
              fontWeight: 400,
              letterSpacing: "-0.03em",
            }}
          >
            Developer
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist Mono", data: medium, weight: 600, style: "normal" },
        { name: "Geist Mono", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
