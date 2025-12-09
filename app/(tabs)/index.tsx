import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, useColorScheme } from 'react-native';
import { Image } from 'expo-image';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';

// Asumo que estos componentes ya los tienes creados o son placeholders
import TrainingStreak from '@/components/ui/TrainingStreak';
import TrainingDistribution from '@/components/ui/TrainingDistribution';
import WeightEvolution from '@/components/ui/WeightEvolution';
import { ScreenContainer } from '@/components/ScreenContainer';

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  
  // Colores dinámicos
  const textColor = useThemeColor({}, 'text');
  const cardBg = theme.tarjetaBackground;
  const iconColor = theme.icon;

  return (
    <ScreenContainer>
        {/* Usamos ScrollView para permitir scroll si las gráficas son altas */}
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
            
            {/* --- HEADER --- */}
            <View style={styles.header}>
                <View style={styles.userInfo}>
                    <View style={[styles.avatarContainer, { borderColor: theme.colorSecundario }]}>
                        <Image
                            source={{ uri: 'https://picsum.photos/200/200' }}
                            style={styles.avatar}
                            contentFit="cover"
                        />
                    </View>
                    <View style={styles.textContainer}>
                        <Text style={[styles.greeting, { color: textColor }]}>Hola, Juan!</Text>
                        <Text style={[styles.subtext, { color: iconColor }]}>Listo para entrenar?</Text>
                    </View>
                </View>

                {/* Botón de notificaciones */}
                <Pressable style={[styles.iconButton, { backgroundColor: cardBg }]}>
                    <Ionicons name="notifications-outline" size={24} color={textColor} />
                    <View style={styles.notificationDot} />
                </Pressable>
            </View>

            {/* --- SECCIÓN PRINCIPAL (Resumen) --- */}
            {/* Aquí podrías poner un botón grande de "Nuevo Entrenamiento" si quisieras */}
            
            {/* Tarjeta 1: Racha (Le damos un estilo destacado) */}
            <View style={styles.sectionTitleContainer}>
                 <Text style={[styles.sectionTitle, { color: textColor }]}>Tu Actividad</Text>
            </View>

            <View style={[styles.card, { backgroundColor: cardBg }]}>
                <View style={styles.cardHeader}>
                    <View style={styles.cardTitleContainer}>
                        <Ionicons name="flame" size={20} color="#FF5722" />
                        <Text style={[styles.cardTitle, { color: textColor }]}>Racha Actual</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={iconColor} />
                </View>
                <View style={styles.cardContent}>
                    <TrainingStreak />
                </View>
            </View>

            {/* Tarjeta 2: Distribución Muscular */}
            <View style={[styles.card, { backgroundColor: cardBg }]}>
                <View style={styles.cardHeader}>
                    <View style={styles.cardTitleContainer}>
                        <Ionicons name="body" size={20} color={theme.colorSecundario} />
                        <Text style={[styles.cardTitle, { color: textColor }]}>Distribución</Text>
                    </View>
                </View>
                <View style={styles.cardContent}>
                    <TrainingDistribution />
                </View>
            </View>

            {/* Tarjeta 3: Evolución de Peso */}
            <View style={[styles.card, { backgroundColor: cardBg }]}>
                <View style={styles.cardHeader}>
                    <View style={styles.cardTitleContainer}>
                        <Ionicons name="stats-chart" size={20} color={theme.colorPrimario} />
                        <Text style={[styles.cardTitle, { color: textColor }]}>Progreso de Peso</Text>
                    </View>
                </View>
                <View style={styles.cardContent}>
                    <WeightEvolution />
                </View>
            </View>

        </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarContainer: {
    borderWidth: 2,
    borderRadius: 28,
    padding: 2, // Espacio entre borde e imagen
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ccc',
  },
  textContainer: {
    justifyContent: 'center',
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtext: {
    fontSize: 14,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative', // Para el punto de notificación
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
    borderWidth: 1,
    borderColor: '#fff',
  },

  // Titles
  sectionTitleContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  // Cards Styles
  card: {
    marginHorizontal: 20,
    marginBottom: 16, // Separación entre tarjetas
    padding: 20,
    borderRadius: 24,
    // Sombras suaves para dar profundidad
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4.65,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardContent: {
    // Aquí es donde se renderizan tus componentes importados
    // Aseguramos que tengan espacio suficiente
    minHeight: 50, 
  },
});