import type { Metadata } from "next";
import { capture } from "./capture";
import { CopyLine } from "./copy-line";
import { LibraryPreview } from "./library-preview";
import { UpdateGuide } from "./update-guide";

const repository = "https://github.com/Lucenx9/oxilift";
const releases = repository + "/releases";
const installer = releases + "/latest/download/setup.sh";
const installCommand = `curl -fsSL ${installer} | sh`;
const nixCommand = "nix profile install github:Lucenx9/oxilift/stable#oxilift";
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
          <a href="#packages">APT, DNF and Nix</a>
          <a href={releases + "/latest"}>Latest release</a>
        </div>
      </div>
      <div className="install-command">
        <CopyLine text={installCommand} label="command" />
      </div>
    </section>
  );
}

const features = [
  {
    title: "Review before importing",
    description: "Inspect an AppImage without running it. Choose where to keep it and whether to add it to your app menu.",
    image: "feature-import.webp",
    alt: "The Upscayl import review shows compatibility, destination and desktop integration choices.",
    href: "#import-demo",
    link: "See the import demo",
  },
  {
    title: "Choose how apps update",
    description: "See where updates come from. Get notified, review downloads, or install supported updates automatically.",
    image: "feature-updates.webp",
    alt: "The Updates screen lists available updates for Obsidian and Krita, with FreeCAD under Release to check.",
    href: "#update-guide",
    link: "Read the update guide",
  },
  {
    title: "Restore a kept version",
    description: "If an update causes problems, roll back from the app’s version history.",
    image: "feature-rollback.webp",
    alt: "The Versions tab shows the current Upscayl version and a Roll back button beside the kept version.",
    href: "#rollback",
    link: "See how to roll back",
  },
];

function FeatureCards() {
  return (
    <ul className="features" role="list">
      {features.map(({ title, description, image, alt, href, link }) => (
        <li key={image}>
          <article className="feature-card">
            <img src={capture(image)} width={768} height={288} loading="lazy" decoding="async" alt={alt} />
            <div className="feature-copy">
              <h2>{title}</h2>
              <p>{description}</p>
              <a className="demo-link" href={href}>{link}</a>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <link rel="describedby" href="/llms.txt" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(application).replace(/</g, "\\u003c") }} />
      <div className="band">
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
      </div>

      <main>
        <div className="band">
          <div className="wrap">
            <Hero />
            <QuickInstall />
          </div>
        </div>

        <div className="wrap">
          <FeatureCards />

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
                including Ubuntu 24.04+, Debian 13+ and Fedora 40+. For Alpine, <a href={repository + "#from-source"}>build from source</a>.</p>
              <h3 id="packages" tabIndex={-1}>Packages and Nix</h3>
              <p>Signed APT and DNF repositories install Oxilift in <code>/usr</code> on Ubuntu 24.04, Debian 13,
                Fedora 44 and Fedora 45. Your package manager then updates it with the rest of the system.
                Follow the <a href={repository + "#debian-ubuntu-and-fedora-packages"}>repository setup</a>.</p>
              <p>You can also download the <code>.deb</code> or <code>.rpm</code> from the <a href={releases + "/latest"}>latest release</a>.
                Installed this way, Oxilift updates only when you install a newer file.</p>
              <p>On x86_64 Linux with flakes enabled, including NixOS, install the stable flake:</p>
              <CopyLine text={nixCommand} label="command" />
              <p>Use one installation method at a time. To change methods, <a href={repository + "#switching-installation-methods"}>remove
                the current one first</a>. Your library and settings are kept.</p>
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
        </div>
      </main>

      <div className="band">
        <footer className="site-footer wrap">
          <a href={repository + "/blob/main/LICENSE"}>GPL-3.0-or-later</a>
          <a href={repository + "/issues"}>Report an issue</a>
          <a href="/privacy/">Privacy</a>
        </footer>
      </div>
    </>
  );
}
