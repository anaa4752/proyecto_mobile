import { useState, useContext, useCallback } from 'react';
import { FlatList, View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import TarjetaSesion from '../components/SessionCard';
import { AuthContext } from '../context/AuthContext';
import apiFetch from '../services/apiFetch';

// Solo la ve el USER (la pestaña no existe para el ADMIN)
const MiSesion = () => {
  const { usuario } = useContext(AuthContext);
  const [asignaciones, setAsignaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarAsignaciones = async () => {
    setCargando(true);
    setError('');
    try {
      const datos = await apiFetch('/api/labs/assignments');
      const propias = datos.filter((a) => a.estatus === 'ASIGNADA' && a.userId === usuario.id);
      setAsignaciones(propias);
    } catch (err) {
      setError(err.message);
    }
    setCargando(false);
  };

  // Se ejecuta cada vez que la pestaña se muestra (así aparece la asignación recién hecha)
  useFocusEffect(
    useCallback(() => {
      cargarAsignaciones();
    }, [])
  );

  // Lo que se ve cuando la lista está vacía
  const vacia = (
    <View style={estilos.vacia}>
      <Text style={estilos.vaciaTitulo}>No tienes ningún equipo asignado</Text>
      <Text>Ve a Laboratorios y elige una computadora disponible.</Text>
    </View>
  );

  return (
    <FlatList
      style={estilos.pantalla}
      contentContainerStyle={estilos.contenidoLista}
      data={asignaciones}
      keyExtractor={(a) => String(a.assignmentId)}
      ListHeaderComponent={
        <View style={estilos.encabezadoLista}>
          {cargando && <ActivityIndicator size="large" color="#404F68" />}
          {error !== '' && <Text style={estilos.mensajeError}>{error}</Text>}
        </View>
      }
      ListEmptyComponent={!cargando && error === '' ? vacia : null}
      renderItem={({ item }) => <TarjetaSesion asignacion={item} recargar={cargarAsignaciones} />}
    />
  );
};

const estilos = StyleSheet.create({
  vacia: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    gap: 6,
  },
  vaciaTitulo: {
    fontSize: 18,
    fontWeight: '800',
    color: '#404F68',
  },
  pantalla: {
    flex: 1,
    backgroundColor: '#B9C1D0',
  },
  contenidoLista: {
    padding: 16,
  },
  encabezadoLista: {
    gap: 12,
    marginBottom: 12,
  },
  mensajeError: {
    color: '#962D2D',
    fontWeight: '700',
  },
});

export default MiSesion;
