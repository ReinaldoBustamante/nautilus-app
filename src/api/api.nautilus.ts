import axios from 'axios'
import { useStore } from '../app/app.store';

export const nautilusApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true
});

nautilusApi.interceptors.request.use((config) => {
    const token = useStore.getState().accessToken; // Acceso directo al estado fuera de un componente
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Interceptor de Respuestas: Maneja el error 401
nautilusApi.interceptors.response.use(
    (response) => response, // Si todo sale bien, pasa la respuesta
    (error) => {
        if (error.response?.status === 401) {
            // El token expiró o es inválido
            console.warn("Sesión expirada. Redirigiendo...");

            // Llamamos a setLogout del store
            useStore.getState().setLogout();

            // Opcional: Redirigir al login forzosamente
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);