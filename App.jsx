import { useContext } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, AuthContext } from './src/context/AuthContext';
import Login from './src/pages/Login';
import Register from './src/pages/Register';
import Laboratorio from './src/pages/Lab';
import Sections from './src/section/Sections';

const Stack = createNativeStackNavigator();

// Muestra Login/Registro si no hay sesión y las pantallas de la app si ya inició sesión
// hace lo del ProtectedRoute de la web
const Navegacion = () => {
  const { token, cargandoSesion } = useContext(AuthContext);

  // Mientras se lee la sesión guardada mostramos un indicador de carga
  if (cargandoSesion) {
    return (
      <View style={estilos.centrado}>
        <ActivityIndicator size="large" color="#404F68" />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#404F68' },
        headerTintColor: '#FFFFFF',
      }}
    >
      {token ? (
        <>
          <Stack.Screen name="Principal" component={Sections} options={{ headerShown: false }} />
          <Stack.Screen name="Laboratorio" component={Laboratorio} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
          <Stack.Screen name="Register" component={Register} options={{ title: 'Crear cuenta' }} />
        </>
      )}
    </Stack.Navigator>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Navegacion />
      </NavigationContainer>
    </AuthProvider>
  );
};

const estilos = StyleSheet.create({
  centrado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#B9C1D0',
  },
});

export default App;