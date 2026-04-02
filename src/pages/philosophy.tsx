import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {posthog} from '../posthog-analytics';

function Header(): ReactNode {
  return (
    <header className="philosophy-page__header">
      <div className="container">
        <div className="philosophy-page__cuneiform">[]--&gt;[]</div>
        <h1>The Philosophy of ASCII Diagram</h1>
        <p className="philosophy-page__lead">file &gt; app</p>
      </div>
    </header>
  );
}

function Origin(): ReactNode {
  return (
    <section className="philosophy-page__section">
      <div className="container philosophy-page__prose">
        <h2>The name</h2>
        <p>
          <strong>ASCII Diagram</strong> is deliberately literal. It says what
          the tool is for: making diagrams that live comfortably in a world of
          monospaced text, code review, documentation, and plain files.
        </p>
        <p>
          The goal is not nostalgia for terminals. The goal is durability. A
          diagram should still make sense when copied into a README, pasted into
          an issue, checked into Git, or opened years later without the original
          app running.
        </p>

        <div className="philosophy-page__roots">
          <div className="philosophy-page__root">
            <div className="philosophy-page__glyph">[]</div>
            <h3>Structured source</h3>
            <p>
              The canonical document is a real <code>.asciid</code> file with
              objects, relations, groups, and metadata. That file is the source
              of truth.
            </p>
          </div>
          <div className="philosophy-page__root">
            <div className="philosophy-page__glyph">--&gt;</div>
            <h3>Portable output</h3>
            <p>
              The rendered ASCII is easy to paste into docs, PRs, chat, and
              commit messages. You are not forced to ship a screenshot for every
              diagram change.
            </p>
          </div>
        </div>

        <p>
          ASCII Diagram exists to make this workflow pleasant: draw visually,
          store the result as a file you own, and move between app, editor, and
          documentation without changing the underlying artifact.
        </p>
      </div>
    </section>
  );
}

function WhyText(): ReactNode {
  return (
    <section className="philosophy-page__section philosophy-page__section--alt">
      <div className="container philosophy-page__prose">
        <h2>Why text-shaped diagrams?</h2>
        <p>
          Text has unusual strengths. It survives copy and paste. It survives
          diff tools. It survives code review. It survives environments where a
          rich whiteboard or design tool is overkill.
        </p>
        <p>
          ASCII Diagram is not limited to raw hand-edited ASCII art. The source
          file is structured JSON, which means the editor can offer snapping,
          routing, grouping, and metadata while still preserving a file-based
          workflow.
        </p>
        <p>
          That gives you the best parts of both worlds: a real editor for making
          diagrams quickly, and an artifact that remains inspectable and easy to
          move around.
        </p>

        <div className="philosophy-page__pillars">
          <div className="philosophy-page__pillar">
            <h3>Human-readable</h3>
            <p>
              The output can be pasted directly into text-heavy workflows, and
              the source file can be opened in any editor.
            </p>
          </div>
          <div className="philosophy-page__pillar">
            <h3>Versionable</h3>
            <p>
              Diagram changes can be reviewed alongside code and documentation
              instead of disappearing inside an opaque binary format.
            </p>
          </div>
          <div className="philosophy-page__pillar">
            <h3>Portable</h3>
            <p>
              You do not need one specific app to preserve the work. The file
              stays yours even if the UI changes or the project disappears.
            </p>
          </div>
        </div>

        <blockquote className="philosophy-page__quote">
          A diagram should survive the app that drew it.
        </blockquote>
      </div>
    </section>
  );
}

function FileOverApp(): ReactNode {
  return (
    <section className="philosophy-page__section">
      <div className="container philosophy-page__prose">
        <h2>file &gt; app</h2>
        <p>
          The app should make diagrams easier to create, not harder to keep. In
          ASCII Diagram, the file is canonical. The app is a tool that reads,
          edits, renders, and exports that file.
        </p>
        <p>
          That distinction matters. If the file is canonical, normal software
          hygiene works: Git diffs, backups, scripts, alternate editors, and
          future migrations. If the app is canonical, every one of those things
          becomes a special case.
        </p>
        <p>
          We treat the <code>.asciid</code> document as the durable artifact and
          the rendered ASCII as a convenient projection of that artifact. The
          editor is there to help, not to hold the source hostage.
        </p>

        <div className="philosophy-page__comparison">
          <div className="philosophy-page__comparison-col">
            <h3>Typical diagram app</h3>
            <ul>
              <li>Source trapped in an app-specific canvas blob</li>
              <li>Reviews happen through screenshots or exports</li>
              <li>Diffs are noisy or unavailable</li>
              <li>Leaving means reconstructing the diagram elsewhere</li>
              <li>The tool owns the workflow</li>
            </ul>
          </div>
          <div className="philosophy-page__comparison-col philosophy-page__comparison-col--highlight">
            <h3>ASCII Diagram</h3>
            <ul>
              <li>The .asciid file is the source of truth</li>
              <li>Rendered ASCII can be copied anywhere</li>
              <li>Git can track meaningful diagram changes</li>
              <li>Any JSON-capable tool can inspect the file</li>
              <li>The file owns the workflow</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function NotScreenshotware(): ReactNode {
  return (
    <section className="philosophy-page__section philosophy-page__section--alt">
      <div className="container philosophy-page__prose">
        <h2>Not screenshotware</h2>
        <p>
          A surprising number of technical diagrams end their life as a PNG in a
          wiki or a screenshot pasted into chat. That is convenient in the
          moment, but it is a bad long-term source format. The structure is
          gone. The diff is gone. Editing becomes a manual redraw.
        </p>
        <p>
          ASCII Diagram takes the opposite route. The diagram stays structured,
          and the plain-text output is generated when you need it. That means
          the image-like representation is no longer the only representation.
        </p>
        <p>
          This also keeps the tool honest. If the exported ASCII is useful and
          the underlying file is inspectable, the app has to earn its place by
          being faster and nicer to use, not by locking you in.
        </p>
        <p>
          We think that is the right bargain: structured files you own,
          copy-friendly output when you need it, and an editor that stays
          replaceable by design.
        </p>

        <blockquote className="philosophy-page__quote">
          Good tools help you produce artifacts that do not depend on the tool.
        </blockquote>
      </div>
    </section>
  );
}

function CompatibleTools(): ReactNode {
  return (
    <section className="philosophy-page__section">
      <div className="container philosophy-page__prose">
        <h2>Compatible workflows, forever</h2>
        <p>
          ASCII Diagram should fit into the tools you already use. The file is
          JSON. The output is text. That makes it a good citizen in technical
          workflows that already revolve around source control and docs.
        </p>
        <div className="philosophy-page__tools">
          <div className="philosophy-page__tool">
            <strong>Git</strong>
            <span>Review diagram changes next to code, docs, and schemas.</span>
          </div>
          <div className="philosophy-page__tool">
            <strong>Markdown</strong>
            <span>Paste rendered ASCII into READMEs, issues, ADRs, and design notes.</span>
          </div>
          <div className="philosophy-page__tool">
            <strong>Editors</strong>
            <span>Open the source file anywhere, even without the app.</span>
          </div>
          <div className="philosophy-page__tool">
            <strong>Browsers</strong>
            <span>Install it like a PWA and still keep the file on your machine.</span>
          </div>
        </div>
        <p>
          That is the point of <strong>file &gt; app</strong>. You should not
          need permission from one UI to access your own diagram source.
        </p>

        <div className="philosophy-page__cta">
          <Link
            className="button button--primary button--lg"
            href="https://app.asciidiagram.com"
            onClick={() => posthog.capture('app opened', {source: 'philosophy_page'})}>
            Open the App
          </Link>
          <Link
            className="button button--outline button--lg"
            to="/docs/getting-started/what-is-ascii-diagram"
            onClick={() => posthog.capture('docs opened', {source: 'philosophy_page'})}>
            Read the Docs
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Philosophy(): ReactNode {
  return (
    <Layout
      title="Philosophy"
      description="The philosophy behind ASCII Diagram: file-first diagrams, copy-friendly ASCII output, and a workflow built to survive the app.">
      <Header />
      <main>
        <Origin />
        <WhyText />
        <FileOverApp />
        <NotScreenshotware />
        <CompatibleTools />
      </main>
    </Layout>
  );
}
