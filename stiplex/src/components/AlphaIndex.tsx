import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { useCurrentSidebarCategory } from '@docusaurus/theme-common';
import styles from './AlphaIndex.module.css';

type DocItem = {
  type: 'link';
  label: string;
  href: string;
  docId: string;
  unlisted: boolean;
  customProps?: { tags?: string[]; description?: string };
};

export default function AlphaIndex() {
  const category = useCurrentSidebarCategory();
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const items = category.items.filter(
    (item): item is DocItem =>
        item.type === 'link' && !item.docId.endsWith('/index')
  );

  // Collect all tags
  const allTags = Array.from(
    new Set(items.flatMap((i) => i.customProps?.tags ?? []))
  ).sort();

  const filtered = activeTag
    ? items.filter((i) => i.customProps?.tags?.includes(activeTag))
    : items;

  // Group alphabetically
  const grouped = filtered.reduce<Record<string, DocItem[]>>((acc, item) => {
    const letter = item.label[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(item);
    return acc;
  }, {});

  const letters = Object.keys(grouped).sort();

  return (
    <div className={styles.container}>
      {allTags.length > 0 && (
        <div className={styles.tags}>
          <button
            className={`${styles.tag} ${!activeTag ? styles.tagActive : ''}`}
            onClick={() => setActiveTag(null)}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              className={`${styles.tag} ${activeTag === tag ? styles.tagActive : ''}`}
              onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {letters.map((letter) => (
        <div key={letter} className={styles.group}>
          <span className={styles.letter}>{letter}</span>
          <ul className={styles.list}>
            {grouped[letter]
              .sort((a, b) => a.label.localeCompare(b.label))
              .map((item) => (
                <li key={item.href} className={styles.entry}>
                  <Link to={item.href} className={styles.entryLink}>
                    {item.label}
                  </Link>
                  {item.customProps?.description && (
                    <span className={styles.entryDesc}>
                      {' '}— {item.customProps.description}
                    </span>
                  )}
                </li>
              ))}
          </ul>
        </div>
      ))}

      {letters.length === 0 && (
        <p style={{ color: 'var(--stiplex-muted)' }}>No entries found.</p>
      )}
    </div>
  );
}