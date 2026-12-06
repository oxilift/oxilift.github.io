"use client";

import { useEffect, useState } from "react";

export function InstallCommand({ command }: { command: string }) {
  const [canCopy, setCanCopy] = useState(false);
  const [result, setResult] = useState<"idle" | "copied" | "denied">("idle");

  useEffect(() => {
    setCanCopy(typeof navigator.clipboard?.writeText === "function");
  }, []);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setResult("copied");
    } catch {
      setResult("denied");
    }
  }

  return (
    <>
      <div className="command-line">
        <div className="command-scroll" role="region" aria-label="Terminal command" tabIndex={0}>
          <code>{command}</code>
        </div>
        {canCopy && (
          <button type="button" className="button" onClick={copyCommand} onBlur={() => setResult("idle")}>
            {result === "copied" ? "Copied" : "Copy command"}
          </button>
        )}
      </div>
      <span role="status" className={result === "copied" ? "sr-only" : "copy-status"}>
        {result === "copied" && "Install command copied to clipboard."}
        {result === "denied" && "Select the command and copy it manually."}
      </span>
    </>
  );
}
