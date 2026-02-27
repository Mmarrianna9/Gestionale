import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8081/api', // Nota la porta 8081 che abbiamo visto nei log
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;