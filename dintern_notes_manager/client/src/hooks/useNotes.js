import { useCallback, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import * as api from '../services/notesApi.js';

// Loads active and trashed notes matching the search, and reloads after changes
export function useNotes(search, sort) {
  const [notes, setNotes] = useState([]);
  const [trash, setTrash] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const latest = useRef(0);

  const reload = useCallback(async () => {
    const request = ++latest.current;
    try {
      const [active, trashed, all] = await Promise.all([
        api.fetchNotes({ search, sort }),
        api.fetchNotes({ search, sort, trashed: true }),
        api.fetchNotes({}),
      ]);
      if (request !== latest.current) return; // ignore out-of-date responses
      setNotes(active);
      setTrash(trashed);
      setTotal(all.length);
      setError('');
    } catch (err) {
      if (request === latest.current) setError(api.errorText(err));
    } finally {
      if (request === latest.current) setLoading(false);
    }
  }, [search, sort]);

  useEffect(() => {
    const timer = setTimeout(reload, 250);
    return () => clearTimeout(timer);
  }, [reload]);

  const run = async (action, message) => {
    try {
      await action();
      toast.success(message);
      await reload();
      return true;
    } catch (err) {
      toast.error(api.errorText(err));
      return false;
    }
  };

  return { notes, trash, total, loading, error, reload, run };
}
