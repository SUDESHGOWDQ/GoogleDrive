import React, { useEffect, useState } from 'react';

// ImageModal
// Shows selected image file metadata (no binary stored, so only placeholder preview if no dataURL).
// Accepts modal object from useModal { open, data, hide }.
export default function ImageModal({ modal, onDelete, onRename }) {
  const { open, data: file, hide } = modal;
  const [draft, setDraft] = useState('');
  const isImage = file?.mimeType?.startsWith?.('image/');

  useEffect(() => {
    if (file) setDraft(file.name);
  }, [file]);

  if (!open || !file) return null;

  const commitRename = () => {
    if (draft.trim() && draft !== file.name) onRename(file.id, draft.trim());
  };

  return (
    <div className="modal-overlay" onClick={hide}>
      <div
        className="modal surface"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <header className="modal__header">
          <h2 className="modal__title">Preview</h2>
          <button className="modal__close" onClick={hide} aria-label="Close">
            ×
          </button>
        </header>
        <div className="modal__body">
          {isImage ? (
            <div className="modal__preview-wrapper">
              {file.dataUrl ? (
                <img
                  src={file.dataUrl}
                  alt={file.name}
                  style={{
                    width: '100%',
                    maxHeight: 320,
                    objectFit: 'contain',
                    background: 'var(--color-surface-alt)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 8,
                  }}
                />
              ) : (
                <div className="modal__image-placeholder" aria-label="Image">
                  🖼️
                </div>
              )}
            </div>
          ) : (
            <p>Not an image.</p>
          )}
          <div className="modal__fields">
            <label className="modal__field-label">Name</label>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commitRename}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  commitRename();
                  hide();
                }
              }}
            />
            <div className="modal__meta">
              <span className="inline-code">{file.mimeType || 'unknown'}</span>
              {typeof file.size === 'number' && (
                <span>{(file.size / 1024).toFixed(1)} KB</span>
              )}
            </div>
          </div>
        </div>
        <footer className="modal__footer">
          <button
            className="btn"
            onClick={() => {
              commitRename();
              hide();
            }}
          >
            Done
          </button>
          <button className="btn btn--danger" onClick={() => onDelete(file.id)}>
            Delete
          </button>
        </footer>
      </div>
    </div>
  );
}
