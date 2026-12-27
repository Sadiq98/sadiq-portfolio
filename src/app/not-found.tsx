import type { Metadata } from "next";
import Link from "next/link";
import ui from "@/data/ui.json";

export const metadata: Metadata = {
  title: ui.notFound.title,
  description: ui.notFound.description,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="wrap not-found" aria-labelledby="not-found-title">
      <div>
        <p className="not-found-code">{ui.notFound.code}</p>
        <h1 id="not-found-title">{ui.notFound.title}</h1>
        <p className="not-found-description">{ui.notFound.description}</p>
        <Link className="btn p" href="/">
          {ui.notFound.home}
        </Link>
      </div>
    </main>
  );
}
