"use client";

import { useRef, type ModifierKey, type MouseEvent } from "react";

const navigationModifiers: ModifierKey[] = ["Meta", "Control", "Shift", "Alt"];
const screenshots = { light: "/assets/library.png", dark: "/assets/library-dark.png" } as const;
const description = "Oxilift lists each AppImage with its version, update source, and integration status.";

function LibraryScreenshot({ priority }: { priority?: "high" }) {
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet={screenshots.dark} />
      <img src={screenshots.light} width={1100} height={750} fetchPriority={priority} alt={description} />
    </picture>
  );
}

export function LibraryPreview() {
  const dialog = useRef<HTMLDialogElement>(null);

  function openPreview(event: MouseEvent<HTMLAnchorElement>) {
    if (navigationModifiers.some(key => event.getModifierState(key))) return;
    if (!dialog.current?.showModal) return;

    event.preventDefault();
    dialog.current.showModal();
  }

  return (
    <>
      <figure>
        <div className="frame">
          <LibraryScreenshot priority="high" />
          {Object.entries(screenshots).map(([theme, href]) => (
            <a key={theme} className={theme + "-link"} href={href} onClick={openPreview} aria-haspopup="dialog">
              View full-size screenshot
            </a>
          ))}
        </div>
        <figcaption>A sample Oxilift library.</figcaption>
      </figure>
      <dialog ref={dialog} aria-labelledby="preview-title">
        <div className="preview-toolbar">
          <h2 id="preview-title">Oxilift library</h2>
          <form method="dialog"><button autoFocus>Close</button></form>
        </div>
        <div className="preview-scroll" tabIndex={0} role="region" aria-label="Full-size screenshot">
          <LibraryScreenshot />
        </div>
      </dialog>
    </>
  );
}
