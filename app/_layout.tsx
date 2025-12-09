import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Slot, Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react'; // Importamos useEffect
import 'react-native-reanimated';

export const unstable_settings = {
  // Aseguramos que si hay error de ruta, intente ir a tabs por defecto
  //initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();

  // --- SIMULACIÓN DE ESTADO DE AUTH ---
  // En tu app real, esto vendría de un Context o AuthProvider
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Simula la carga de verificar si hay token guardado
  useEffect(() => {
    // Aquí chequearías AsyncStorage o tu backend
    setTimeout(() => {
      setIsInitialized(false);
      // setIsAuthenticated(true); // Descomenta para probar logueado
    }, 1000);
  }, []);
  // ------------------------------------

  useEffect(() => {
    if (!isInitialized) return;

    // ¿En qué grupo de rutas está el usuario?
    const inAuthGroup = segments[0] === 'auth';

    if (isAuthenticated && inAuthGroup) {
      // Si está logueado y trata de entrar a login/registro, mándalo a la app
      router.replace('/(tabs)');
    } else if (!isAuthenticated && !inAuthGroup) {
      // Si NO está logueado y trata de entrar a la app, mándalo a la bienvenida
      // OJO: Redirige a la pantalla específica de bienvenida
      router.replace('/auth/bienvenida');
    }
  }, [isAuthenticated, segments, isInitialized]);

  // Mientras verificamos el token, mostramos nada (o un Splash Screen)
  if (!isInitialized) return <Slot />;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        {/* Ocultamos el header para que Auth y Tabs controlen su propio diseño */}
        <Stack.Screen name="auth" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}