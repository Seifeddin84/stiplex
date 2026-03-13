import React, { useContext, createContext, useState, useEffect } from 'react';
import { bibliography, Reference } from '../data/bibliography';
import styles from './Citations.module.css';

// Context to collect cited references per page
const CitationContext = createContext<{
  cited: string[];
  addCite: (id: string) => void;
}>({ cited: [], addCite: () => {} });

// Format full reference string
function formatReference(ref: Reference): string {
  const source = ref.journal
    ? `${ref.journal}${ref.volume ? `, ${ref.volume}` : ''}${ref.issue ? `(${ref.issue})` : ''}${ref.pages ? `, ${ref.pages}` : ''}.`
    : ref.publisher
    ? `${ref.publisher}.`
    : '';
  return `${ref.author} (${ref.year}). ${ref.title}. ${source}`;
}

// Inline citation: parenthetical (Author, Year) or narrative Author (Year)
export function Cite({
  id,
  narrative = false,
}: {
  id: string;
  narrative?: boolean;
}) {
  const ref = bibliography[id];
  if (!ref) return <span style={{ color: 'red' }}>[missing: {id}]</span>;

  // Extract last name of first author
  const lastName = ref.author.split(',')[0].trim();

  return narrative ? (
    <span className={styles.citeNarrative}>
      {lastName} ({ref.year})
    </span>
  ) : (
    <span className={styles.citeParenthetical}>
      ({lastName}, {ref.year})
    </span>
  );
}

// Reference list at bottom of entry
export function References ({ ids, showTitle = false }: { ids: string[]; showTitle?: boolean }) {
  const refs = ids
    .map((id) => bibliography[id])
    .filter(Boolean)
    .sort((a, b) => a.author.localeCompare(b.author));

  if (refs.length === 0) return null;

  return (
    <div className={styles.referenceList}>
      {showTitle && <h2 className={styles.refTitle}>References</h2>}
      <ul className={styles.refUl}>
        {refs.map((ref) => {
          const text = formatReference(ref);
          const href = ref.doi
            ? `https://doi.org/${ref.doi}`
            : ref.url ?? null;
          return (
            <li key={ref.id} className={styles.refItem}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {text}
                </a>
              ) : (
                text
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}