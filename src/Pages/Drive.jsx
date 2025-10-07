import React, { useState } from 'react';
import FileList from '../components/FileList';
import FileUploader from '../components/FileUploader';
import { useFiles } from '../hooks/useFiles';
import { useModal } from '../hooks/useModal';
import ImageModal from '../components/ImageModal';

const Drive = () => {
  const { files, addItems, uploadToFolder, remove, rename } = useFiles();
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'
  const imageModal = useModal(); // data holds file object

  const handleImageClick = (file) => {
    if (file.mimeType?.startsWith('image/')) {
      imageModal.show(file);
    }
  };

  return (
    <div className="drive-root container">
      <header className="drive-header">
        <h1 className="drive-title">📂 My Drive</h1>
        <div className="toolbar gap-sm">
          <div className="view-toggle" role="group" aria-label="Toggle view mode">
            <button
              className={'btn' + (viewMode === 'list' ? ' btn--primary' : '')}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
            <button
              className={'btn' + (viewMode === 'grid' ? ' btn--primary' : '')}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </button>
          </div>
        </div>
      </header>
      <section className="uploader-section">
        <FileUploader onUpload={addItems} />
      </section>
      <section className="files-section surface">
        <FileList
          files={files}
          onDelete={remove}
          onUploadToFolder={uploadToFolder}
          onRename={rename}
          onPreview={handleImageClick}
          viewMode={viewMode}
        />
      </section>
      <ImageModal
        modal={imageModal}
        onDelete={(id) => {
          remove(id);
          imageModal.hide();
        }}
        onRename={(id, name) => rename(id, name)}
      />
    </div>
  );
};

export default Drive;
