import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Nellai Abiram, developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/*
 * Share card: a stippled blue scene (tree, brush, a howling wolf) on a cream
 * panel, drawn by a script into public/images/og-scene.png. The name sits in
 * the open sky on the left, set in the same ink as the art.
 */
const INK = "#1f4f9e"; // deep blue: the name
const INK_SOFT = "#3a80e6"; // the stipple blue: the role
const PAD = 28; // panel inset baked into og-scene.png

export default async function OpengraphImage() {
  const root = process.cwd();
  const [scene, avatar, medium, regular] = await Promise.all([
    readFile(join(root, "public/images/og-scene.png")),
    readFile(join(root, "public/images/avatar-og.png")),
    readFile(join(root, "node_modules/geist/dist/fonts/geist-sans/Geist-Medium.ttf")),
    readFile(join(root, "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf")),
  ]);
  const sceneSrc = `data:image/png;base64,${scene.toString("base64")}`;
  const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ position: "relative", display: "flex", width: "100%", height: "100%", fontFamily: "Geist" }}>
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
            style={{ borderRadius: 999, border: `2px solid ${INK_SOFT}`, objectFit: "cover" }}
          />
          <div
            style={{
              marginTop: 34,
              color: INK,
              fontSize: 68,
              fontWeight: 500,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            Nellai Abiram
          </div>
          <div
            style={{
              marginTop: 18,
              color: INK_SOFT,
              fontSize: 36,
              fontWeight: 400,
              letterSpacing: "-0.02em",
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
        { name: "Geist", data: medium, weight: 500, style: "normal" },
        { name: "Geist", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
