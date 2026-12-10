import { useEffect, useRef, useState } from 'react';
import { router } from '@inertiajs/react';

/**
 * Native drag-and-drop reordering for a paginated table.
 *
 * The current page is renumbered server-side using the page offset so the
 * global sort_order values stay stable across pages.
 */
export default function useRowReorder(items, endpoint, page = 1) {
  const [rows, setRows] = useState(items);
  const [draggingId, setDraggingId] = useState(null);
  const fromIndex = useRef(null);

  useEffect(() => {
    setRows(items);
  }, [items]);

  const start = (event, index, id) => {
    fromIndex.current = index;
    setDraggingId(id);
    event.dataTransfer.effectAllowed = 'move';
    // Firefox requires some data to start a drag.
    event.dataTransfer.setData('text/plain', String(id));
  };

  const over = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  };

  const drop = (index) => {
    const from = fromIndex.current;
    fromIndex.current = null;
    setDraggingId(null);

    if (from === null || from === index) {
      return;
    }

    const next = [...rows];
    const [moved] = next.splice(from, 1);
    next.splice(index, 0, moved);

    setRows(next);

    router.patch(
      endpoint,
      { ids: next.map((row) => row.id), page },
      { preserveScroll: true, preserveState: true }
    );
  };

  const end = () => {
    fromIndex.current = null;
    setDraggingId(null);
  };

  return { rows, draggingId, start, over, drop, end };
}
