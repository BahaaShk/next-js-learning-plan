import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js 20-Hour Mastery Plan",
  description:
    "A comprehensive, interactive learning roadmap for mastering Next.js in 20 hours. 10 sessions covering routing, components, data fetching, auth, database, and deployment.",
  keywords: [
    "Next.js",
    "React",
    "learning plan",
    "tutorial",
    "web development",
  ],
  authors: [{ name: "Learning Plan" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
