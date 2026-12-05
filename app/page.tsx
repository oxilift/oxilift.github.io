import { LibraryPreview } from "./library-preview";

export default function Home() {
  return (
    <>
      <header>
        <a className="brand" href="/">
          <img src="/assets/oxilift.png" width={44} height={44} alt="" />
          Oxilift
        </a>
        <a href="https://github.com/oxilift">GitHub</a>
      </header>
      <main>
        <section className="intro" aria-labelledby="headline">
          <div>
            <h1 id="headline">Your AppImages in one place.</h1>
            <p>
              Drop an AppImage into Oxilift to add it to your Linux app menu.
              Launch apps from your library, check for updates, or roll back to
              an earlier version.
            </p>
            <small>Oxilift for Linux is in development.</small>
          </div>
          <LibraryPreview />
        </section>
      </main>
    </>
  );
}
