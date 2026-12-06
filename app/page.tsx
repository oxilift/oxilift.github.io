import { LibraryPreview } from "./library-preview";

const repository = "https://github.com/Lucenx9/oxilift";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#headline">Skip to content</a>
      <header className="site-header wrap">
        <a className="brand" href="/">
          <img src="/assets/oxilift.png" width={36} height={36} alt="" />
          Oxilift
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#install">Install</a>
          <a href={repository}>GitHub</a>
        </nav>
      </header>

      <main className="wrap">
        <section className="intro">
          <h1 id="headline" tabIndex={-1}>Your AppImages in one place.</h1>
          <p>
            Manage AppImages on Linux. Add them to your desktop menu, check
            for updates, and restore earlier versions.
          </p>
          <a className="button" href="#install">Install from source</a>
        </section>

        <LibraryPreview />

        <ul className="features" role="list">
          <li>
            <h2>Drop in an AppImage</h2>
            <p>Review its details before installing, then launch it from your desktop app menu.</p>
          </li>
          <li>
            <h2>Find updates</h2>
            <p>See which apps can be updated and where each update comes from.</p>
          </li>
          <li>
            <h2>Restore a version</h2>
            <p>Switch back to a version you kept when an update causes problems.</p>
          </li>
        </ul>

        <section id="install" className="install">
          <div>
            <h2>Install Oxilift</h2>
            <p>Oxilift is in development. You can build and install it from source on Linux.</p>
          </div>
          <a className="button" href={repository + "#from-source"}>Read the installation guide</a>
        </section>
      </main>

      <footer className="site-footer wrap">
        <a href={repository + "/blob/main/LICENSE"}>GPL-3.0-or-later</a>
        <a href={repository + "/issues"}>Report an issue</a>
      </footer>
    </>
  );
}
