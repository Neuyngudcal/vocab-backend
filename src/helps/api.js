import axios from 'axios';

const api = axios.create({
    baseURL: 'https://vocab-backend-m9nt.onrender.com/vocabs'
});

api.interceptors.response.use(
    response => response.data,
    error => {
        console.error('API Error:', error);
        return null;
    }
);

export const viewAllWords = () => api.get('/');
export const viewWordsById = id => api.get(`/${id}`);
export const addNewWord = word => api.post('/', word);
export const editWord = (id, word) => api.put(`/${id}`, word);
export const deleteWord = id => api.delete(`/${id}`);
export const searchWord = id => api.get(`/${id}`);