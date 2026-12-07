"use client";

import { useRef, useState, type ModifierKey, type MouseEvent, type PointerEvent } from "react";

const navigationModifiers: ModifierKey[] = ["Meta", "Control", "Shift", "Alt"];

function isOutsideDialog(event: PointerEvent<HTMLDialogElement>, element: HTMLDialogElement) {
  const rect = element.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}
const captureRevision = "44e2285";
const screenshots = {
  light: {
    full: `/assets/library.png?v=${captureRevision}`,
    large: `/assets/library.webp?v=${captureRevision}`,
    small: `/assets/library-small.webp?v=${captureRevision}`,
  },
  dark: {
    full: `/assets/library-dark.png?v=${captureRevision}`,
    large: `/assets/library-dark.webp?v=${captureRevision}`,
    small: `/assets/library-dark-small.webp?v=${captureRevision}`,
  },
};
const description = "The Oxilift library lists installed AppImages alongside files ready to import from watched folders.";
const previewSizes = "(min-width: 62rem) 55rem, 90vw";

function LibraryScreenshot({ fullSize = false }: { fullSize?: boolean }) {
  const { light, dark } = screenshots;

  return (
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcSet={fullSize ? dark.full : `${dark.small} 720w, ${dark.large} 1100w`}
        sizes={fullSize ? undefined : previewSizes}
      />
      <img
        src={light.full}
        srcSet={fullSize ? undefined : `${light.small} 720w, ${light.large} 1100w`}
        sizes={fullSize ? undefined : previewSizes}
        width={1100}
        height={750}
        fetchPriority={fullSize ? undefined : "high"}
        alt={description}
      />
    </picture>
  );
}

export function LibraryPreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pressedOutside = useRef(false);
  const [hasOpened, setHasOpened] = useState(false);

  function openPreview(event: MouseEvent<HTMLAnchorElement>) {
    if (navigationModifiers.some(key => event.getModifierState(key))) return;
    if (!dialog.current?.showModal) return;

    event.preventDefault();
    setHasOpened(true);
    dialog.current.showModal();
  }

  function handleDialogPointerDown(event: PointerEvent<HTMLDialogElement>) {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    pressedOutside.current = isOutsideDialog(event, event.currentTarget);
  }

  function handleDialogPointerUp(event: PointerEvent<HTMLDialogElement>) {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    if (pressedOutside.current && isOutsideDialog(event, event.currentTarget)) {
      event.currentTarget.close();
    }
    pressedOutside.current = false;
  }

  return (
    <>
      <figure className="library">
        <div className="library-stage">
          <LibraryScreenshot />
        </div>
        <figcaption className="library-caption">
          <span>A sample Oxilift library</span>
          {Object.entries(screenshots).map(([theme, { full }]) => (
            <a key={theme} className={theme + "-link"} href={full} onClick={openPreview} aria-haspopup="dialog">
              View full-size screenshot
            </a>
          ))}
        </figcaption>
      </figure>

      <dialog
        ref={dialog}
        aria-labelledby="preview-title"
        closedby="any"
        onPointerDown={handleDialogPointerDown}
        onPointerUp={handleDialogPointerUp}
      >
        <div className="preview-toolbar">
          <h2 id="preview-title">Oxilift library</h2>
          <form method="dialog">
            <button type="submit" className="button button-quiet" autoFocus>Close</button>
          </form>
        </div>
        <div className="preview-scroll" tabIndex={0} role="region" aria-label="Full-size screenshot">
          {hasOpened && <LibraryScreenshot fullSize />}
        </div>
      </dialog>
    </>
  );
}
