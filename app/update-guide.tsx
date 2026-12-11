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

function SourceGuide() {
  return (
    <section className="source-guide" aria-labelledby="update-sources">
      <h3 id="update-sources" tabIndex={-1}>My AppImage has no update source. What do I paste?</h3>
      <p>In <strong>Updates</strong>, expand <strong>Not checked automatically</strong>. If
        Oxilift suggests the publisher’s official repository, choose <strong>Use GitHub</strong>.
        To enter a source yourself, choose <strong>Set source…</strong>, then pick the option the publisher offers.</p>

      <div className="source-options">
        <details>
          <summary>GitHub releases</summary>
          <div className="source-option" id="github-releases" tabIndex={-1}>
            <div className="github-example">
              <div>
                <p>Paste the publisher’s GitHub repository or release URL into <strong>Update source</strong>{" "}
                  and choose <strong>Save</strong>. Oxilift looks for a matching AppImage for your processor
                  in the latest stable release.</p>
                <p>For Neovim, copy the repository URL below. If Oxilift can’t find a unique match,
                  open the release’s <strong>Assets</strong> list and specify the filename instead.</p>
              </div>
              <img src={capture("update-source.webp")} width={364} height={225} loading="lazy"
                alt="The Update source dialog with the Neovim repository URL entered and Save available." />
            </div>
            <CopyLine text="https://github.com/neovim/neovim" label="source" />
            <p>To specify a file, use <code>github|owner|repository|filename</code>. For example,
              Neovim’s x86_64 file uses <code>github|neovim|neovim|nvim-linux-x86_64.appimage</code>.
              Keep the spelling and architecture. Replace a version in the filename with <code>*</code>.</p>
          </div>
        </details>

        <details>
          <summary>.zsync link</summary>
          <div className="source-option" id="zsync-link" tabIndex={-1}>
            <p>Copy the publisher’s HTTPS link to the <code>.zsync</code> file that tracks new versions
              for your architecture. Put <code>zsync|</code> immediately before the URL.
              Here is the full line for Krita’s stable x86_64 AppImage:</p>
            <CopyLine text="zsync|https://download.kde.org/stable/krita/updates/Krita-Stable-x86_64.appimage.zsync" label="source" />
          </div>
        </details>

        <details>
          <summary>Codeberg or GitLab</summary>
          <div className="source-option" id="codeberg-gitlab" tabIndex={-1}>
            <p>Start with <code>codeberg|</code> or <code>gitlab|</code>, then add the project and the AppImage filename,
              separated by vertical bars. Replace the version in the filename with <code>*</code>.
              GitLab projects can include subgroups:</p>
            <CopyLine text="codeberg|owner|repo|App-*.AppImage" label="source" />
            <CopyLine text="gitlab|group/subgroup/project|App-*.AppImage" label="source" />
            <p>Replace each placeholder with the names from the publisher’s releases page.</p>
          </div>
        </details>

        <details>
          <summary>Direct HTTPS download</summary>
          <div className="source-option" id="https-download" tabIndex={-1}>
            <p>If the publisher’s download link stays the same for every version, paste it.
              A link that ends in <code>.AppImage</code> works as is. For other links, put <code>https|</code> before the URL.
              If the publisher also offers a SHA-256 file, add its URL after another vertical bar:</p>
            <CopyLine text="https|https://example.org/download|https://example.org/app.sha256" label="source" />
            <p>Without a checksum URL, new downloads appear under <strong>Release to check</strong>.
              Choose <strong>Compare file</strong> to see whether they differ from your installed AppImage.</p>
          </div>
        </details>

        <details>
          <summary>Download only</summary>
          <div className="source-option" id="download-only" tabIndex={-1}>
            <p>If the download link changes with every version, leave the source empty.
              Download the new AppImage from the publisher and open it with <strong>Add AppImage</strong>.
              When Oxilift recognizes the installed app, review it and choose <strong>Install update</strong>.
              If Oxilift says the app updates itself, use the updater inside that app.</p>
          </div>
        </details>
      </div>

      <h4>Save and check a custom source</h4>
      <p>Choose <strong>Save</strong>, then <strong>Check now</strong>. If Save stays disabled,
        check the repository URL or the prefix and vertical bars in your update string.
        If no matching file is found, check the spelling, architecture and filename against the release assets.
        To undo a custom source, open it again, clear the field and save.</p>
    </section>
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
              Choose <strong>Update</strong> beside one app, or use the button above the list to update the group.
              If Oxilift offers <strong>Compare file</strong>, it can download the release and compare it with
              your installed AppImage before counting it as an update.</p>
          </li>
          <li>
            <h3>Finish the installation</h3>
            <p>If the download is waiting for approval, choose <strong>Install</strong>.
              If you see <strong>Waiting for app to quit</strong>, save your work and close that AppImage.
              The next launch uses the new version.</p>
          </li>
        </ol>
        <GuideScreenshot file={capture("appimage-updates.webp")} label="the Updates screen"
          compact={{ file: capture("appimage-update-rows.webp"), width: 594, height: 313 }}
          alt="Obsidian and Krita have updates available. FreeCAD appears separately under Release to check with a Compare file button." />
      </div>

      <SourceGuide />
      <details>
        <summary>How do I reconnect a moved AppImage?</summary>
        <p>Find the missing app in <strong>Library</strong>, choose <strong>Locate…</strong>, and select
          the original AppImage in its new folder. Oxilift checks the file and reconnects it to the existing entry.</p>
      </details>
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
            <p>To keep checking after you quit, turn on <strong>Check while Oxilift is closed</strong>. It needs a
              systemd user session. New releases appear in <strong>Updates</strong> the next time you open Oxilift.</p>
            <h3>For Oxilift itself</h3>
            <p>If you installed Oxilift with <code>setup.sh</code>, turn on <strong>Update Oxilift automatically</strong>.
              While Oxilift is open, it checks for stable releases on the same schedule. To check immediately,
              choose <strong>Check now</strong> under <strong>Oxilift updates</strong>.
              Choose <strong>Restart to update</strong> next to Settings when a new release is ready.</p>
            <p>To repair that installation, run the <a href="#install">install command</a> again.
              If you installed the APT or DNF package or the Nix flake, update Oxilift with that tool instead.</p>
          </div>
          <GuideScreenshot file={capture("update-settings.webp")} label="update settings"
            alt="Settings → Updates shows the check interval and AppImage installation policy, and separate controls to update Oxilift automatically or check now." />
        </div>
      </details>
    </section>
  );
}
