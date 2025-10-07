import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000',
});

export const getFiles = () => API.get('/files');
export const createFile = (file) => API.post('/files', file);
export const deleteFile = (id) => API.delete(`/files/${id}`);
export const updateFile = (id, data) => API.patch(`/files/${id}`, data);
