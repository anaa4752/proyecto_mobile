import { useContext } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AuthContext } from '../context/AuthContext';
import Dashboard from '../pages/Dashboard';
import MiSesion from '../pages/MySession';

const Tab = createBottomTabNavigator();

const BotonSalir = () => {
  const { cerrarSesion } = useContext(AuthContext);
  return (
    <TouchableOpacity style={estilos.botonSalir} onPress={cerrarSesion}>
      <Text style={estilos.textoSalir}>Salir</Text>
    </TouchableOpacity>
  );
};

const Sections = () => {
  const { usuario } = useContext(AuthContext);

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#404F68' },
        headerTintColor: '#FFFFFF',
        headerRight: () => <BotonSalir />,
        tabBarActiveTintColor: '#404F68',
      }}
    >
      <Tab.Screen
        name="Laboratorios"
        component={Dashboard}
        options={{
          title: 'EDIFICIOS',
          tabBarLabel: 'Laboratorios',
        }}
      />
        {usuario.rol === 'USER' && (
          <Tab.Screen
            name="MiSesion"
            component={MiSesion}
            options={{
              title: 'MI SESIÓN ACTIVA',
              tabBarLabel: 'Mi sesión',
            }}
        />
      )}
    </Tab.Navigator>
  );
};

const estilos = StyleSheet.create({
  botonSalir: {
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginRight: 12,
  },
  textoSalir: {
    color: '#404F68',
    fontWeight: '800',
  },
});

export default Sections;