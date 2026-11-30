import { useContext } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AuthContext } from '../context/AuthContext';
import Dashboard from '../pages/Dashboard';


const Tab = createBottomTabNavigator();

// Botón "Salir" que aparece en el encabezado de todas las pestañas
const BotonSalir = () => {
  const { cerrarSesion } = useContext(AuthContext);
  return (
    <TouchableOpacity style={estilos.botonSalir} onPress={cerrarSesion}>
      <Text style={estilos.textoSalir}>Salir</Text>
    </TouchableOpacity>
  );
};

// Nos ayuda a mantener las pestañas correspondientes a cada rol (hace el trabajo de soloAdmin / soloUser)
const Sections = () => {
  const { usuario } = useContext(AuthContext);

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#404F68' },
        headerTintColor: '#FFFFFF',
        headerRight: () => <BotonSalir />,
        tabBarActiveTintColor: '#404F68',
        tabBarStyle: { display: 'none' }
      }}
    >
      <Tab.Screen
        name="Laboratorios"
        component={Dashboard}
        options={{
          title: 'EDIFICIOS',
          tabBarLabel: 'Laboratorios',
          tabBarIcon: () => <Text>🏢</Text>,
        }}
      />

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