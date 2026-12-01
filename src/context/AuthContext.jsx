import { createContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { registrarAlExpirar } from '../services/apiFetch';

// Guarda la sesión del usuario para compartirla con todas las pantallas; separamos la lógica del almacenamiento
// SecureStore guarda los datos cifrados en el celular (es la versión segura de localStorage)
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [usuario, setUsuario] = useState(null);
  // SecureStore es asíncrono: hasta que termina de leer no sabemos si hay sesión guardada
  const [cargandoSesion, setCargandoSesion] = useState(true);

  const cerrarSesion = async () => {
    await SecureStore.deleteItemAsync('token');
    await SecureStore.deleteItemAsync('usuario');
    setToken(null);
    setUsuario(null);
  };

  // Al abrir la app leemos lo que quedó guardado
  useEffect(() => {
    const leerSesion = async () => {
      try {
        const tokenGuardado = await SecureStore.getItemAsync('token');
        const usuarioGuardado = await SecureStore.getItemAsync('usuario');
        if (tokenGuardado && usuarioGuardado) {
          setToken(tokenGuardado);
          setUsuario(JSON.parse(usuarioGuardado));
        }
      } catch (err) {
        console.log('No se pudo leer la sesión guardada', err);
      }
      setCargandoSesion(false);
    };
    leerSesion();
  }, []);

  // Para que apiFetch pueda cerrar la sesión cuando la API responde 401
  useEffect(() => {
    registrarAlExpirar(cerrarSesion);
  }, []);

  const iniciarSesion = async (nuevoToken, nuevoUsuario) => {
    await SecureStore.setItemAsync('token', nuevoToken);
    await SecureStore.setItemAsync('usuario', JSON.stringify(nuevoUsuario));
    setToken(nuevoToken);
    setUsuario(nuevoUsuario);
  };

  return (
    <AuthContext.Provider value={{ token, usuario, cargandoSesion, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
