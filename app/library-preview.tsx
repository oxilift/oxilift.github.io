"use client";

import { useRef, type ModifierKey, type MouseEvent } from "react";

const navigationModifiers: ModifierKey[] = ["Meta", "Control", "Shift", "Alt"];
const screenshot = "/assets/library.png";
const description = "Oxilift lists each AppImage with its version, update source, and integration status.";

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
        <a className="frame" href={screenshot} onClick={openPreview} aria-haspopup="dialog">
          <img src={screenshot} width={1100} height={750} fetchPriority="high" alt={description} />
          <span>View full-size screenshot</span>
        </a>
        <figcaption>A sample Oxilift library.</figcaption>
      </figure>
      <dialog ref={dialog} aria-labelledby="preview-title">
        <div className="preview-toolbar">
          <h2 id="preview-title">Oxilift library</h2>
          <form method="dialog"><button autoFocus>Close</button></form>
        </div>
        <div className="preview-scroll" tabIndex={0} role="region" aria-label="Full-size screenshot">
          <img src={screenshot} width={1100} height={750} alt={description} />
        </div>
      </dialog>
    </>
  );
}
