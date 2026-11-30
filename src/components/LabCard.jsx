import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Tarjeta de un laboratorio: muestra cuántas PC hay en cada estatus
const LabCard = ({ nombre, total, disponibles, ocupadas, mantenimiento, handleVer }) => {
  return (
    <View style={estilos.labTarjeta}>

      <Text style={estilos.labNombre}>{nombre}</Text>
      <Text style={estilos.labTotal}>{total} computadoras</Text>

      <Text style={estilos.labOk}>● Disponibles: {disponibles}</Text>
      <Text style={estilos.labBad}>■ Ocupadas: {ocupadas}</Text>
      <Text style={estilos.labWarn}>▲ En mantenimiento: {mantenimiento}</Text>

      <TouchableOpacity style={estilos.labBoton} onPress={() => handleVer(nombre)}>
        <Text style={estilos.labBotonTexto}>Ver computadoras</Text>
      </TouchableOpacity>
    </View>
  );
};

const estilos = StyleSheet.create({
  labTarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    gap: 4,
    alignItems: 'center',
    elevation: 3,
    marginBottom: 12,
  },
  labNombre: {
    fontSize: 20,
    fontWeight: '800',
    color: '#404F68',
  },
  labTotal: {
    color: '#7A859D',
    marginBottom: 4,
  },
  labOk: {
    color: '#17613F',
    fontWeight: '700',
  },
  labBad: {
    color: '#962D2D',
    fontWeight: '700',
  },
  labWarn: {
    color: '#7A4E00',
    fontWeight: '700',
  },
  labBoton: {
    backgroundColor: '#404F68',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginTop: 8,
  },
  labBotonTexto: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

export default LabCard;