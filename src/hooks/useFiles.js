import { useCallback, useEffect, useState } from 'react';
import { getFiles, createFile, deleteFile, updateFile } from '../services/api';
import { nanoid } from 'nanoid';

export function useFiles() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getFiles();
      setFiles(res.data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addItems = useCallback(
    async (rawItems) => {
      const items = Array.isArray(rawItems) ? rawItems : [rawItems];
      const enriched = items.map((it) => ({
        id: nanoid(),
        createdAt: new Date().toISOString(),
        ...it,
      }));
      for (const item of enriched) {
        await createFile(item);
      }
      await refresh();
    },
    [refresh]
  );

  const uploadToFolder = useCallback(
    async (folderId, fileList) => {
      const items = await Promise.all(
        Array.from(fileList).map(
          (f) =>
            new Promise((resolve) => {
              if (f.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = () =>
                  resolve({
                    id: nanoid(),
                    name: f.name,
                    type: 'file',
                    parentId: folderId,
                    size: f.size,
                    mimeType: f.type,
                    dataUrl: reader.result,
                    createdAt: new Date().toISOString(),
                  });
                reader.readAsDataURL(f);
              } else {
                resolve({
                  id: nanoid(),
                  name: f.name,
                  type: 'file',
                  parentId: folderId,
                  size: f.size,
                  mimeType: f.type,
                  createdAt: new Date().toISOString(),
                });
              }
            })
        )
      );
      for (const item of items) await createFile(item);
      await refresh();
    },
    [refresh]
  );

  const remove = useCallback(
    async (id) => {
      await deleteFile(id);
      await refresh();
    },
    [refresh]
  );

  const rename = useCallback(
    async (id, name) => {
      await updateFile(id, { name });
      await refresh();
    },
    [refresh]
  );

  return { files, loading, error, refresh, addItems, uploadToFolder, remove, rename };
}
