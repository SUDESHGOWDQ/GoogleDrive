import React, { useRef, useState } from 'react';

// Helper to filter children by parentId
const getChildren = (files, parentId = null) =>
  files.filter((f) => (f.parentId ?? null) === parentId);

const FileNode = ({ file, files, onDelete, onUploadToFolder, onRename, onPreview }) => {
  const inputRef = useRef(null);
  const isFolder = file.type === 'folder';
  const children = getChildren(files, file.id);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(file.name);

  const handleFolderClick = (e) => {
    // Prevent expanding logic for now; directly trigger upload chooser
    if (isFolder) {
      e.stopPropagation();
      if (inputRef.current) inputRef.current.click();
    }
  };

  const handleFileSelection = (e) => {
    const fileList = Array.from(e.target.files || []);
    if (fileList.length && onUploadToFolder) {
      onUploadToFolder(file.id, fileList);
    }
    // reset so selecting same file again re-triggers change
    e.target.value = '';
  };

  // Icon logic for media previews (simple emojis for now)
  let icon = '📄';
  if (isFolder) icon = '📁';
  else if (file.mimeType?.startsWith('image/')) icon = '🖼️';
  else if (file.mimeType?.startsWith('video/')) icon = '🎬';

  const sizeLabel =
    typeof file.size === 'number' ? `(${(file.size / 1024).toFixed(1)} KB)` : '';
  const mediaBadge =
    !isFolder &&
    (file.mimeType?.startsWith('image/') || file.mimeType?.startsWith('video/')) ? (
      <span
        style={{
          fontSize: '10px',
          background: '#eef',
          padding: '2px 4px',
          borderRadius: '4px',
        }}
      >
        {file.mimeType.split('/')[0]}
      </span>
    ) : null;

  const commitRename = () => {
    if (draft.trim() && draft !== file.name) onRename(file.id, draft.trim());
    setEditing(false);
  };

  const handleLabelClick = () => {
    if (isFolder) {
      handleFolderClick(new Event('click'));
    } else if (file.mimeType?.startsWith('image/')) {
      onPreview?.(file);
    }
  };

  return (
    <li className="file-node">
      <div className="file-node__row flex gap-sm" style={{ flexWrap: 'wrap' }}>
        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitRename}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitRename();
              if (e.key === 'Escape') {
                setDraft(file.name);
                setEditing(false);
              }
            }}
            className="file-node__rename-input"
          />
        ) : (
          <span
            className={'file-node__label' + (isFolder ? ' file-node__label--folder' : '')}
            onClick={handleLabelClick}
            title={
              isFolder
                ? 'Click to upload images/videos into this folder'
                : file.mimeType?.startsWith('image/')
                  ? 'Click to preview'
                  : file.name
            }
          >
            {icon} {file.name} {sizeLabel}
          </span>
        )}
        {mediaBadge}
        <div className="flex gap-sm">
          {!editing && (
            <button onClick={() => setEditing(true)} className="btn btn--ghost">
              Rename
            </button>
          )}
          <button onClick={() => onDelete(file.id)} className="btn btn--danger">
            Delete
          </button>
        </div>
        {isFolder && (
          <>
            <input
              type="file"
              ref={inputRef}
              style={{ display: 'none' }}
              multiple
              accept="image/*,video/*"
              onChange={handleFileSelection}
              className="file-node__file-input"
            />
          </>
        )}
      </div>
      {children.length > 0 && (
        <ul className="file-node__children">
          {children.map((child) => (
            <FileNode
              key={child.id}
              file={child}
              files={files}
              onDelete={onDelete}
              onUploadToFolder={onUploadToFolder}
              onRename={onRename}
              onPreview={onPreview}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

const FileList = ({
  files,
  onDelete,
  onUploadToFolder,
  onRename,
  onPreview,
  viewMode = 'list',
}) => {
  const rootItems = getChildren(files, null);
  if (viewMode === 'grid') {
    return (
      <div
        className="file-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))',
          gap: 16,
        }}
      >
        {rootItems.map((file) => (
          <div
            key={file.id}
            className="file-card surface"
            style={{
              padding: 10,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              background: 'var(--color-surface-alt)',
            }}
          >
            <div style={{ fontSize: 28 }}>
              {file.type === 'folder' ? (
                '📁'
              ) : file.mimeType?.startsWith('image/') && file.dataUrl ? (
                <img
                  src={file.dataUrl}
                  alt={file.name}
                  style={{
                    width: '100%',
                    aspectRatio: '1/1',
                    objectFit: 'cover',
                    borderRadius: 6,
                    border: '1px solid var(--color-border)',
                  }}
                />
              ) : file.mimeType?.startsWith('image/') ? (
                '🖼️'
              ) : file.mimeType?.startsWith('video/') ? (
                '🎬'
              ) : (
                '📄'
              )}
            </div>
            <div
              className="file-card__name"
              style={{
                fontSize: 13,
                fontWeight: 600,
                lineHeight: 1.3,
                wordBreak: 'break-word',
              }}
            >
              {file.name}
            </div>
            <div className="flex" style={{ gap: 6, flexWrap: 'wrap' }}>
              <button
                className="btn btn--ghost"
                style={{ padding: '2px 6px', fontSize: 12 }}
                onClick={() => onPreview(file)}
              >
                Open
              </button>
              <button
                className="btn btn--ghost"
                style={{ padding: '2px 6px', fontSize: 12 }}
                onClick={() =>
                  onRename(file.id, prompt('New name', file.name) || file.name)
                }
              >
                Rename
              </button>
              <button
                className="btn btn--danger"
                style={{ padding: '2px 6px', fontSize: 12 }}
                onClick={() => onDelete(file.id)}
              >
                Del
              </button>
            </div>
            {file.type === 'folder' && (
              <input
                type="file"
                multiple
                style={{ fontSize: 11 }}
                accept="image/*,video/*"
                onChange={(e) => {
                  const list = Array.from(e.target.files || []);
                  if (list.length) onUploadToFolder(file.id, list);
                  e.target.value = '';
                }}
              />
            )}
          </div>
        ))}
      </div>
    );
  }
  return (
    <ul className="file-list" style={{ listStyle: 'none', paddingLeft: 0 }}>
      {rootItems.map((file) => (
        <FileNode
          key={file.id}
          file={file}
          files={files}
          onDelete={onDelete}
          onUploadToFolder={onUploadToFolder}
          onRename={onRename}
          onPreview={onPreview}
        />
      ))}
    </ul>
  );
};

export default FileList;
