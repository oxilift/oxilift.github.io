"use client";

import { Fragment, useEffect, useState } from "react";

export function CopyLine({ text, label }: { text: string; label: "command" | "source" }) {
  const [result, setResult] = useState<"idle" | "copied" | "denied">("idle");

  useEffect(() => {
    if (result !== "copied") return;
    const timeout = window.setTimeout(() => setResult("idle"), 2000);
    return () => window.clearTimeout(timeout);
  }, [result]);

  async function copyText() {
    setResult("idle");
    try {
      await navigator.clipboard.writeText(text);
      setResult("copied");
    } catch {
      setResult("denied");
    }
  }

  const isCopied = result === "copied";

  return (
    <>
      <div className="command-line">
        <code>
          {text.split(/(?<=[/|])(?!\/)/).map((part, index) => (
            <Fragment key={index}>{index > 0 && <wbr />}{part}</Fragment>
          ))}
        </code>
        <button
          type="button"
          className="button"
          data-copied={isCopied || undefined}
          onClick={copyText}
        >
          <span className="copy-icon" aria-hidden="true">
            <svg
              className="icon-copy"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <svg
              className="icon-check"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <span>{isCopied ? "Copied" : `Copy ${label}`}</span>
        </button>
      </div>
      <span role="status" className={isCopied ? "sr-only" : "copy-status"}>
        {isCopied && `${label === "command" ? "Install command" : "Update source"} copied to clipboard.`}
        {result === "denied" && `Select the ${label} and copy it manually.`}
      </span>
    </>
  );
}
