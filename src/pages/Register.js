import { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, StyleSheet } from 'react-native';
import apiFetch from '../services/apiFetch';

const Register = ({ navigation }) => {
  const [nombre, setNombre] = useState('');
  const [matricula, setMatricula] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async () => {
    // validación de formulario
    if (nombre.trim() === '' || matricula.trim() === '' || email.trim() === '' || password.trim() === '' || confirmar.trim() === '') {
      setError('Todos los campos son obligatorios');
      return;
    }
    if (password !== confirmar) {
      setError('Las contraseñas no coinciden');
      return;
    }

    setError('');
    setCargando(true); 
    try {
      await apiFetch('/api/auth/register', 'POST', {
        nombre: nombre.trim(),
        matricula: matricula.trim(),
        email: email.trim(),
        password,
        rol: 'USER',
      });
      Alert.alert('Registro', 'Usuario registrado, ya puedes iniciar sesión');
      navigation.navigate('Login');
    } catch (err) {
      setError(err.message);
    }
    setCargando(false);
  };

  return (
    <ScrollView contentContainerStyle={estilos.pagina} keyboardShouldPersistTaps="handled">
      <View style={estilos.tarjeta}>
        <Text style={estilos.titulo}>Crear cuenta</Text>

        <Text style={estilos.etiqueta}>Nombre</Text>
        <TextInput style={estilos.input} value={nombre} onChangeText={setNombre} />

        <Text style={estilos.etiqueta}>Matrícula</Text>
        <TextInput style={estilos.input} autoCapitalize="characters" value={matricula} onChangeText={setMatricula} />

        <Text style={estilos.etiqueta}>Correo</Text>
        <TextInput
          style={estilos.input}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={estilos.etiqueta}>Contraseña</Text>
        <TextInput style={estilos.input} secureTextEntry autoCapitalize="none" value={password} onChangeText={setPassword} />

        <Text style={estilos.etiqueta}>Confirmar contraseña</Text>
        <TextInput style={estilos.input} secureTextEntry autoCapitalize="none" value={confirmar} onChangeText={setConfirmar} />

        {error !== '' && <Text style={estilos.mensajeError}>{error}</Text>}

        <TouchableOpacity
          style={[estilos.botonPrincipal, cargando && estilos.botonDeshabilitado]}
          onPress={handleSubmit}
          disabled={cargando}
        >
          {cargando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={estilos.textoBotonPrincipal}>Registrarse</Text>
          )}
        </TouchableOpacity>
        {cargando && <Text style={estilos.aviso}>Conectando con el servidor, la primera vez puede tardar hasta un minuto...</Text>}

        <Text style={estilos.enlace}>
          ¿Ya tienes cuenta?{' '}
          <Text style={estilos.enlaceTexto} onPress={() => navigation.navigate('Login')}>Inicia sesión</Text>
        </Text>
      </View>
    </ScrollView>
  );
};

const estilos = StyleSheet.create({
  pagina: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#B9C1D0',
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    gap: 6,
    elevation: 4,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    color: '#404F68',
    marginBottom: 8,
  },
  enlace: {
    textAlign: 'center',
    marginTop: 14,
    color: '#404F68',
  },
  enlaceTexto: {
    fontWeight: '800',
    textDecorationLine: 'underline',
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
  aviso: {
    color: '#404F68',
    fontStyle: 'italic',
  },
});

export default Register;
