import { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { View, Text, StyleSheet } from 'react-native';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const ICONOS = { DISPONIBLE: '●', OCUPADA: '■', MANTENIMIENTO: '▲' };

const PcCard = ({ pc, handleAsignar }) => {
  const { usuario } = useContext(AuthContext);
  let colorBorde = estilos.pcDisponible;
  let colorEtiqueta = estilos.estatusDisponible;
  if (pc.estatus === 'OCUPADA') {
    colorBorde = estilos.pcOcupada;
    colorEtiqueta = estilos.estatusOcupada;
  } else if (pc.estatus === 'MANTENIMIENTO') {
    colorBorde = estilos.pcMantenimiento;
    colorEtiqueta = estilos.estatusMantenimiento;
  }

  const disponible = pc.estatus === 'DISPONIBLE';

  return (
    <View style={[estilos.pc, colorBorde]}>
      <Text style={estilos.pcInventario}>{pc.numeroInventario}</Text>
      <Text style={estilos.pcSpecs}>{pc.especificaciones}</Text>
      <Text style={[estilos.pcEstatus, colorEtiqueta]}>{ICONOS[pc.estatus]} {pc.estatus}</Text>
      {usuario.rol === 'USER' && (
        <TouchableOpacity
          style={disponible ? estilos.btnAsignar : [estilos.btnAsignar, estilos.btnAsignarDeshabilitado]}
          disabled={!disponible}
          onPress={() => handleAsignar(pc)}
        >
          <Text style={estilos.btnAsignarTexto}>Asignar</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const estilos = StyleSheet.create({
  pc: {
    width: '48%',
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderTopWidth: 6,
    borderTopColor: '#7A859D',
    padding: 12,
    gap: 6,
    elevation: 3,
  },
  pcDisponible: {
    borderTopColor: '#1F7A52',
  },
  pcOcupada: {
    borderTopColor: '#B83A3A',
  },
  pcMantenimiento: {
    borderTopColor: '#E0A800',
  },
  pcInventario: {
    fontSize: 16,
    fontWeight: '800',
    color: '#404F68',
  },
  pcSpecs: {
    fontSize: 12,
    color: '#404F68',
  },
  pcEstatus: {
    alignSelf: 'flex-start',
    fontSize: 11,
    fontWeight: '700',
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 999,
    overflow: 'hidden',
  },
  estatusDisponible: {
    color: '#17613F',
    backgroundColor: '#E4F1EA',
  },
  estatusOcupada: {
    color: '#962D2D',
    backgroundColor: '#F8E4E4',
  },
  estatusMantenimiento: {
    color: '#7A4E00',
    backgroundColor: '#FBF0C9',
  },

  btnAsignar: {
    backgroundColor: '#404F68',
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  btnAsignarTexto: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  btnAsignarDeshabilitado: {
    backgroundColor: '#B9C1D0',
  },
});

export default PcCard;