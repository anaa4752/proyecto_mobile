import { useState, useEffect } from 'react';
import { FlatList, View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import PcCard from '../components/PcCard';
import apiFetch from '../services/apiFetch';
import FormularioAsignacion from '../components/FormAssignment';

// Opciones del filtro de estatus (en el celular se usan botones en lugar de un select)
const FILTROS = [
  { valor: 'TODOS', nombre: 'Todos' },
  { valor: 'DISPONIBLE', nombre: 'Disponibles' },
  { valor: 'OCUPADA', nombre: 'Ocupadas' },
  { valor: 'MANTENIMIENTO', nombre: 'Mantenimiento' },
];

// C1: cuadrícula de computadoras de UN laboratorio (el nombre llega por route.params)
const Laboratorio = ({ route }) => {
  const { nombre } = route.params;
  const [computadoras, setComputadoras] = useState([]);
  const [estatus, setEstatus] = useState('TODOS');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [pcSeleccionada, setPcSeleccionada] = useState(null); // abre el modal de asignación


  const cargarComputadoras = async () => {
    setCargando(true);
    setError('');
    try {
      const datos = await apiFetch('/api/labs/computers');
      // nos quedamos solo con las PC del laboratorio elegido
      setComputadoras(datos.filter((pc) => pc.laboratorio === nombre));
    } catch (err) {
      setError(err.message);
    }
    setCargando(false);
  };

  // Se ejecuta al abrir la pantalla y cada vez que cambia el laboratorio
  useEffect(() => {
    cargarComputadoras();
  }, [nombre]);

  // Si hay un estatus elegido, se muestran solo las PC con ese estatus
  let pcsFiltradas = computadoras;
  if (estatus !== 'TODOS') {
    pcsFiltradas = computadoras.filter((pc) => pc.estatus === estatus);
  }

  const handleSelectEstatus = (nuevoEstatus) => {
    setEstatus(nuevoEstatus);
  };

  const handleAsignar = (pc) => {
  setPcSeleccionada(pc);
};

  // Lo que va arriba de la cuadrícula: título, filtros, leyenda y estados de carga/error
  const encabezado = (
    <View style={estilos.encabezadoLista}>
      <Text style={estilos.titulo}>LABORATORIO {nombre}</Text>

      <View style={estilos.filtros}>
        {FILTROS.map((f) => (
          <TouchableOpacity
            key={f.valor}
            style={estatus === f.valor ? [estilos.filtro, estilos.filtroActivo] : estilos.filtro}
            onPress={() => handleSelectEstatus(f.valor)}
          >
            <Text style={estatus === f.valor ? [estilos.filtroTexto, estilos.filtroTextoActivo] : estilos.filtroTexto}>
              {f.nombre}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={estilos.leyenda}>
        <Text style={estilos.leyendaOk}>● DISPONIBLE</Text>
        <Text style={estilos.leyendaBad}>■ OCUPADA</Text>
        <Text style={estilos.leyendaWarn}>▲ MANTENIMIENTO</Text>
      </View>

      {cargando && <ActivityIndicator size="large" color="#404F68" />}
      {error !== '' && (
        <View>
          <Text style={estilos.mensajeError}>{error}</Text>
          <TouchableOpacity style={estilos.botonSecundario} onPress={cargarComputadoras}>
            <Text style={estilos.textoBotonSecundario}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      )}
      {!cargando && error === '' && pcsFiltradas.length === 0 && <Text>No hay computadoras con ese filtro.</Text>}
    </View>
  );

  return (
    <>
    <FlatList
      style={estilos.pantalla}
      contentContainerStyle={estilos.contenidoLista}
      data={pcsFiltradas}
      keyExtractor={(pc) => String(pc.id)}
      numColumns={2}
      columnWrapperStyle={estilos.fila}
      ListHeaderComponent={encabezado}
      renderItem={({ item }) => <PcCard pc={item} handleAsignar={handleAsignar} />}
    />
    {pcSeleccionada && (
        <FormularioAsignacion
          pc={pcSeleccionada}
          setPcSeleccionada={setPcSeleccionada}
          recargar={cargarComputadoras}
        />
      )}
    </>
  );
};

const estilos = StyleSheet.create({
  titulo: {
    fontSize: 20,
    fontWeight: '800',
    color: '#404F68',
  },
  filtros: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filtro: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#404F68',
    backgroundColor: '#FFFFFF',
  },
  filtroActivo: {
    backgroundColor: '#404F68',
  },
  filtroTexto: {
    color: '#404F68',
    fontWeight: '700',
  },
  filtroTextoActivo: {
    color: '#FFFFFF',
  },
  leyenda: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  leyendaOk: {
    color: '#17613F',
    fontWeight: '700',
    fontSize: 12,
  },
  leyendaBad: {
    color: '#962D2D',
    fontWeight: '700',
    fontSize: 12,
  },
  leyendaWarn: {
    color: '#7A4E00',
    fontWeight: '700',
    fontSize: 12,
  },
  fila: {
    justifyContent: 'space-between',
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

export default Laboratorio;
