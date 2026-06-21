"use client";

import { Inter, Satisfy } from "next/font/google";
import "./globals.css";
import { useEffect, useState } from "react";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const satisfy = Satisfy({ weight: "400", variable: "--font-satisfy", subsets: ["latin"] });

interface GlobalErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function GlobalError({ error, unstable_retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error("[Shakumbhari Global Error]", error);
  }, [error]);

  const [retrying, setRetrying] = useState(false);

  function handleRetry() {
    if (retrying) return;
    setRetrying(true);
    setTimeout(() => {
      setRetrying(false);
      unstable_retry();
    }, 1200);
  }

  return (
    <html
      lang="en"
      className={`${inter.variable} ${satisfy.variable} h-full antialiased`}
    >
      <head>
        <title>Critical Error | Shakumbhari Clothing</title>
      </head>
      <body
        className="min-h-screen bg-[#fff5f7] text-[#2f2f2f] flex flex-col items-center justify-center p-6"
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
      >
        {/* Background blobs */}
        <div
          aria-hidden
          style={{
            position: "fixed",
            inset: 0,
            overflow: "hidden",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-10rem",
              left: "-10rem",
              width: "30rem",
              height: "30rem",
              background: "radial-gradient(circle, rgba(236,72,153,0.12), transparent 70%)",
              borderRadius: "50%",
              filter: "blur(60px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-10rem",
              right: "-10rem",
              width: "30rem",
              height: "30rem",
              background: "radial-gradient(circle, rgba(219,39,119,0.1), transparent 70%)",
              borderRadius: "50%",
              filter: "blur(60px)",
            }}
          />
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            maxWidth: "36rem",
            width: "100%",
            animation: "fadeSlideUp 0.7s ease-out both",
          }}
        >
          {/* Broken thread icon */}
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #fce7f3, #fdf2f8)",
              border: "2px solid rgba(236,72,153,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1.5rem",
              boxShadow: "0 8px 32px rgba(236,72,153,0.12)",
            }}
          >
            <svg
              width="36"
              height="36"
              fill="none"
              viewBox="0 0 24 24"
              stroke="rgba(236,72,153,0.9)"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
          </div>

          {/* Brand name */}
          <p
            style={{
              fontFamily: "var(--font-satisfy), cursive",
              fontSize: "1.1rem",
              color: "rgba(236,72,153,0.8)",
              marginBottom: "0.5rem",
              letterSpacing: "0.05em",
            }}
          >
            Shakumbhari
          </p>

          {/* Headline */}
          <h1
            style={{
              fontFamily: "var(--font-satisfy), cursive",
              fontSize: "clamp(2rem, 6vw, 3rem)",
              fontWeight: "700",
              lineHeight: "1.2",
              marginBottom: "1rem",
              background: "linear-gradient(135deg, #2f2f2f 0%, #ec4899 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Something Went Wrong
          </h1>

          <p
            style={{
              color: "#6b7280",
              fontSize: "1.0625rem",
              lineHeight: "1.7",
              marginBottom: "0.75rem",
              maxWidth: "28rem",
            }}
          >
            Our platform encountered a critical error. We&apos;re working on it.
            Please try refreshing the page.
          </p>

          {/* Error digest badge */}
          {error.digest && (
            <div
              style={{
                marginBottom: "1.5rem",
                padding: "0.5rem 1rem",
                background: "rgba(255,255,255,0.7)",
                border: "1px solid #f3d1dc",
                borderRadius: "0.75rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.75rem",
                color: "#6b7280",
                fontFamily: "monospace",
                backdropFilter: "blur(8px)",
              }}
            >
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
              </svg>
              Error ID:{" "}
              <span style={{ color: "#2f2f2f", fontWeight: 600 }}>
                {error.digest}
              </span>
            </div>
          )}

          {/* Action buttons */}
          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <button
              onClick={handleRetry}
              disabled={retrying}
              style={{
                padding: "0.875rem 2rem",
                background: retrying
                  ? "rgba(236,72,153,0.4)"
                  : "linear-gradient(135deg, #ec4899, #db2777)",
                color: "white",
                border: "none",
                borderRadius: "1rem",
                fontSize: "0.9375rem",
                fontWeight: "700",
                cursor: retrying ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                boxShadow: retrying ? "none" : "0 8px 24px rgba(236,72,153,0.3)",
                transition: "all 0.2s ease",
                fontFamily: "var(--font-inter), sans-serif",
              }}
            >
              <svg
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                style={{
                  animation: retrying ? "spin 1s linear infinite" : "none",
                }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              {retrying ? "Retrying…" : "Try Again"}
            </button>

            <a
              href="/"
              style={{
                padding: "0.875rem 2rem",
                background: "white",
                color: "#2f2f2f",
                border: "2px solid #f3d1dc",
                borderRadius: "1rem",
                fontSize: "0.9375rem",
                fontWeight: "700",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                textDecoration: "none",
                transition: "all 0.2s ease",
                fontFamily: "var(--font-inter), sans-serif",
              }}
            >
              <svg
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Go to Homepage
            </a>
          </div>

          {/* Footer */}
          <p
            style={{
              marginTop: "2rem",
              fontSize: "0.75rem",
              color: "rgba(107,114,128,0.5)",
            }}
          >
            If this persists,{" "}
            <a
              href="/contact"
              style={{
                color: "#ec4899",
                textDecoration: "none",
              }}
            >
              contact support
            </a>
            .
          </p>
        </div>

        <style>{`
          @keyframes fadeSlideUp {
            from { opacity: 0; transform: translateY(2rem); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to   { transform: rotate(360deg); }
          }
          button:hover:not(:disabled) {
            transform: translateY(-2px);
          }
          a:hover {
            border-color: rgba(236,72,153,0.4) !important;
          }
        `}</style>
      </body>
    </html>
  );
}
