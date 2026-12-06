import { LibraryPreview } from "./library-preview";

const repository = "https://github.com/Lucenx9/oxilift";
const importDemoVideo = "/assets/import-demo.mp4";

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
          <div className="intro-actions">
            <a className="button" href="#install">Install from source</a>
            <a className="demo-link" href="#import-demo">Watch the import demo</a>
          </div>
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

        <section id="import-demo" className="import-demo">
          <div>
            <h2 id="import-demo-title">See an AppImage import</h2>
            <p id="import-demo-description">
              Oxilift finds Upscayl in a watched folder, shows its file details
              and SHA-256 checksum, then installs it and opens the app’s overview.
            </p>
          </div>
          <video
            aria-labelledby="import-demo-title"
            aria-describedby="import-demo-description"
            width={1280}
            height={832}
            poster="/assets/import-demo.webp"
            preload="none"
            controls
            playsInline
            {...{ loading: "lazy" }}
          >
            <source src={importDemoVideo} type="video/mp4" />
            <a href={importDemoVideo}>Open the import demo video</a>
          </video>
        </section>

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
