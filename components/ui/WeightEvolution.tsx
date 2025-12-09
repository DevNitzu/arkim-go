import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

const WeightEvolution = () => {
    const weightData = [
        { value: 70, label: 'Ene' },
        { value: 72, label: 'Feb' },
        { value: 71.5, label: 'Mar' },
        { value: 73, label: 'Abr' },
        { value: 72.8, label: 'May' },
        { value: 74, label: 'Jun' },
    ];

    return (
        <View style={styles.card}>
            <Text style={styles.title}>Evolución de Peso (kg)</Text>
            <LineChart
                data={weightData}
                curved // Hace la línea suave en lugar de picos
                color="#bef264" // Color verde lima de tu diseño
                thickness={3} // Grosor de la línea
                dataPointsColor="#bef264" // Puntos del mismo color
                dataPointsRadius={4}

                // Estilos de los ejes y fondo
                hideRules // Oculta las líneas horizontales de fondo si quieres minimalismo
                yAxisColor="transparent" // Ocultar línea vertical eje Y
                xAxisColor="#3f3f46" // Línea horizontal eje X sutil
                yAxisTextStyle={{ color: 'gray' }}
                xAxisLabelTextStyle={{ color: 'gray', fontSize: 10 }}

                // Interacción (Tooltip al tocar)
                pointerConfig={{
                    pointerStripHeight: 160,
                    pointerStripColor: 'gray',
                    pointerStripWidth: 2,
                    pointerColor: 'white',
                    radius: 6,
                    pointerLabelWidth: 100,
                    pointerLabelHeight: 90,
                    activatePointersOnLongPress: false, // Activar con toque simple
                    autoAdjustPointerLabelPosition: false,
                    pointerLabelComponent: (items: { value: number }[]) => {
                        return (
                            <View style={styles.tooltip}>
                                <Text style={styles.tooltipText}>{items[0].value} kg</Text>
                            </View>
                        );
                    },
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#18181b',
        padding: 20,
        borderRadius: 20,
        marginVertical: 10,
    },
    title: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    tooltip: {
        height: 30,
        width: 60,
        backgroundColor: '#3f3f46',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tooltipText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
});

export default WeightEvolution;