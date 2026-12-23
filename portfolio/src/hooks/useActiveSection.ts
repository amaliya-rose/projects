import { useEffect, useState } from 'react';

/**
 * Tracks which section ID is currently dominant in the viewport
 * to highlight the corresponding navigation link.
 */
export function useActiveSection(sectionIds: string[], defaultId = 'about'): string {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        });

        let bestId = '';
        let bestRatio = -1;
        visibleMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        threshold: [0.15, 0.35, 0.6],
        rootMargin: '-18% 0px -38% 0px',
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
