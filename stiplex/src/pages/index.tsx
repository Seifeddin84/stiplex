import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <p className={styles.overline}>Est. 2025 · Open Knowledge Project</p>
        <h1 className={styles.title}>STIPlex</h1>
        <p className={styles.subtitle}>
          A structured lexicon of Science, Technology &amp; Innovation Policy —
          concepts, frameworks, thinkers, and their interconnections.
        </p>
        <div className={styles.divider} />
        <div className={styles.cta}>
          <Link className={styles.ctaPrimary} to="/docs/concepts">
            Browse Concepts
          </Link>
          <Link className={styles.ctaSecondary} to="/docs/people">
            Browse People
          </Link>
          <Link className={styles.ctaTertiary} to="/blog">
            Read Articles
          </Link>
        </div>
      </div>
    </header>
  );
}

function Section({ label, title, desc, href }: {
  label: string; title: string; desc: string; href: string;
}) {
  return (
    <Link to={href} className={styles.card}>
      <span className={styles.cardLabel}>{label}</span>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{desc}</p>
      <span className={styles.cardArrow}>→</span>
    </Link>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title="Home" description={siteConfig.tagline}>
      <Hero />
      <main className={styles.main}>
        <div className={styles.grid}>
          <Section
            label="Index"
            title="Concepts"
            desc="Definitions, frameworks, and theoretical constructs — from NSI to Triple Helix to destructive innovation."
            href="/docs/concepts"
          />
          <Section
            label="Biographies"
            title="People"
            desc="Thinkers who shaped the field — Schumpeter, Freeman, Lundvall, Brinjolfsson, and others."
            href="/docs/people"
          />
          <Section
            label="Articles"
            title="Blog"
            desc="Essays, commentaries, and analyses from researchers and practitioners in STIP."
            href="/blog"
          />
        </div>
        <div className={styles.about}>
          <p>
            STIPlex is an open, community-editable reference for researchers, 
            students, and policymakers working at the intersection of science, 
            technology, and innovation governance.
          </p>
        </div>
      </main>
    </Layout>
  );
}