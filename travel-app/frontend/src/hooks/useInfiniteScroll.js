import { useState, useEffect, useRef } from 'react';

const PAGE_SIZE = 8;

/**
 * Infinite scroll hook using IntersectionObserver.
 * Resets to page 1 whenever `items` reference changes (new filter applied).
 */
export function useInfiniteScroll(items) {
  const [page, setPage] = useState(1);
  const sentinelRef = useRef(null);

  // Reset pagination when the filtered list changes
  useEffect(() => {
    setPage(1);
  }, [items]);

  const visibleItems = items.slice(0, page * PAGE_SIZE);
  const hasMore = page * PAGE_SIZE < items.length;

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setPage((p) => p + 1);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore]);

  return { visibleItems, sentinelRef, hasMore, total: items.length };
}
