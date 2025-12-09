import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';

const TrainingDistribution = () => {
  const data = [
    { value: 40, label: 'Pecho', frontColor: '#4ade80' }, // Verde
    { value: 25, label: 'Espalda', frontColor: '#a3e635' }, // Lima
    { value: 20, label: 'Pierna', frontColor: '#facc15' }, // Amarillo
    { value: 15, label: 'Brazo', frontColor: '#fb923c' }, // Naranja
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Distribución Mensual</Text>
      <BarChart
        data={data}
        barWidth={35}
        noOfSections={3} // Líneas de fondo
        barBorderRadius={4} // Bordes redondeados arriba
        frontColor="#4ade80" // Color por defecto si no se especifica en data
        yAxisThickness={0} // Ocultar eje Y
        xAxisThickness={0} // Ocultar eje X
        yAxisTextStyle={{ color: 'gray' }} // Texto gris suave
        xAxisLabelTextStyle={{ color: 'gray', fontSize: 10 }}
        isAnimated
        animationDuration={800} // Animación suave al cargar
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#18181b', // Fondo oscuro tipo tarjeta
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
});

export default TrainingDistribution;