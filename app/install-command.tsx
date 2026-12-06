"use client";

import { Fragment, useEffect, useState } from "react";

export function InstallCommand({ command }: { command: string }) {
  const [result, setResult] = useState<"idle" | "copied" | "denied">("idle");

  useEffect(() => {
    if (result !== "copied") return;
    const timeout = window.setTimeout(() => setResult("idle"), 2000);
    return () => window.clearTimeout(timeout);
  }, [result]);

  async function copyCommand() {
    setResult("idle");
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
        <code>
          {command.split(/(?<=\/)(?!\/)/).map((part, index) => (
            <Fragment key={index}>{index > 0 && <wbr />}{part}</Fragment>
          ))}
        </code>
        <button type="button" className="button" onClick={copyCommand}>
          {result === "copied" ? "Copied" : "Copy command"}
        </button>
      </div>
      <span role="status" className={result === "copied" ? "sr-only" : "copy-status"}>
        {result === "copied" && "Install command copied to clipboard."}
        {result === "denied" && "Select the command and copy it manually."}
      </span>
    </>
  );
}
