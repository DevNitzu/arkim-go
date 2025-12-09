import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';
import { Colors } from '@/constants/theme';

export default function PerfilLayout() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.background,
        },
        headerTintColor: theme.text, // Color de la flecha y título
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerShadowVisible: false, // Quita la línea gris del header para un look más limpio
      }}
    >
      {/* Configuramos los títulos de cada pantalla */}
      <Stack.Screen 
        name="informacion-personal" 
        options={{ title: 'Editar Perfil' }} 
      />
      <Stack.Screen 
        name="mis-medidas" 
        options={{ title: 'Mis Medidas' }} 
      />
      <Stack.Screen 
        name="contrasenia" 
        options={{ title: 'Seguridad' }} 
      />
    </Stack>
  );
}