import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useThemeColor } from '@/hooks/use-theme-color';

const TrainingStreak = () => {
    // Colores del tema (Asumiendo que devuelve hex codes)
    const colorPrimario = useThemeColor({}, 'colorPrimario') || '#4ade80'; // Fallback verde
    const colorSecundario = useThemeColor({}, 'colorSecundario') || '#3f3f46'; // Fallback gris
    const textOnPrimary = '#000'; // Texto sobre el color brillante
    const textOnSecondary = '#FFF'; // Texto sobre el color apagado

    // Simulamos datos para renderizar (esto luego vendrá de tu base de datos)
    const diasSemana = [
        { letra: 'L', estado: 'completado' },
        { letra: 'M', estado: 'completado' },
        { letra: 'M', estado: 'hoy' }, // Miércoles (Hoy)
        { letra: 'J', estado: 'pendiente' },
        { letra: 'V', estado: 'pendiente' },
    ];

    return (
        <View style={styles.card}>
            {/* Header de la tarjeta */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.titulo}>Racha Semanal</Text>
                    <Text style={styles.subtitulo}>Mantén el fuego encendido</Text>
                </View>
                <View style={styles.badgeFuego}>
                    <MaterialCommunityIcons name="fire" size={24} color="#f59e0b" />
                    <Text style={styles.textoFuego}>3</Text>
                </View>
            </View>

            {/* Contenedor de días */}
            <View style={styles.contenedorDias}>
                {diasSemana.map((dia, index) => {
                    // Lógica de estilos dinámica
                    const esCompletado = dia.estado === 'completado';
                    const esHoy = dia.estado === 'hoy';

                    return (
                        <View key={index} style={styles.diaWrapper}>
                            <View style={[
                                styles.circulo,
                                {
                                    backgroundColor: esCompletado ? colorPrimario : (esHoy ? 'transparent' : colorSecundario),
                                    borderColor: esHoy ? colorPrimario : 'transparent',
                                    borderWidth: esHoy ? 2 : 0,
                                }
                            ]}>
                                <Text style={[
                                    styles.textoDia,
                                    { color: esCompletado ? textOnPrimary : textOnSecondary }
                                ]}>
                                    {dia.letra}
                                </Text>
                            </View>
                            {/* Un puntito indicador debajo si es Hoy (opcional) */}
                            {esHoy && <View style={[styles.puntoIndicador, { backgroundColor: colorPrimario }]} />}
                        </View>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#18181b', // Fondo oscuro de tarjeta
        borderRadius: 20,
        padding: 20,
        marginVertical: 10,
        // Sombras suaves para dar profundidad
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    titulo: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    subtitulo: {
        color: '#a1a1aa', // Gris suave
        fontSize: 12,
    },
    badgeFuego: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(245, 158, 11, 0.15)', // Fondo naranja transparente
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 4,
    },
    textoFuego: {
        color: '#f59e0b', // Color naranja fuego
        fontWeight: 'bold',
        fontSize: 16,
    },
    contenedorDias: {
        flexDirection: 'row',
        justifyContent: 'space-between', // Distribuye el espacio automáticamente
        alignItems: 'flex-start',
    },
    diaWrapper: {
        alignItems: 'center',
        gap: 6,
    },
    circulo: {
        width: 44,  // Tamaño FIJO para que sean círculos perfectos
        height: 44, // Tamaño FIJO
        borderRadius: 22, // Mitad del tamaño
        justifyContent: 'center',
        alignItems: 'center',
    },
    textoDia: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    puntoIndicador: {
        width: 6,
        height: 6,
        borderRadius: 3,
    }
});

export default TrainingStreak;