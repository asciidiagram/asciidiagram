import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {
  IoCloudDownloadOutline,
  IoDesktopOutline,
  IoGlobeOutline,
  IoTerminalOutline,
} from 'react-icons/io5';
import {posthog} from '../posthog-analytics';

function Hero(): ReactNode {
  return (
    <header className="hero hero--ascii">
      <div className="container">
        <div className="hero-badge">file-first diagram editor</div>
        <h1 className="hero__title">ASCII DIAGRAM</h1>
        <p className="hero__tagline">
          Your diagrams. <em>Your files.</em> Your grid.
        </p>
        <p className="hero__subtitle">
          A local-first diagram editor for boxes, text, and arrows on an
          infinite character grid. Save structured <code>.asciid</code> files,
          keep them in Git, and copy rendered ASCII whenever you need it.
        </p>
        <div className="hero-buttons">
          <Link
            className="button button--primary button--lg"
            href="https://app.asciidiagram.com"
            onClick={() => posthog.capture('app opened', {source: 'hero'})}>
            Open the App
          </Link>
          <Link
            className="button button--outline button--lg"
            to="/docs/getting-started/what-is-ascii-diagram"
            onClick={() => posthog.capture('docs opened', {source: 'hero'})}>
            Read the Docs
          </Link>
        </div>

        <div className="code-preview">
          <div className="code-preview__label">This is your diagram source file:</div>
          <div className="code-preview__block">
            <div>
              <span className="json-brace">{'{'}</span>
            </div>
            <div className="json-line">
              <span className="json-key">"$schema"</span>: <span className="json-string">"asciidiagram/v1"</span>,
            </div>
            <div className="json-line">
              <span className="json-key">"version"</span>: <span className="json-number">1</span>,
            </div>
            <div className="json-line">
              <span className="json-key">"objects"</span>: <span className="json-brace">[</span>
            </div>
            <div className="json-line json-line--nested">
              <span className="json-brace">{'{'}</span>
              <span className="json-key">"type"</span>: <span className="json-string">"box"</span>,
              <span className="json-key"> "title"</span>: <span className="json-string">"Client"</span>
              <span className="json-brace">{'}'}</span>,
            </div>
            <div className="json-line json-line--nested">
              <span className="json-brace">{'{'}</span>
              <span className="json-key">"type"</span>: <span className="json-string">"arrow"</span>
              <span className="json-brace">{'}'}</span>,
            </div>
            <div className="json-line json-line--nested">
              <span className="json-brace">{'{'}</span>
              <span className="json-key">"type"</span>: <span className="json-string">"box"</span>,
              <span className="json-key"> "title"</span>: <span className="json-string">"API"</span>
              <span className="json-brace">{'}'}</span>
            </div>
            <div className="json-line">
              <span className="json-brace">]</span>
            </div>
            <div>
              <span className="json-brace">{'}'}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Platforms(): ReactNode {
  const capabilities = [
    {icon: IoGlobeOutline, label: 'Web App'},
    {icon: IoCloudDownloadOutline, label: 'PWA Install'},
    {icon: IoDesktopOutline, label: 'Local Files'},
    {icon: IoTerminalOutline, label: 'ASCII Export'},
  ];

  return (
    <section className="platforms">
      <div className="container">
        <div className="platforms__row">
          {capabilities.map((item) => (
            <div className="platforms__item" key={item.label}>
              <item.icon className="platforms__icon" />
              <span className="platforms__label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks(): ReactNode {
  const steps = [
    {
      num: '1',
      title: 'Draw on the grid',
      description:
        'Place boxes, text, and arrows on an infinite character canvas. Pan, resize, and keep the layout aligned to real grid cells.',
    },
    {
      num: '2',
      title: 'Connect and refine',
      description:
        'Snap arrows to objects, add waypoints, choose routing modes, adjust text alignment, and group related objects together.',
    },
    {
      num: '3',
      title: 'Save or copy output',
      description:
        'Keep a structured .asciid file as the source of truth, or copy the rendered ASCII straight to your clipboard for docs and PRs.',
    },
  ];

  return (
    <section className="how-it-works">
      <div className="container">
        <h2>How it works</h2>
        <div className="steps">
          {steps.map((step) => (
            <div className="step" key={step.num}>
              <div className="step__num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features(): ReactNode {
  const features = [
    {
      title: 'File-first by design',
      description:
        'The .asciid file is the diagram. The app is just a fast editor and renderer for something you already own.',
    },
    {
      title: 'Structured, not screenshot-only',
      description:
        'Boxes, text, arrows, groups, and relations are stored as real data. Git diffs stay meaningful instead of opaque.',
    },
    {
      title: 'Infinite character canvas',
      description:
        'No fixed page size. Objects live at arbitrary grid coordinates, so diagrams can start tiny and grow without migration.',
    },
    {
      title: 'Snapping and routed arrows',
      description:
        'Attach arrow endpoints to boxes or text blocks, keep them connected while moving objects, and choose direct or orthogonal flows.',
    },
    {
      title: 'Keyboard-friendly workflow',
      description:
        'Quick tool switching, undo/redo, grouping, copy/paste, and delete make the editor usable without constant mode hunting.',
    },
    {
      title: 'Local-first web app',
      description:
        'Open and save files directly in the browser where supported, keep recent state locally, and install the app as a PWA.',
    },
  ];

  return (
    <section className="features-section">
      <div className="container">
        <h2>Why ASCII Diagram</h2>
        <div className="feature-grid">
          {features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Philosophy(): ReactNode {
  return (
    <section className="philosophy">
      <div className="philosophy__cuneiform">[]--&gt;[]</div>
      <h2>file &gt; app</h2>
      <p>
        The source of a diagram should outlast the tool that drew it. That is
        why ASCII Diagram keeps a real file as the canonical document and treats
        the app as a layer on top, not a locked container around your work.
      </p>
      <p>
        Build visually. Review in Git. Copy plain ASCII into docs, issues, and
        READMEs. Leave whenever you want.
      </p>
      <div className="philosophy__links">
        <Link
          className="button button--primary button--lg"
          href="https://app.asciidiagram.com"
          onClick={() => posthog.capture('app opened', {source: 'homepage_philosophy_teaser'})}>
          Open the App
        </Link>
        <Link
          className="button button--outline button--lg"
          to="/philosophy"
          onClick={() => posthog.capture('philosophy read', {source: 'homepage_philosophy_teaser'})}>
          Read the Philosophy
        </Link>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Your diagrams, your files, your grid"
      description="A file-first diagram editor for boxes, text, and arrows on an infinite character grid. Save .asciid files, export ASCII, and keep the source in your control.">
      <Hero />
      <main>
        <Platforms />
        <HowItWorks />
        <Features />
        <Philosophy />
      </main>
    </Layout>
  );
}
