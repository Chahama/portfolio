import { ImageResponse } from "next/og";

// Edge runtime: rendered on demand and cached as immutable. (The Node.js renderer in Next 14
// fails to load its bundled fonts on Windows, so Edge also keeps local builds working.)
export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same mark as app/icon.svg, rendered as a PNG for iOS home screens.
export default function AppleIcon() {
  const dot = { width: 30, height: 30, borderRadius: 15, background: "#FFFFFF" };
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#4338CA",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: 15,
            right: 15,
            top: 12,
            height: 6,
            borderRadius: 3,
            background: "#FFFFFF",
          }}
        />
        <div style={dot} />
        <div style={{ ...dot, marginLeft: 20 }} />
        <div style={{ ...dot, marginLeft: 20 }} />
      </div>
    </div>,
    size,
  );
}
