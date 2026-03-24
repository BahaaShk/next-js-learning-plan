"use client";

import { useState } from "react";

const sessions = [
  {
    id: 1,
    title: "Next.js Mental Model & Setup",
    subtitle: "How Next.js thinks differently from React",
    hours: "Hours 1–2",
    color: "#FF6B35",
    keyTopics: [
      "What Next.js adds over React (routing, SSR, file system)",
      "App Router vs Pages Router — know the difference",
      "Create your first app with `create-next-app`",
      "Folder structure: app/, public/, components/",
      "Running dev server, understanding hot reload",
    ],
    resources: [
      {
        label: "Next.js Docs — Getting Started",
        url: "https://nextjs.org/docs/getting-started/installation",
      },
      {
        label: "Official Next.js Learn Course (free)",
        url: "https://nextjs.org/learn",
      },
      {
        label: "Fireship — Next.js in 100 Seconds",
        url: "https://www.youtube.com/watch?v=Sklc_fQBmcs",
      },
    ],
    review:
      "Can you explain what problem Next.js solves? Create a blank app and identify what every folder does.",
    why: "You can't go fast without the right mental model. Most beginners waste hours because they don't understand the App Router shift.",
  },
  {
    id: 2,
    title: "File-Based Routing (App Router)",
    subtitle: "The core superpower of Next.js",
    hours: "Hours 3–4",
    color: "#F7B731",
    keyTopics: [
      "app/page.tsx → your route",
      "Nested routes: app/about/page.tsx",
      "Dynamic routes: app/blog/[slug]/page.tsx",
      "Route groups: (marketing)/ vs (dashboard)/",
      "layout.tsx — shared UI that wraps pages",
      "loading.tsx and error.tsx — automatic UI states",
    ],
    resources: [
      {
        label: "Next.js Docs — Routing Fundamentals",
        url: "https://nextjs.org/docs/app/building-your-application/routing",
      },
      {
        label: "Vercel — App Router Deep Dive (video)",
        url: "https://www.youtube.com/watch?v=DrxiNfbr63s",
      },
    ],
    review:
      "Build a mini-site with Home, About, and a Blog with 3 dynamic post pages. Add a shared navbar via layout.tsx.",
    why: "Routing IS the app. Once you master file-based routing, you can scaffold any project structure in minutes.",
  },
  {
    id: 3,
    title: "Server vs Client Components",
    subtitle: "The concept that changes everything",
    hours: "Hours 5–6",
    color: "#26de81",
    keyTopics: [
      "Default: all components are Server Components",
      "'use client' directive — when and why",
      "Server Components: no useState, no useEffect, but async/await!",
      "Client Components: interactivity, hooks, browser APIs",
      "The golden rule: push 'use client' as deep as possible",
      "Passing server data to client components as props",
    ],
    resources: [
      {
        label: "Next.js Docs — Server Components",
        url: "https://nextjs.org/docs/app/building-your-application/rendering/server-components",
      },
      {
        label: "Josh tried coding — Server vs Client",
        url: "https://www.youtube.com/watch?v=6aP9nyTcd44",
      },
    ],
    review:
      "Build a page that fetches data in a Server Component and passes it to an interactive Client Component (e.g. a filterable list).",
    why: "This is the most misunderstood concept in modern Next.js. Mastering it unlocks massive performance gains.",
  },
  {
    id: 4,
    title: "Data Fetching Patterns",
    subtitle: "Getting data into your app the right way",
    hours: "Hours 7–8",
    color: "#45aaf2",
    keyTopics: [
      "async/await directly in Server Components",
      "fetch() with caching options: cache, revalidate",
      "Static vs Dynamic rendering (when Next.js decides)",
      "generateStaticParams for static dynamic routes",
      "Parallel vs sequential data fetching",
      "React Suspense + loading.tsx for streaming",
    ],
    resources: [
      {
        label: "Next.js Docs — Data Fetching",
        url: "https://nextjs.org/docs/app/building-your-application/data-fetching/fetching",
      },
      {
        label: "Theo t3.gg — Data Fetching in Next.js 14",
        url: "https://www.youtube.com/watch?v=gSSsZReIFRk",
      },
    ],
    review:
      "Build a blog that fetches posts from a public API (jsonplaceholder). Static pages for each post, revalidate every 60s.",
    why: "Data fetching is 80% of real-world apps. The caching model is where Next.js earns its value.",
  },
  {
    id: 5,
    title: "Server Actions & Mutations",
    subtitle: "Forms and mutations without an API layer",
    hours: "Hours 9–10",
    color: "#a55eea",
    keyTopics: [
      "'use server' — Server Actions explained",
      "Form actions: <form action={serverAction}>",
      "useFormStatus and useOptimistic hooks",
      "Revalidating data after mutations: revalidatePath, revalidateTag",
      "Error handling in Server Actions",
      "Progressive enhancement (works without JS!)",
    ],
    resources: [
      {
        label: "Next.js Docs — Server Actions",
        url: "https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations",
      },
      {
        label: "Lee Robinson — Server Actions Deep Dive",
        url: "https://www.youtube.com/watch?v=dDpZfOQBMaU",
      },
    ],
    review:
      "Build a simple todo app: add and delete todos using Server Actions only. No useState for the list.",
    why: "Server Actions eliminate the need for a separate API for most CRUD operations. Game-changer for productivity.",
  },
  {
    id: 6,
    title: "API Routes & Route Handlers",
    subtitle: "When you do need a backend endpoint",
    hours: "Hours 11–12",
    color: "#fd9644",
    keyTopics: [
      "app/api/route.ts — the new Route Handlers",
      "GET, POST, PUT, DELETE handlers",
      "Reading request body, params, search params",
      "Returning NextResponse.json()",
      "When to use Route Handlers vs Server Actions",
      "Middleware basics: middleware.ts",
    ],
    resources: [
      {
        label: "Next.js Docs — Route Handlers",
        url: "https://nextjs.org/docs/app/building-your-application/routing/route-handlers",
      },
      {
        label: "Next.js Docs — Middleware",
        url: "https://nextjs.org/docs/app/building-your-application/routing/middleware",
      },
    ],
    review:
      "Build a REST endpoint: GET /api/products returns a list, POST /api/products creates one. Test with Postman or Thunder Client.",
    why: "Route Handlers are your escape hatch for webhooks, third-party integrations, and when you need pure HTTP.",
  },
  {
    id: 7,
    title: "Authentication Patterns",
    subtitle: "The thing every real app needs",
    hours: "Hours 13–14",
    color: "#eb3b5a",
    keyTopics: [
      "Auth.js (NextAuth v5) setup with App Router",
      "Session management: getServerSession, useSession",
      "Protecting routes with middleware",
      "OAuth providers (GitHub/Google) in 15 minutes",
      "Credentials provider for email/password",
      "Reading user in Server Components vs Client Components",
    ],
    resources: [
      {
        label: "Auth.js Official Docs",
        url: "https://authjs.dev/getting-started/installation?framework=next.js",
      },
      {
        label: "Coding in Flow — NextAuth v5 Full Tutorial",
        url: "https://www.youtube.com/watch?v=md65iBX5Gxg",
      },
    ],
    review:
      "Add GitHub OAuth to your app. Protect a /dashboard route — unauthenticated users redirect to /login.",
    why: "Authentication is required in virtually every production app. Auth.js makes it surprisingly fast once you know the pattern.",
  },
  {
    id: 8,
    title: "Database Integration",
    subtitle: "Persisting data the modern way",
    hours: "Hours 15–16",
    color: "#0fb9b1",
    keyTopics: [
      "Prisma ORM — schema, migrate, generate",
      "Connecting to a database (SQLite locally, Postgres in prod)",
      "CRUD operations with Prisma Client",
      "Using Prisma inside Server Components and Server Actions",
      "Connection pooling with Prisma Accelerate or pg",
      "Environment variables: .env.local best practices",
    ],
    resources: [
      {
        label: "Prisma Docs — Next.js Quickstart",
        url: "https://www.prisma.io/docs/getting-started/setup-prisma/start-from-scratch/relational-databases-typescript-nextjs",
      },
      {
        label: "Traversy Media — Prisma + Next.js Crash Course",
        url: "https://www.youtube.com/watch?v=RebA5J-rlwg",
      },
    ],
    review:
      "Connect your todo app to a real SQLite database via Prisma. Todos should persist across page refreshes.",
    why: "Full-stack apps need databases. Prisma + Server Actions is the most productive stack for solo devs right now.",
  },
  {
    id: 9,
    title: "Performance & Optimization",
    subtitle: "Making it fast enough to ship",
    hours: "Hours 17–18",
    color: "#4b7bec",
    keyTopics: [
      "next/image — automatic optimization, lazy loading",
      "next/font — zero-layout-shift font loading",
      "next/link — prefetching, client-side navigation",
      "Metadata API: generateMetadata for SEO",
      "Static vs Dynamic rendering tradeoffs",
      "Bundle analysis: @next/bundle-analyzer",
    ],
    resources: [
      {
        label: "Next.js Docs — Optimizing",
        url: "https://nextjs.org/docs/app/building-your-application/optimizing",
      },
      {
        label: "Delba — Next.js Performance Patterns",
        url: "https://www.youtube.com/watch?v=SqVLqvsiAYQ",
      },
    ],
    review:
      "Audit your app: replace every <img> with next/image, add metadata to 3 pages, measure Lighthouse score before/after.",
    why: "These built-in optimizations are why you chose Next.js. They're trivial to add and have massive impact.",
  },
  {
    id: 10,
    title: "Deployment & Production",
    subtitle: "Ship it. That's the whole point.",
    hours: "Hours 19–20",
    color: "#778ca3",
    keyTopics: [
      "Deploy to Vercel in 3 minutes (push → deploy)",
      "Environment variables in production",
      "Preview deployments for every PR",
      "Custom domains and HTTPS (free on Vercel)",
      "Edge vs Node.js runtime tradeoffs",
      "Reading Vercel logs and debugging prod issues",
    ],
    resources: [
      {
        label: "Vercel Deployment Docs",
        url: "https://vercel.com/docs/deployments/overview",
      },
      {
        label: "Next.js Docs — Deploying",
        url: "https://nextjs.org/docs/app/building-your-application/deploying",
      },
    ],
    review:
      "Deploy your todo app with auth and database to Vercel. Share the live URL. You've shipped a full-stack app.",
    why: "Shipping IS the skill. A deployed app teaches you more than 10 local ones. Vercel + Next.js is the tightest deploy loop in existence.",
  },
];

export default function NextJSPlan() {
  const [activeSession, setActiveSession] = useState(null);
  const [completedSessions, setCompletedSessions] = useState(new Set());

  const toggleComplete = (id, e) => {
    e.stopPropagation();
    setCompletedSessions((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const progress = (completedSessions.size / sessions.length) * 100;

  return (
    <div
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: "#0a0a0f",
        minHeight: "100vh",
        color: "#e8e4dc",
        padding: "0",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=JetBrains+Mono:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .header-bg {
          background: linear-gradient(135deg, #0a0a0f 0%, #12121e 50%, #0a0a0f 100%);
          border-bottom: 1px solid #1e1e2e;
          position: relative;
          overflow: hidden;
        }
        .header-bg::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(ellipse at 30% 50%, rgba(255,107,53,0.06) 0%, transparent 60%),
                      radial-gradient(ellipse at 70% 50%, rgba(69,170,242,0.06) 0%, transparent 60%);
          pointer-events: none;
        }

        .session-card {
          background: #111118;
          border: 1px solid #1e1e2e;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
          overflow: hidden;
        }
        .session-card:hover {
          border-color: #2e2e45;
          background: #14141c;
          transform: translateY(-1px);
        }
        .session-card.active {
          border-color: #2e2e45;
          background: #14141c;
        }

        .session-card::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: var(--accent);
          opacity: 0.8;
        }

        .pill {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 3px 8px;
          border-radius: 2px;
          display: inline-block;
        }

        .topic-item {
          padding: 6px 0;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: #8888a0;
          border-bottom: 1px solid #1a1a28;
          line-height: 1.5;
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }
        .topic-item::before {
          content: '→';
          color: var(--accent);
          flex-shrink: 0;
          margin-top: 1px;
        }
        .topic-item:last-child { border-bottom: none; }

        .resource-link {
          display: block;
          color: #6677cc;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          text-decoration: none;
          padding: 5px 0;
          border-bottom: 1px solid #1a1a28;
          transition: color 0.15s;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .resource-link:last-child { border-bottom: none; }
        .resource-link:hover { color: #889eff; }
        .resource-link::before { content: '↗'; font-size: 10px; }

        .check-btn {
          border: 1px solid;
          background: none;
          cursor: pointer;
          border-radius: 2px;
          transition: all 0.15s;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .progress-bar {
          height: 2px;
          background: #1e1e2e;
          border-radius: 1px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #FF6B35, #45aaf2);
          border-radius: 1px;
          transition: width 0.4s ease;
        }

        .review-box {
          border-left: 3px solid var(--accent);
          padding: 12px 16px;
          background: rgba(255,255,255,0.02);
          border-radius: 0 2px 2px 0;
        }

        .expand-icon {
          transition: transform 0.2s ease;
        }
        .expand-icon.open {
          transform: rotate(180deg);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .details-panel {
          animation: fadeIn 0.2s ease;
        }

        .stat-box {
          border: 1px solid #1e1e2e;
          border-radius: 2px;
          padding: 16px;
          text-align: center;
        }
      `}</style>

      {/* Header */}
      <div className="header-bg" style={{ padding: "48px 24px 40px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div style={{ marginBottom: 12 }}>
            <span
              className="pill"
              style={{
                background: "rgba(255,107,53,0.1)",
                color: "#FF6B35",
                border: "1px solid rgba(255,107,53,0.2)",
              }}
            >
              20-Hour Intensive
            </span>
          </div>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 6vw, 56px)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: 16,
            }}
          >
            Next.js
            <br />
            <span style={{ color: "#FF6B35" }}>Mastery Plan</span>
          </h1>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              color: "#55556a",
              maxWidth: 520,
              lineHeight: 1.7,
              marginBottom: 32,
            }}
          >
            The 20% of Next.js that drives 80% of results. 10 sessions × 2 hours
            each. Focus ruthlessly. Skip nothing in this list. Skip everything
            else.
          </p>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              marginBottom: 32,
            }}
          >
            {[
              { value: "10", label: "Sessions" },
              { value: "20h", label: "Total time" },
              { value: "15m", label: "Review per session" },
              { value: `${completedSessions.size}/10`, label: "Completed" },
            ].map((s) => (
              <div key={s.label} className="stat-box" style={{ minWidth: 90 }}>
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#e8e4dc",
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10,
                    color: "#44445a",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginTop: 2,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: "#44445a",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Progress
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: "#FF6B35",
                }}
              >
                {Math.round(progress)}%
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sessions */}
      <div
        style={{ maxWidth: 860, margin: "0 auto", padding: "32px 24px 64px" }}
      >
        {/* 80/20 Principle note */}
        <div
          style={{
            border: "1px solid #1e1e2e",
            borderLeft: "3px solid #FF6B35",
            borderRadius: "0 2px 2px 0",
            padding: "14px 18px",
            marginBottom: 32,
            background: "rgba(255,107,53,0.03)",
          }}
        >
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              color: "#66667a",
              lineHeight: 1.7,
            }}
          >
            <span style={{ color: "#FF6B35" }}>The 80/20 Rule Applied:</span>{" "}
            These 10 sessions cover routing, components, data fetching, auth,
            database, and deployment — the exact skills used in 90%+ of real
            Next.js projects. Advanced topics (i18n, testing, custom webpack,
            etc.) can wait until you've shipped something.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {sessions.map((session) => {
            const isActive = activeSession === session.id;
            const isComplete = completedSessions.has(session.id);

            return (
              <div
                key={session.id}
                className={`session-card ${isActive ? "active" : ""}`}
                style={{ "--accent": session.color }}
                onClick={() => setActiveSession(isActive ? null : session.id)}
              >
                {/* Card header */}
                <div
                  style={{
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  {/* Session number */}
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 28,
                      fontWeight: 900,
                      color: isComplete ? session.color : "#22222e",
                      minWidth: 36,
                      lineHeight: 1,
                      transition: "color 0.2s",
                    }}
                  >
                    {String(session.id).padStart(2, "0")}
                  </div>

                  {/* Title block */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: 16,
                          fontWeight: 700,
                          color: "#e8e4dc",
                          lineHeight: 1.3,
                        }}
                      >
                        {session.title}
                      </span>
                      <span
                        className="pill"
                        style={{
                          background: `${session.color}15`,
                          color: session.color,
                          border: `1px solid ${session.color}30`,
                        }}
                      >
                        {session.hours}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 11,
                        color: "#44445a",
                        marginTop: 3,
                      }}
                    >
                      {session.subtitle}
                    </div>
                  </div>

                  {/* Right controls */}
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <button
                      className="check-btn"
                      onClick={(e) => toggleComplete(session.id, e)}
                      style={{
                        width: 26,
                        height: 26,
                        borderColor: isComplete ? session.color : "#2e2e45",
                        color: isComplete ? session.color : "#2e2e45",
                        background: isComplete
                          ? `${session.color}15`
                          : "transparent",
                      }}
                      title={isComplete ? "Mark incomplete" : "Mark complete"}
                    >
                      {isComplete ? "✓" : ""}
                    </button>

                    <svg
                      className={`expand-icon ${isActive ? "open" : ""}`}
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      style={{ color: "#33334a" }}
                    >
                      <path
                        d="M2 5l5 5 5-5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                {/* Expanded details */}
                {isActive && (
                  <div
                    className="details-panel"
                    style={{ borderTop: "1px solid #1a1a28" }}
                  >
                    <div
                      style={{
                        padding: "20px",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 20,
                      }}
                    >
                      {/* Key Topics */}
                      <div>
                        <div
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 10,
                            color: "#44445a",
                            textTransform: "uppercase",
                            letterSpacing: "0.12em",
                            marginBottom: 10,
                          }}
                        >
                          Key Topics
                        </div>
                        <div>
                          {session.keyTopics.map((t, i) => (
                            <div key={i} className="topic-item">
                              {t}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Resources + Review */}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 20,
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: 10,
                              color: "#44445a",
                              textTransform: "uppercase",
                              letterSpacing: "0.12em",
                              marginBottom: 10,
                            }}
                          >
                            Resources
                          </div>
                          <div>
                            {session.resources.map((r, i) => (
                              <a
                                key={i}
                                href={r.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="resource-link"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {r.label}
                              </a>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: 10,
                              color: "#44445a",
                              textTransform: "uppercase",
                              letterSpacing: "0.12em",
                              marginBottom: 10,
                            }}
                          >
                            15-Min Review Challenge
                          </div>
                          <div
                            className="review-box"
                            style={{ "--accent": session.color }}
                          >
                            <p
                              style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: 11,
                                color: "#8888a0",
                                lineHeight: 1.7,
                              }}
                            >
                              {session.review}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Why this matters */}
                    <div
                      style={{
                        borderTop: "1px solid #1a1a28",
                        padding: "12px 20px",
                        display: "flex",
                        gap: 10,
                        alignItems: "flex-start",
                        background: "rgba(255,255,255,0.01)",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 10,
                          color: session.color,
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          flexShrink: 0,
                          paddingTop: 1,
                        }}
                      >
                        Why
                      </span>
                      <p
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 11,
                          color: "#55556a",
                          lineHeight: 1.7,
                        }}
                      >
                        {session.why}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: 48,
            paddingTop: 32,
            borderTop: "1px solid #1a1a28",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          <div
            style={{
              border: "1px solid #1e1e2e",
              borderRadius: 2,
              padding: "20px",
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 16,
                fontWeight: 700,
                color: "#e8e4dc",
                marginBottom: 10,
              }}
            >
              Daily Schedule
            </div>
            {[
              ["Days 1–5", "1 session per day", "2h focused work"],
              ["Days 6–10", "1 session per day", "2h focused work"],
              [
                "End of week 2",
                "Build 1 full-stack app",
                "Use everything you learned",
              ],
            ].map(([day, label, sub]) => (
              <div
                key={day}
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                  padding: "7px 0",
                  borderBottom: "1px solid #1a1a28",
                }}
              >
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10,
                    color: "#FF6B35",
                    minWidth: 70,
                  }}
                >
                  {day}
                </span>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    color: "#8888a0",
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10,
                    color: "#44445a",
                    marginLeft: "auto",
                  }}
                >
                  {sub}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              border: "1px solid #1e1e2e",
              borderRadius: 2,
              padding: "20px",
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 16,
                fontWeight: 700,
                color: "#e8e4dc",
                marginBottom: 10,
              }}
            >
              The Final Project
            </div>
            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: "#55556a",
                lineHeight: 1.8,
              }}
            >
              After session 10, build a full-stack app from scratch: Auth +
              Database + CRUD + Deploy. Suggestions:
            </p>
            <div style={{ marginTop: 8 }}>
              {[
                "Link shortener",
                "Bookmark manager",
                "Simple CMS blog",
                "Expense tracker",
              ].map((p) => (
                <div
                  key={p}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    color: "#8888a0",
                    padding: "4px 0",
                    display: "flex",
                    gap: 8,
                  }}
                >
                  <span style={{ color: "#FF6B35" }}>→</span> {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
