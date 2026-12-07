import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy · Oxilift",
  description: "How the Oxilift website handles personal data and how to exercise your privacy rights.",
  alternates: { canonical: "https://oxilift.github.io/privacy/" },
};

const githubPrivacy = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";
const githubPagesData = "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection";
const gdprAuthorities = "https://www.edpb.europa.eu/about-edpb/our-members_en";

export default function Privacy() {
  return (
    <>
      <a className="skip-link" href="#privacy-title">Skip to content</a>
      <header className="site-header wrap">
        <a className="brand" href="/">
          <img src="/assets/oxilift.png" width={36} height={36} alt="" />
          Oxilift
        </a>
      </header>

      <main className="privacy-notice wrap">
        <h1 id="privacy-title" tabIndex={-1}>Privacy</h1>
        <p>Lucenx9 runs the Oxilift website at oxilift.github.io. This notice covers visits to that website.</p>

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
          <h2>Privacy contact and your rights</h2>
          <p>
            For privacy questions or requests about this website, email Lucenx9 at{" "}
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
