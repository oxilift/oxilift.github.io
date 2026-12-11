import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy · Oxilift",
  description: "Privacy information for the Oxilift desktop app, website, and support.",
  alternates: { canonical: "https://oxilift.github.io/privacy/" },
};

const githubPrivacy = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";
const githubPagesData = "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection";
const gdprAuthorities = "https://www.edpb.europa.eu/about-edpb/our-members_en";

export default function Privacy() {
  return (
    <>
      <div className="band">
        <a className="skip-link" href="#privacy-title">Skip to content</a>
        <header className="site-header wrap">
          <a className="brand" href="/">
            <img src="/assets/oxilift.png" width={36} height={36} alt="" />
            Oxilift
          </a>
        </header>
      </div>

      <main className="privacy-notice wrap">
        <h1 id="privacy-title" tabIndex={-1}>Privacy</h1>
        <p>Lucenx9 maintains Oxilift and runs this website. This notice covers the desktop app, website, and support.</p>

        <section>
          <h2>Desktop app</h2>
          <p>Oxilift stores your library, settings, and update history on your device. It sends no usage analytics.</p>
          <p>
            Oxilift checks for updates daily by default. It connects directly to GitHub and to the update servers for
            your apps. Those services receive your IP address and the details of each request. When an app has no known
            update source, Oxilift can check a GitHub repository linked inside the AppImage or search GitHub by app name. If you configure a GitHub token, Oxilift
            stores it on your device and uses it to authenticate GitHub API requests.
          </p>
          <p>
            To turn off scheduled checks, go to <strong>Settings → Updates</strong> and set <strong>Check automatically</strong>{" "}
            to <strong>Never</strong>.
          </p>
        </section>

        <section>
          <h2>Visits to the website</h2>
          <p>
            This website uses no cookies, advertising trackers, or visitor analytics. You can browse it without an
            account.
          </p>
          <p>
            GitHub Pages hosts the website. GitHub <a href={githubPagesData}>logs and stores visitor IP addresses for
            security</a>. See the <a href={githubPrivacy}>GitHub Privacy Statement</a> for information about how GitHub
            handles personal data, including retention, international transfers, and privacy requests. GitHub also
            handles visits to its own services when you follow a link to a release, download, or issue on github.com.
          </p>
        </section>

        <section>
          <h2>Support and bug reports</h2>
          <p>
            If you contact us, Lucenx9 uses your contact details and the information you share to respond and maintain
            Oxilift. Where the GDPR applies, the basis is our legitimate interest in providing support and fixing bugs.
            Email is handled through <a href="https://proton.me/mail/privacy-policy">Proton Mail</a>. Private messages
            are kept as long as needed to resolve and follow up on the request or as required by law.
          </p>
          <p>
            GitHub issues are public and may remain in the project history. Diagnostic reports are saved locally when
            you export them. Check for local paths and other details you want to keep private before sharing a report.
          </p>
        </section>

        <section>
          <h2>Privacy contact and your rights</h2>
          <p>
            For privacy questions or to exercise your rights with Oxilift, email Lucenx9 at{" "}
            <a href="mailto:oxilift@proton.me">oxilift@proton.me</a>.
          </p>
          <p>
            For personal data GitHub collects, follow the instructions in the <a href={githubPrivacy}>GitHub Privacy
            Statement</a> to exercise your rights. Where the GDPR applies, these can include access, correction,
            deletion, restriction, objection, and portability. You can also <a href={gdprAuthorities}>complain to
            your data protection authority</a>.
          </p>
        </section>
      </main>
    </>
  );
}
