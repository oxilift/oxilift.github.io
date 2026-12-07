import { capture } from "./capture";
import { CopyLine } from "./copy-line";

type GuideScreenshotProps = {
  file: string;
  alt: string;
  label: string;
  compact?: { file: string; width: number; height: number };
};

function GuideScreenshot({ file, alt, label, compact }: GuideScreenshotProps) {
  return (
    <figure className="guide-screenshot">
      <picture>
        {compact && <source media="(max-width: 42rem)" srcSet={compact.file}
          width={compact.width} height={compact.height} />}
        <img src={file} alt={alt} width={1280} height={832} loading="lazy" />
      </picture>
      <figcaption><a href={file}>View {label} at full size</a></figcaption>
    </figure>
  );
}

export function UpdateGuide() {
  return (
    <section className="update-guide" aria-labelledby="update-guide">
      <h2 id="update-guide" tabIndex={-1}>How to update your AppImages</h2>
      <nav className="guide-links" aria-label="Update guide topics">
        <a href="#update-sources">Set an update source</a>
        <a href="#rollback">Roll back an app</a>
        <a href="#automatic-updates">Automatic updates</a>
      </nav>
      <div className="guide-spread">
        <ol className="guide-steps">
          <li>
            <h3>Check for new versions</h3>
            <p>Open <strong>Updates</strong> in the sidebar and choose <strong>Check now</strong>.
              You can also press <kbd>Ctrl</kbd> + <kbd>U</kbd> from the library. If your app shows
              <strong> No update source</strong>, <a href="#update-sources">set up its source</a>.</p>
          </li>
          <li>
            <h3>Choose what to update</h3>
            <p>Compare the installed and available versions, download size and source.
              Choose <strong>Update</strong> beside one app, or use the button above the list to update the group.</p>
          </li>
          <li>
            <h3>Finish the installation</h3>
            <p>If the download is waiting for approval, choose <strong>Install</strong>.
              If you see <strong>Waiting for app to quit</strong>, save your work and close that AppImage.
              The next launch uses the new version.</p>
          </li>
        </ol>
        <GuideScreenshot file={capture("appimage-updates.webp")} label="the Updates screen"
          compact={{ file: capture("appimage-update-rows.webp"), width: 594, height: 185 }}
          alt="Obsidian and Krita each show the installed and available versions, download size, source and an Update button." />
      </div>

      <section className="source-guide" aria-labelledby="update-sources">
        <h3 id="update-sources" tabIndex={-1}>My AppImage has no update source. What do I paste?</h3>
        <nav className="guide-links" aria-label="Choose a download source">
          <a href="#github-releases">GitHub releases</a>
          <a href="#zsync-link">.zsync link</a>
          <a href="#download-only">Download only</a>
        </nav>
        <p>In <strong>Updates</strong>, expand <strong>Not checked automatically</strong>. If
          Oxilift suggests the publisher’s official repository, choose <strong>Use GitHub</strong>.
          To enter a source yourself, choose <strong>Set source…</strong>.</p>

        <h4 id="github-releases" tabIndex={-1}>The publisher has GitHub releases</h4>
        <div className="github-example">
          <div>
            <p>Open the project’s latest stable release and expand <strong>Assets</strong>.
              Find the AppImage for your processor. Build one line with four parts separated by
              vertical bars: <code>github|owner|repository|filename</code>.</p>
            <p>For example, the <a href="https://github.com/neovim/neovim/releases/latest">Neovim release</a> is
              under <code>neovim/neovim</code>. Its x86_64 file is <code>nvim-linux-x86_64.appimage</code>.
              Paste the line below into <strong>Update source</strong>, then choose <strong>Save</strong>.</p>
          </div>
          <img src={capture("update-source.webp")} width={398} height={209} loading="lazy"
            alt="The Update source field filled with the Neovim x86_64 source, ready to save." />
        </div>
        <CopyLine text="github|neovim|neovim|nvim-linux-x86_64.appimage" label="source" />
        <p>For another app, use its own owner, repository and filename. Preserve capital letters and
          architecture. If the filename includes a version, replace just the version with <code>*</code>.
          For example, <code>MyApp-2.4.1-x86_64.AppImage</code> becomes <code>MyApp-*-x86_64.AppImage</code>.</p>

        <h4 id="zsync-link" tabIndex={-1}>The publisher provides a .zsync update link</h4>
        <p>Copy the publisher’s HTTPS link to the <code>.zsync</code> file that tracks new versions
          for your architecture. Put <code>zsync|</code> immediately before the URL.
          Here is the full line for Krita’s stable x86_64 AppImage:</p>
        <CopyLine text="zsync|https://download.kde.org/stable/krita/updates/Krita-Stable-x86_64.appimage.zsync" label="source" />

        <h4>Save and check</h4>
        <p>Choose <strong>Save</strong>, then <strong>Check now</strong>. If Save stays disabled,
          check the prefix and vertical bars. A download page or a bare AppImage URL won’t work here.
          If no matching file is found, check the spelling, architecture and filename against the release assets.
          To undo a custom source, open it again, clear the field and save.</p>

        <h4 id="download-only" tabIndex={-1}>What if there’s only a download button?</h4>
        <p>If the publisher offers only individual AppImage downloads, leave the source empty.
          Download the new AppImage from the publisher and open it with <strong>Add AppImage</strong>.
          When Oxilift recognizes the installed app, review it and choose <strong>Install update</strong>.
          If Oxilift says the app updates itself, use the updater inside that app.</p>
      </section>
      <details>
        <summary>How do I roll back an AppImage?</summary>
        <p id="rollback" tabIndex={-1}>Close the AppImage. In <strong>Library</strong>, open its <strong>Details</strong> and select
          the <strong>Versions</strong> tab. Under <strong>Versions &amp; rollback</strong>,
          choose <strong>Roll back</strong> beside a kept version. Launch the app again to use it.</p>
      </details>
      <details>
        <summary>How do automatic updates work for AppImages and Oxilift?</summary>
        <div className="guide-spread">
          <div className="guide-settings">
            <h3 id="automatic-updates" tabIndex={-1}>For your AppImages</h3>
            <p>In <strong>Settings → Updates</strong>, choose how often to check. Under <strong>When updates are found</strong>,
              choose whether to get a notification, review downloaded updates before installing them, or install automatically.
              Turn on <strong>Skip on metered connections</strong> to save bandwidth.</p>
            <h3>For Oxilift itself</h3>
            <p>If you installed Oxilift with <code>setup.sh</code>, turn on <strong>Update Oxilift automatically</strong>.
              While Oxilift is open, it checks for stable releases on the same schedule.
              Choose <strong>Restart to update</strong> next to Settings when a new release is ready.</p>
            <p>To update manually or repair that installation, run the <a href="#install">install command</a> again.</p>
          </div>
          <GuideScreenshot file={capture("update-settings.webp")} label="update settings"
            alt="Settings → Updates shows the check interval and AppImage installation policy, with a separate Update Oxilift automatically switch." />
        </div>
      </details>
    </section>
  );
}
