import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 10000 });

export const fetchNotes = async (params) => (await api.get('/notes', { params })).data;
export const createNote = async (data) => (await api.post('/notes', data)).data;
export const updateNote = async (id, data) => (await api.put(`/notes/${id}`, data)).data;
export const deleteNote = async (id) => (await api.delete(`/notes/${id}`)).data;
export const errorText = (err) => err.response?.data?.message || 'Cannot reach the server. Check that the backend is running.';
