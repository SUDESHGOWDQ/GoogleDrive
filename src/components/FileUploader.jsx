import React, { useState, useRef } from 'react';

// Simpler uploader: add folder, add logical file, or pick real media.
// Real media stored only as metadata (no binary persistence with json-server).
const FileUploader = ({ onUpload }) => {
  const [name, setName] = useState('');
  const [kind, setKind] = useState('file');
  const [previews, setPreviews] = useState([]); // dataURLs for instant image preview
  const inputRef = useRef(null);

  const submit = (e) => {
    e.preventDefault();
    onUpload({ name, type: kind, parentId: null });
    setName('');
  };

  const handleSelect = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const enriched = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            if (file.type.startsWith('image/')) {
              const reader = new FileReader();
              reader.onload = () =>
                resolve({
                  name: file.name,
                  type: 'file',
                  parentId: null,
                  size: file.size,
                  mimeType: file.type,
                  dataUrl: reader.result,
                });
              reader.readAsDataURL(file);
            } else {
              resolve({
                name: file.name,
                type: 'file',
                parentId: null,
                size: file.size,
                mimeType: file.type,
              });
            }
          })
      )
    );

    setPreviews(
      enriched
        .filter((f) => f.mimeType?.startsWith('image/') && f.dataUrl)
        .map((f) => ({ name: f.name, url: f.dataUrl }))
    );

    onUpload(enriched);
    e.target.value = '';
  };

  return (
    <div className="uploader surface">
      <form onSubmit={submit} className="uploader__form">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          required
          className="uploader__input"
        />
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value)}
          className="uploader__select"
        >
          <option value="file">Logical File</option>
          <option value="folder">Folder</option>
        </select>
        <button className="btn btn--primary">Add</button>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="btn btn--secondary"
        >
          Upload Media
        </button>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          style={{ display: 'none' }}
          onChange={handleSelect}
        />
      </form>
      {previews.length > 0 && (
        <div className="uploader__previews">
          {previews.map((p) => (
            <figure key={p.url}>
              <img src={p.url} alt={p.name} />
              <figcaption>{p.name}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUploader;
