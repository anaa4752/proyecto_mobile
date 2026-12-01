import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import apiFetch from '../services/apiFetch';
import { calcularTiempo } from '../utils/tiempo';

// Una tarjeta por cada equipo que el usuario tiene asignado
const TarjetaSesion = ({ asignacion, recargar }) => {
  const [reporteFalla, setReporteFalla] = useState(false);
  const [descripcionFalla, setDescripcionFalla] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  // Tiempo que lleva con el equipo y si ya pasó de la hora estimada
  const tiempo = calcularTiempo(asignacion.inicio, null, asignacion.finEstimado);

  const handleRelease = async () => {
    // si realiza un reporte, la descripción es obligatoria
    if (reporteFalla && descripcionFalla.trim() === '') {
      setError('Describe la falla del equipo');
      return;
    }

    setError('');
    setEnviando(true);
    try {
      await apiFetch(`/api/labs/assignments/${asignacion.assignmentId}/release`, 'PATCH', {
        reporteFalla,
        descripcionFalla: reporteFalla ? descripcionFalla.trim() : '',
      });
      recargar(); // la tarjeta desaparece porque la asignación ya no está ASIGNADA
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <View style={estilos.tarjeta}>
      <Text style={estilos.pc}>{asignacion.pc}</Text>
      <Text>Laboratorio: {asignacion.laboratorio}</Text>
      {/* En el celular se usa ? : null porque un texto vacío fuera de <Text> hace que la app falle */}
      {asignacion.materia ? <Text>Materia: {asignacion.materia}</Text> : null}
      {asignacion.inicio ? <Text>Inicio: {new Date(asignacion.inicio).toLocaleString()}</Text> : null}
      {asignacion.horasUso ? <Text>Horas estimadas: {asignacion.horasUso}</Text> : null}
      {asignacion.finEstimado ? <Text>Debe terminar: {new Date(asignacion.finEstimado).toLocaleString()}</Text> : null}
      {asignacion.inicio ? <Text>Duracion: {tiempo.texto}</Text> : null}
      {tiempo.excedido && (
        <Text style={estilos.excedido}>Tiempo excedido: libera el equipo si ya terminaste.</Text>
      )}

      {/* Casilla: al tocarla se activa o desactiva el reporte */}
      <TouchableOpacity style={estilos.casilla} onPress={() => setReporteFalla(!reporteFalla)}>
        <Text style={estilos.casillaTexto}>{reporteFalla ? '☑' : '☐'} Reportar falla del equipo</Text>
      </TouchableOpacity>

      {/* El campo de descripción solo aparece si marcó la casilla */}
      {reporteFalla && (
        <>
          <Text style={estilos.etiqueta}>Descripción de la falla</Text>
          <TextInput
            style={[estilos.input, estilos.inputMultilinea]}
            multiline={true}
            numberOfLines={3}
            value={descripcionFalla}
            onChangeText={setDescripcionFalla}
          />
        </>
      )}

      {error !== '' && <Text style={estilos.mensajeError}>{error}</Text>}

      <TouchableOpacity
        style={[estilos.botonPrincipal, enviando && estilos.botonDeshabilitado]}
        onPress={handleRelease}
        disabled={enviando}
      >
        <Text style={estilos.textoBotonPrincipal}>{enviando ? 'Liberando...' : 'Liberar equipo'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderTopWidth: 6,
    borderTopColor: '#1F7A52',
    padding: 14,
    gap: 4,
    elevation: 3,
    marginBottom: 12,
  },
  pc: {
    fontSize: 20,
    fontWeight: '800',
    color: '#404F68',
  },
  excedido: {
    color: '#7A4E00',
    backgroundColor: '#FBF0C9',
    fontWeight: '700',
    padding: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
  casilla: {
    paddingVertical: 8,
  },
  casillaTexto: {
    color: '#404F68',
    fontWeight: '700',
    fontSize: 16,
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
  inputMultilinea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  mensajeError: {
    color: '#962D2D',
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

export default TarjetaSesion;
