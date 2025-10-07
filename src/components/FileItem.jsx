import React from 'react';

const FileItem = ({ file, onDelete }) => {
  const icon = file.type === 'folder' ? '📁' : '📄';

  return (
    <li style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
      <span>
        {icon} {file.name}
      </span>
      <button onClick={() => onDelete(file.id)} style={{ color: 'red' }}>
        Delete
      </button>
    </li>
  );
};

export default FileItem;
