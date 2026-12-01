import { useState, useCallback } from 'react';
import { FlatList, ScrollView, View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import EdificioCard from '../components/EdificioCard';
import LabCard from '../components/LabCard';
import apiFetch from '../services/apiFetch';
import { Edificios } from '../utils/edificios';

const Dashboard = ({ navigation }) => {
  const [computadoras, setComputadoras] = useState([]);
  const [edificio, setEdificio] = useState(Edificios[0]); // por defecto aparece el edificio A
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarComputadoras = async () => {
    setCargando(true);
    setError('');
    try {
      const datos = await apiFetch('/api/labs/computers');
      setComputadoras(datos);
    } catch (err) {
      setError(err.message);
    }
    setCargando(false);
  };

  // En el celular las pestañas no se cierran al cambiar de una a otra, por eso usamos
  // useFocusEffect: se ejecuta cada vez que esta pantalla vuelve a mostrarse (así los conteos se actualizan)
  useFocusEffect(
    useCallback(() => {
      cargarComputadoras();
    }, [])
  );

  // Total de PC de un laboratorio
  const total = (lab) => computadoras.filter((pc) => pc.laboratorio === lab).length;

  // Cuenta las PC de un laboratorio según su estatus
  const contar = (lab, estatus) =>
    computadoras.filter((pc) => pc.laboratorio === lab && pc.estatus === estatus).length;

  const handleSelect = (edificioElegido) => {
    setEdificio(edificioElegido);
  };

  const handleVer = (laboratorio) => {
    navigation.navigate('Laboratorio', { nombre: laboratorio });
  };

  // Lo que va arriba de la lista: edificios, título y estados de carga/error
  const encabezado = (
    <View style={estilos.encabezadoLista}>
      <Text>Selecciona un edificio</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={estilos.edificios}>
        {Edificios.map((e) => (
          <EdificioCard
            key={e.nombre}
            edificio={e}
            seleccionado={e.nombre === edificio.nombre}
            handleSelect={handleSelect}
          />
        ))}
      </ScrollView>

      <Text style={estilos.subtitulo}>Laboratorios de {edificio.nombre}</Text>

      {cargando && <ActivityIndicator size="large" color="#404F68" />}
      {error !== '' && (
        <View>
          <Text style={estilos.mensajeError}>{error}</Text>
          <TouchableOpacity style={estilos.botonSecundario} onPress={cargarComputadoras}>
            <Text style={estilos.textoBotonSecundario}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <FlatList
      style={estilos.pantalla}
      contentContainerStyle={estilos.contenidoLista}
      data={edificio.laboratorios}
      keyExtractor={(lab) => lab}
      ListHeaderComponent={encabezado}
      renderItem={({ item }) => (
        <LabCard
          nombre={item}
          total={total(item)}
          disponibles={contar(item, 'DISPONIBLE')}
          ocupadas={contar(item, 'OCUPADA')}
          mantenimiento={contar(item, 'MANTENIMIENTO')}
          handleVer={handleVer}
        />
      )}
    />
  );
};

const estilos = StyleSheet.create({
  subtitulo: {
    fontSize: 18,
    fontWeight: '800',
    color: '#404F68',
    marginTop: 8,
  },
  edificios: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 4,
  },
  encabezadoLista: {
    gap: 12,
    marginBottom: 12,
  },
  mensajeError: {
    color: '#962D2D',
    fontWeight: '700',
  },
  botonSecundario: {
    borderWidth: 1,
    borderColor: '#404F68',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  textoBotonSecundario: {
    color: '#404F68',
    fontWeight: '700',
  },
  pantalla: {
    flex: 1,
    backgroundColor: '#B9C1D0',
  },
  contenidoLista: {
    padding: 16,
  },
});

export default Dashboard;
