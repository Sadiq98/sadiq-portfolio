export const dynamic = "force-static";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 16,
          background: "linear-gradient(135deg,#818cf8,#34d399)",
          color: "#fff",
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        {site.initials}
      </div>
    ),
    size,
  );
}
