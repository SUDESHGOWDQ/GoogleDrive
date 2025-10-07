# Mini Drive (React + json-server)

A lightweight mock cloud drive built with React (Vite) + json-server. Now supports selecting real image & video files (metadata only) and uploading them directly into folders by clicking the folder.

## Current Features

- Create folders
- Create logical (metadata) files
- Upload image/video files to root (button) or into a folder (click folder name)
- Nested hierarchy using `parentId`
- Emoji icons: 📁 folder, 🖼️ image, 🎬 video, 📄 generic file
- Shows basic size (KB) for media files

## Tech Stack

- React 18 + Vite
- json-server (mock REST)
- Axios
- nanoid

## Data Model

Each stored record shape:

```json
{
  "id": "string",
  "type": "folder" | "file",
  "name": "string",
  "parentId": "string | null",
  "size": 123,          // media files only
  "mimeType": "image/png", // media files only
  "createdAt": "ISO-STRING"
}
```

Root items have `parentId: null`.

Binary file data is NOT stored (json-server limitation); only metadata is saved.

## Scripts

| Script               | Description                   |
| -------------------- | ----------------------------- |
| `npm run dev:server` | Start json-server (port 5000) |
| `npm run dev:client` | Start Vite dev server (5173)  |
| `npm run dev`        | Run both concurrently         |
| `npm run build`      | Build production bundle       |
| `npm run preview`    | Preview production build      |

## Running Locally

```powershell
npm install
npm run dev
```

Then open: http://localhost:5173

API base currently used in code: `http://localhost:5000` (endpoints: `/files`).

## How to Upload Media

1. Create a folder (form: choose Folder, name it, Add)
2. Click the folder name (📁) -> file picker opens for images/videos
3. Select one or many; they appear nested under that folder
4. For root-level media: click "Upload Images/Videos to Root"

Logical files (non-media) can be added via the form selecting "Logical File".

## Possible Enhancements

- Actual file storage (needs backend / S3 / etc.)
- Breadcrumb navigation
- Drag & drop moving and uploading
- Image thumbnail previews
- Video duration extraction
- Search, sorting, filtering
- Pagination / virtualization for large lists
- Tests (Jest / RTL)

## License

MIT
