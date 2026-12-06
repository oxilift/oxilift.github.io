import { CopyLine } from "./copy-line";

function GuideScreenshot({ file, alt, label }: { file: string; alt: string; label: string }) {
  return (
    <figure className="guide-screenshot">
      <img src={file} alt={alt} width={1100} height={750} loading="lazy" />
      <figcaption><a href={file}>View {label} at full size</a></figcaption>
    </figure>
  );
}

export function UpdateGuide() {
  return (
    <section className="update-guide" aria-labelledby="update-guide">
      <h2 id="update-guide" tabIndex={-1}>How to update your AppImages</h2>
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
        <GuideScreenshot file="/assets/appimage-updates.webp" label="the Updates screen"
          alt="Updates lists FreeCAD and Krita with an Update button beside each and an Update 2 apps button above them." />
      </div>

      <section className="source-guide" aria-labelledby="update-sources">
        <div className="source-intro">
          <div>
            <h3 id="update-sources" tabIndex={-1}>My AppImage has no update source. What do I paste?</h3>
            <p>In <strong>Updates</strong>, expand <strong>Not checked automatically</strong>. If
              Oxilift suggests the publisher’s official repository, choose <strong>Use GitHub</strong>.
              Otherwise choose <strong>Set source…</strong>. The field takes a line of text that tells
              Oxilift where to find future releases. Choose the example that fits your app below.</p>
          </div>
          <img src="/assets/update-source.webp" width={378} height={276} loading="lazy"
            alt="The Update source dialog, with the text field above Cancel and Save." />
        </div>

        <h4>The publisher has GitHub releases</h4>
        <p>Open the project’s latest stable release and expand <strong>Assets</strong>.
          Find the AppImage for your processor. Build one line with four parts separated by
          vertical bars: <code>github|owner|repository|filename</code>.</p>
        <p>For example, the <a href="https://github.com/neovim/neovim/releases/latest">Neovim release</a> is
          under <code>neovim/neovim</code>. Its x86_64 file is <code>nvim-linux-x86_64.appimage</code>.
          For that build of Neovim, paste this whole line:</p>
        <CopyLine text="github|neovim|neovim|nvim-linux-x86_64.appimage" label="source" />
        <p>For another app, use its own owner, repository and filename. Preserve capital letters and
          architecture. If the filename includes a version, replace just the version with <code>*</code>.
          For example, <code>MyApp-2.4.1-x86_64.AppImage</code> becomes <code>MyApp-*-x86_64.AppImage</code>.</p>

        <h4>The publisher provides a .zsync update link</h4>
        <p>Copy the publisher’s HTTPS link to the <code>.zsync</code> file that tracks new versions
          for your architecture. Put <code>zsync|</code> immediately before the URL.
          Here is the full line for Krita’s stable x86_64 AppImage:</p>
        <CopyLine text="zsync|https://download.kde.org/stable/krita/updates/Krita-Stable-x86_64.appimage.zsync" label="source" />

        <h4>Save and check</h4>
        <p>Choose <strong>Save</strong>, then <strong>Check now</strong>. If Save stays disabled,
          check the prefix and vertical bars. A download page or a bare AppImage URL won’t work here.
          If no matching file is found, check the spelling, architecture and filename against the release assets.
          To undo a custom source, open it again, clear the field and save.</p>

        <h4>What if there’s only a download button?</h4>
        <p>If the publisher offers only individual AppImage downloads, leave the source empty.
          Download the new AppImage from the publisher and open it with <strong>Add AppImage</strong>.
          When Oxilift recognizes the installed app, review it and choose <strong>Install update</strong>.
          If Oxilift says the app updates itself, use the updater inside that app.</p>
      </section>
      <details>
        <summary>How do I roll back an AppImage?</summary>
        <p>Close the AppImage. In <strong>Library</strong>, open its <strong>Details</strong> and select
          the <strong>Versions</strong> tab. Under <strong>Versions &amp; rollback</strong>,
          choose <strong>Roll back</strong> beside a kept version. Launch the app again to use it.</p>
      </details>
      <details>
        <summary>How do automatic updates work for AppImages and Oxilift?</summary>
        <div className="guide-spread">
          <div className="guide-settings">
            <h3>For your AppImages</h3>
            <p>In <strong>Settings → Updates</strong>, choose how often to check. Under <strong>When updates are found</strong>,
              choose whether to get a notification, review downloaded updates before installing them, or install automatically.
              Turn on <strong>Skip on metered connections</strong> to save bandwidth.</p>
            <h3>For Oxilift itself</h3>
            <p>If you installed Oxilift with <code>setup.sh</code>, turn on <strong>Update Oxilift automatically</strong>.
              While Oxilift is open, it checks for stable releases on the same schedule.
              Choose <strong>Restart to update</strong> next to Settings when a new release is ready.</p>
            <p>To update manually or repair that installation, run the <a href="#install">install command</a> again.</p>
          </div>
          <GuideScreenshot file="/assets/update-settings.webp" label="update settings"
            alt="Settings → Updates shows the check interval and AppImage installation policy, with a separate Update Oxilift automatically switch." />
        </div>
      </details>
    </section>
  );
}
