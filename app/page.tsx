import type { Metadata } from "next";
import { capture } from "./capture";
import { CopyLine } from "./copy-line";
import { LibraryPreview } from "./library-preview";
import { UpdateGuide } from "./update-guide";

const repository = "https://github.com/Lucenx9/oxilift";
const releases = repository + "/releases";
const installer = releases + "/latest/download/setup.sh";
const installCommand = `curl -fsSL ${installer} | sh`;
const importDemoVideo = capture("import-demo.mp4");

const homepage = "https://oxilift.github.io/";
const title = "Oxilift · AppImage manager for Linux";
const description = "Manage and update AppImages on Linux with Oxilift. Review files before importing, add apps to your desktop menu, and roll back to kept versions.";
const screenshot = new URL(capture("library.png"), homepage).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: homepage },
  openGraph: {
    type: "website",
    siteName: "Oxilift",
    url: homepage,
    title,
    description,
    images: [{ url: screenshot, width: 1280, height: 832, alt: "Installed AppImages in the Oxilift library’s grid view" }],
  },
  twitter: { card: "summary_large_image" },
};

const application = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Oxilift",
  url: homepage,
  description,
  operatingSystem: "Linux",
  applicationCategory: "UtilitiesApplication",
  screenshot,
  installUrl: homepage + "#install",
  license: repository + "/blob/main/LICENSE",
  isAccessibleForFree: true,
};

function Hero() {
  return (
    <section className="hero" aria-labelledby="headline">
      <div className="intro">
        <h1 id="headline" tabIndex={-1}>Your AppImages in one place.</h1>
        <p>
          Oxilift is an open-source AppImage manager for Linux. Add apps to your
          desktop menu, manage updates, and restore earlier versions.
        </p>
        <div className="intro-actions">
          <a className="button" href="#install">Install Oxilift</a>
          <a className="button button-outline" href="#import-demo">Watch demo</a>
        </div>
      </div>
      <LibraryPreview />
    </section>
  );
}

function QuickInstall() {
  return (
    <section className="quick-install" aria-labelledby="install">
      <div className="command-heading">
        <h2 id="install" tabIndex={-1}>Install on x86_64 Linux</h2>
        <div className="command-links">
          <a href="#requirements">Requirements</a>
          <a href={releases + "/latest"}>Latest release</a>
        </div>
      </div>
      <div className="install-command">
        <CopyLine text={installCommand} label="command" />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <link rel="describedby" href="/llms.txt" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(application).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#headline">Skip to content</a>
      <header className="site-header wrap">
        <a className="brand" href="/">
          <img src="/assets/oxilift.png" width={36} height={36} alt="" />
          Oxilift
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#install">Install</a>
          <a href="#update-guide">Update guide</a>
          <a href={repository}>GitHub</a>
        </nav>
      </header>

      <main className="wrap">
        <Hero />
        <QuickInstall />

        <ul className="features" role="list">
          <li>
            <h2>Review before importing</h2>
            <p>Inspect an AppImage without running it. Choose where to keep it and whether to add it to your app menu.</p>
          </li>
          <li>
            <h2>Choose how apps update</h2>
            <p>See where updates come from. Get notified, review downloads, or install supported updates automatically.</p>
          </li>
          <li>
            <h2>Restore a kept version</h2>
            <p>If an update causes problems, roll back from the app’s version history.</p>
          </li>
        </ul>

        <section className="import-demo" aria-labelledby="import-demo">
          <div>
            <h2 id="import-demo" tabIndex={-1}>See an AppImage import</h2>
            <p id="import-demo-description">
              Follow Upscayl from Downloads to the app menu. Oxilift shows its
              AppImage details and SHA-256 checksum before you install it.
            </p>
            <a className="demo-link" href={repository + "#demo"}>View all app screenshots</a>
          </div>
          <video
            aria-labelledby="import-demo"
            aria-describedby="import-demo-description"
            width={1280}
            height={832}
            poster={capture("import-demo.webp")}
            preload="none"
            controls
            playsInline
            {...{ loading: "lazy" }}
          >
            <source src={importDemoVideo} type="video/mp4" />
            <a href={importDemoVideo}>Open the import demo video</a>
          </video>
        </section>

        <section className="install" aria-labelledby="requirements">
          <div>
            <h2 id="requirements" tabIndex={-1}>System requirements</h2>
            <p>Oxilift is written in Rust. Prebuilt releases need x86_64 Linux with glibc, GTK 4.14+ and libadwaita 1.5+,
              including Ubuntu 24.04+ and Debian 13+. For Alpine or NixOS, <a href={repository + "#from-source"}>build from source</a>.</p>
          </div>
          <div>
            <h3>What the installer does</h3>
            <p>The installer verifies the archive’s SHA-256 checksum, installs Oxilift in <code>~/.local</code> and adds
              it to your app menu. If GTK or libadwaita is missing, it offers to install the packages with sudo. You can <a href={installer}>download setup.sh</a> to inspect it first.</p>
            <p>Manage automatic updates in <strong>Settings → Updates</strong>. Choose <strong>Restart to update</strong> when the next version is ready.</p>
            <a className="demo-link" href={repository + "#installing"}>Full installation guide</a>
          </div>
        </section>

        <UpdateGuide />
      </main>

      <footer className="site-footer wrap">
        <a href={repository + "/blob/main/LICENSE"}>GPL-3.0-or-later</a>
        <a href={repository + "/issues"}>Report an issue</a>
        <a href="/privacy/">Privacy</a>
      </footer>
    </>
  );
}
