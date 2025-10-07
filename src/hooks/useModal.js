import { useCallback, useState } from 'react';

export function useModal(initial = null) {
  const [data, setData] = useState(initial);
  const [open, setOpen] = useState(false);

  const show = useCallback((d = null) => {
    setData(d);
    setOpen(true);
  }, []);
  const hide = useCallback(() => {
    setOpen(false);
    setData(null);
  }, []);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  return { open, data, show, hide, toggle, setData };
}
