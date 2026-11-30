import { useState, useContext } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import apiFetch from '../services/apiFetch';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verPassword, setVerPassword] = useState(false);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const { iniciarSesion } = useContext(AuthContext);

  const handleSubmit = async () => {
    //Validacion de que todos los campos esten llenos
    if (email.trim() === '' || password.trim() === '') {
      setError('Todos los campos son obligatorios');
      return;
    }

    setError('');
    setCargando(true);

    try {//Llama a la Api para que nos devuelva el token y el usuario que inicio sesion
      const datos = await apiFetch('/api/auth/login', 'POST', { email: email.trim(), password });
      // al guardar la sesión, App.js cambia solo a las pantallas principales
      await iniciarSesion(datos.token, datos.user);
    } catch (err) {
      setError(err.message);
    }
    setCargando(false);
  };

  return (
    <ScrollView contentContainerStyle={estilos.pagina} keyboardShouldPersistTaps="handled">
      <View style={estilos.tarjeta}>
        <Text style={estilos.titulo}>Inicio de Sesion</Text>

        <Text style={estilos.etiqueta}>Correo</Text>
        <TextInput
          style={estilos.input}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={estilos.etiqueta}>Contraseña</Text>
        <View style={estilos.filaPassword}>
          <TextInput
            style={[estilos.input, estilos.inputPassword]}
            secureTextEntry={!verPassword}
            autoCapitalize="none"
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity style={estilos.botonVer} onPress={() => setVerPassword(!verPassword)}>
            <Text style={estilos.textoVer}>{verPassword ? 'Ocultar' : 'Ver'}</Text>
          </TouchableOpacity>
        </View>

        {error !== '' && <Text style={estilos.mensajeError}>{error}</Text>}

        <TouchableOpacity
          style={[estilos.botonPrincipal, cargando && estilos.botonDeshabilitado]}
          onPress={handleSubmit}
          disabled={cargando}
        >
          {cargando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={estilos.textoBotonPrincipal}>Iniciar sesión</Text>
          )}
        </TouchableOpacity>
        {cargando && <Text style={estilos.aviso}>Conectando con el servidor, la primera vez puede tardar hasta un minuto...</Text>}

        <Text style={estilos.enlace}>
          ¿No tienes cuenta?{' '}
          <Text style={estilos.enlaceTexto} onPress={() => navigation.navigate('Register')}>Regístrate</Text>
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
  filaPassword: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inputPassword: {
    flex: 1,
  },
  botonVer: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  textoVer: {
    color: '#404F68',
    fontWeight: '700',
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

export default Login;
