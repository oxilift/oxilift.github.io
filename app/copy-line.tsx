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

  return (
    <>
      <div className="command-line">
        <code>
          {text.split(/(?<=[/|])(?!\/)/).map((part, index) => (
            <Fragment key={index}>{index > 0 && <wbr />}{part}</Fragment>
          ))}
        </code>
        <button type="button" className="button" onClick={copyText}>
          {result === "copied" ? "Copied" : `Copy ${label}`}
        </button>
      </div>
      <span role="status" className={result === "copied" ? "sr-only" : "copy-status"}>
        {result === "copied" && `${label === "command" ? "Install command" : "Update source"} copied to clipboard.`}
        {result === "denied" && `Select the ${label} and copy it manually.`}
      </span>
    </>
  );
}
