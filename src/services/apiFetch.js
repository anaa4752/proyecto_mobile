import * as SecureStore from 'expo-secure-store';
import { Alert } from 'react-native';

const API_URL = process.env.EXPO_PUBLIC_API_URL;
const APP_TOKEN = process.env.EXPO_PUBLIC_API_APP_TOKEN;

let alExpirarSesion = null;

const registrarAlExpirar = (funcion) => {
  alExpirarSesion = funcion;
};

// Todas las peticiones a la API pasan por aquí
const apiFetch = async (endpoint, metodo = 'GET', body = null) => {
  // Si no hay variables de entorno no podrá seguir
  if (!API_URL || !APP_TOKEN) {
    throw new Error('Falta configurar EXPO_PUBLIC_API_URL y EXPO_PUBLIC_API_APP_TOKEN en el archivo .env');
  }

  // En el celular el token se guarda en SecureStore (equivale a localStorage) y se lee con await
  const token = await SecureStore.getItemAsync('token');

  // La API usa doble autenticación: un token de app + uno de usuario
  const headers = {
    'Content-Type': 'application/json',
    'x-api-token': APP_TOKEN,
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${endpoint}`, {
      method: metodo,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    // Sin internet o el servidor (Render) todavía despertando
    throw new Error('No se pudo conectar con el servidor. Revisa tu internet e intenta de nuevo.');
  }

  const datos = await respuesta.json().catch(() => ({})); // Si la respuesta no es JSON, devuelve un objeto vacío

  if (respuesta.status === 400) {
    // La API manda en "errors" el detalle de cada campo inválido
    if (datos.errors && datos.errors.length > 0) {
      const detalles = datos.errors.map((e) => e.mensaje).join('. ');
      throw new Error(detalles);
    }
    throw new Error(datos.message || 'Error en la solicitud');
  }

  if (respuesta.status === 401) {
    // 401 indica que el token de usuario es inválido o expiró; si no es un endpoint de auth, fuerza un cierre de sesión
    if (!endpoint.startsWith('/api/auth/')) {
      if (alExpirarSesion) {
        await alExpirarSesion();
      }
      throw new Error('Tu sesión expiró. Inicia sesión de nuevo.');
    }
    throw new Error(datos.message || 'Credenciales incorrectas');
  }

  if (respuesta.status === 403) {
    Alert.alert('Acceso restringido', 'No tienes permiso para realizar esta acción');
    throw new Error('Acceso restringido');
  }

  if (respuesta.status === 404) {
    throw new Error(datos.message || 'No se encontró lo que buscas');
  }

  if (respuesta.status === 500) {
    throw new Error('Error del servidor, intenta más tarde');
  }

  if (!respuesta.ok) {
    throw new Error(datos.message || `Error ${respuesta.status}`);
  }

  return datos;
};

export { registrarAlExpirar };
export default apiFetch;