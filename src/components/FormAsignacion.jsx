import { useState, useContext } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import apiFetch from '../services/apiFetch';

const FormularioAsignacion = ({ pc, setPcSeleccionada, recargar }) => {
  const { usuario } = useContext(AuthContext);
  const [materia, setMateria] = useState('');
  const [horasUso, setHorasUso] = useState('2');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleCancelar = () => {
    setPcSeleccionada(null); // cierra el modal
  };

  const handleSubmit = async () => {
    // validación de formulario
    if (materia.trim() === '' || Number(horasUso) < 1) {
      setError('Escribe la materia y las horas de uso');
      return;
    }

    setError('');
    setEnviando(true);
    try {
      await apiFetch('/api/labs/assignments', 'POST', {
        computerId: pc.id,
        userId: usuario.id,
        materia: materia.trim(),
        horasUso: Number(horasUso),
      });
      setPcSeleccionada(null);
      recargar(); // vuelve a pedir las PC para ver el nuevo estatus
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <Modal visible={true} transparent={true} animationType="fade" onRequestClose={handleCancelar}>
      <View style={estilos.overlay}>
        <View style={estilos.contenido}>
          <Text style={estilos.titulo}>Asignar equipo</Text>
          <Text style={estilos.pc}>{pc.numeroInventario} · {pc.especificaciones}</Text>

          <Text style={estilos.etiqueta}>Materia</Text>
          <TextInput
            style={estilos.input}
            placeholder="Desarrollo Web"
            value={materia}
            onChangeText={setMateria}
          />

          <Text style={estilos.etiqueta}>Horas estimadas de uso</Text>
          <TextInput
            style={estilos.input}
            keyboardType="numeric"
            value={horasUso}
            onChangeText={setHorasUso}
          />

          {error !== '' && <Text style={estilos.mensajeError}>{error}</Text>}

          <View style={estilos.botones}>
            <TouchableOpacity style={estilos.botonSecundario} onPress={handleCancelar}>
              <Text style={estilos.textoBotonSecundario}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[estilos.botonPrincipal, enviando && estilos.botonDeshabilitado, { marginTop: 0 }]}
              onPress={handleSubmit}
              disabled={enviando}
            >
              <Text style={estilos.textoBotonPrincipal}>{enviando ? 'Asignando...' : 'Confirmar'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const estilos = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  contenido: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    gap: 6,
  },
  titulo: {
    fontSize: 20,
    fontWeight: '800',
    color: '#404F68',
  },
  pc: {
    color: '#7A859D',
    marginBottom: 6,
  },
  botones: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 12,
  },
  etiqueta: {
    color: '#404F68',
    fontWeight: '700',
    marginTop: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#7A859D',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#404F68',
    fontSize: 16,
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
  botonPrincipal: {
    backgroundColor: '#404F68',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  botonDeshabilitado: {
    opacity: 0.5,
  },
  textoBotonPrincipal: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default FormularioAsignacion;