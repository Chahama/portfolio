import { ImageResponse } from "next/og";

import { profile } from "@/content/profile";

export const alt = `${profile.fullName}, ${profile.specialization} student at ${profile.school}`;
// Edge runtime: rendered on demand and cached as immutable. (The Node.js renderer in Next 14
// fails to load its bundled fonts on Windows, so Edge also keeps local builds working.)
export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COLORS = {
  paper: "#14161B",
  surface: "#1B1E25",
  line: "#2B2F39",
  text: "#E6E8EE",
  muted: "#9BA2B2",
  indigo: "#8E8CF8",
};

const STAGES = ["Receive", "Orchestrate", "Extract", "Review", "Monitor"];
const STAGE_WIDTH = 160;

/**
 * Fetches a TrueType subset of a Google font for the given text.
 * Returns null (and the default font is used) if the network is unavailable at build time.
 */
async function loadGoogleFont(family: string, weight: number, text: string) {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const headline = `${profile.familyName} ${profile.givenName}`;
  const [bold, regular] = await Promise.all([
    loadGoogleFont("Bricolage Grotesque", 700, headline),
    loadGoogleFont(
      "Bricolage Grotesque",
      400,
      `${profile.specialization} student at ${profile.school}${STAGES.join("")}`,
    ),
  ]);

  const fonts = [
    bold && { name: "Bricolage", data: bold, weight: 700 as const, style: "normal" as const },
    regular && { name: "Bricolage", data: regular, weight: 400 as const, style: "normal" as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: COLORS.paper,
        color: COLORS.text,
        fontFamily: fonts.length ? "Bricolage" : undefined,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 104,
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: "-0.04em",
          }}
        >
          <span>{profile.familyName}</span>
          <span>{profile.givenName}</span>
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 34, color: COLORS.muted }}>
          {`${profile.specialization} student at ${profile.school}`}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          position: "relative",
          margin: "0 -40px",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: STAGE_WIDTH / 2,
            right: STAGE_WIDTH / 2,
            top: 19,
            height: 3,
            background: COLORS.indigo,
          }}
        />
        {STAGES.map((stage, i) => (
          <div
            key={stage}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: STAGE_WIDTH,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                border: `3px solid ${COLORS.indigo}`,
                background: i === STAGES.length - 1 ? COLORS.indigo : COLORS.surface,
              }}
            />
            <span style={{ marginTop: 14, fontSize: 24, color: COLORS.muted }}>{stage}</span>
          </div>
        ))}
      </div>
    </div>,
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
