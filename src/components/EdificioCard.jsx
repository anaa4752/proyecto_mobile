import { Text, TouchableOpacity, StyleSheet } from 'react-native';

// Botón de un edificio: igual que un componente con props, avisa al padre con handleSelect
const EdificioCard = ({ edificio, seleccionado, handleSelect }) => {
  return (
    <TouchableOpacity
      style={seleccionado ? [estilos.edificio, estilos.edificioActivo] : estilos.edificio}
      onPress={() => handleSelect(edificio)}
    >
      <Text style={estilos.edificioIcono}>🏢</Text>
      <Text style={estilos.edificioNombre}>{edificio.nombre}</Text>
    </TouchableOpacity>
  );
};

const estilos = StyleSheet.create({
  edificio: {
    width: 96,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  edificioActivo: {
    borderColor: '#404F68',
    backgroundColor: '#F2F2F2',
  },
  edificioNombre: {
    color: '#404F68',
    fontWeight: '700',
    textAlign: 'center',
  },
});

export default EdificioCard;
