import React from 'react';
import { Text, View, ScrollView, Pressable, StyleSheet, useColorScheme, Platform } from "react-native";
import { Colors } from '@/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Membresia() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    // Asumiendo que el usuario tiene el Plan Pro
    const activePlan = 'PRO';

    return (
        <ScrollView
            style={[styles.container, { backgroundColor: theme.background }]}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
        >
            <Text style={[styles.headerTitle, { color: theme.text }]}>Tu Membresía</Text>

            {/* --- TARJETA DEL PLAN ACTIVO --- */}
            <View style={[styles.activeCard, { backgroundColor: theme.colorPrimario }]}>
                <View style={styles.activeHeader}>
                    <View>
                        <Text style={styles.activeLabel}>Plan Actual</Text>
                        <Text style={styles.activePlanName}>Plan Pro</Text>
                    </View>
                    <View style={styles.priceTag}>
                        <Text style={styles.activePrice}>$40</Text>
                        <Text style={styles.activePeriod}>/mes</Text>
                    </View>
                </View>

                {/* Info de renovación */}
                <View style={styles.renewalInfo}>
                    <Ionicons name="calendar-outline" size={16} color="#E0E0E0" />
                    <Text style={styles.renewalText}>Renueva el 15 de Oct, 2025</Text>
                </View>

                {/* Botones de acción del plan actual */}
                <View style={styles.activeActions}>
                    <Pressable style={({ pressed }) => [
                        styles.renewButton,
                        { backgroundColor: theme.colorSecundario, opacity: pressed ? 0.8 : 1 }
                    ]}>
                        <Text style={styles.renewButtonText}>Renovar Plan</Text>
                    </Pressable>

                    <Pressable style={styles.cancelButton}>
                        <Text style={styles.cancelButtonText}>Cancelar suscripción</Text>
                    </Pressable>
                </View>
            </View>

            {/* --- BOTÓN VER PAGOS --- */}
            <Pressable style={({ pressed }) => [
                styles.historyButton,
                { backgroundColor: theme.tarjetaBackground, opacity: pressed ? 0.7 : 1 }
            ]}>
                <View style={styles.historyContent}>
                    <View style={[styles.iconBox, { backgroundColor: theme.background }]}>
                        <Ionicons name="receipt-outline" size={20} color={theme.text} />
                    </View>
                    <Text style={[styles.historyText, { color: theme.text }]}>Ver historial de pagos</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.text} style={{ opacity: 0.5 }} />
            </Pressable>

            {/* --- SECCIÓN OTROS PLANES --- */}
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Otros planes disponibles</Text>

            {/* Plan Básico */}
            <PlanCard
                title="Plan Básico"
                price="$20"
                theme={theme}
                features={['Acceso a máquinas', '1 Clase grupal/sem']}
                buttonText="Cambiar a Básico"
                isDowngrade={true}
            />

            {/* Plan Ultra */}
            <PlanCard
                title="Plan Ultra"
                price="$60"
                theme={theme}
                features={['Acceso total ilimitado', 'Entrenador personal', 'Spa & Sauna', 'Bebidas gratis']}
                buttonText="Mejorar a Ultra"
                highlight={true}
            />

            <View style={{ height: 30 }} />
        </ScrollView>
    );
}

// Componente reutilizable para las tarjetas de otros planes
const PlanCard = ({ title, price, theme, features, buttonText, highlight, isDowngrade }: any) => (
    <View style={[styles.planCard, { backgroundColor: theme.tarjetaBackground, borderColor: highlight ? theme.colorSecundario : 'transparent', borderWidth: highlight ? 1 : 0 }]}>
        <View style={styles.planHeader}>
            <Text style={[styles.planTitle, { color: theme.text }]}>{title}</Text>
            <Text style={[styles.planPrice, { color: theme.colorSecundario }]}>{price}<Text style={{ fontSize: 14, color: theme.icon }}>/mo</Text></Text>
        </View>

        {/* Lista de características */}
        <View style={styles.featuresContainer}>
            {features.map((item: string, index: number) => (
                <View key={index} style={styles.featureRow}>
                    <Ionicons name="checkmark-circle" size={16} color={theme.icon} />
                    <Text style={[styles.featureText, { color: theme.icon }]}>{item}</Text>
                </View>
            ))}
        </View>

        <Pressable style={({ pressed }) => [
            styles.planButton,
            {
                borderColor: theme.colorSecundario,
                backgroundColor: highlight ? theme.colorSecundario : 'transparent',
                opacity: pressed ? 0.7 : 1
            }
        ]}>
            <Text style={[
                styles.planButtonText,
                { color: highlight ? '#fff' : theme.colorSecundario }
            ]}>
                {buttonText}
            </Text>
        </Pressable>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    // Estilos Plan Activo
    activeCard: {
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        // Sombra para dar profundidad
        shadowColor: "#25142D",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 10,
    },
    activeHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    activeLabel: {
        color: '#E0E0E0',
        fontSize: 14,
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    activePlanName: {
        color: '#FFF',
        fontSize: 26,
        fontWeight: 'bold',
    },
    priceTag: {
        alignItems: 'flex-end',
    },
    activePrice: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold',
    },
    activePeriod: {
        color: '#E0E0E0',
        fontSize: 12,
    },
    renewalInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 24,
        opacity: 0.8,
    },
    renewalText: {
        color: '#FFF',
        fontSize: 14,
    },
    activeActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    renewButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    renewButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 15,
    },
    cancelButton: {
        paddingHorizontal: 12,
    },
    cancelButtonText: {
        color: '#FF8A80', // Un rojo suave sobre fondo oscuro
        fontSize: 13,
        fontWeight: '500',
    },
    // Estilos Historial
    historyButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 16,
        marginBottom: 30,
    },
    historyContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconBox: {
        width: 36,
        height: 36,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    historyText: {
        fontSize: 15,
        fontWeight: '500',
    },
    // Sección otros planes
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    planCard: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
    },
    planHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    planTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    planPrice: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    featuresContainer: {
        marginBottom: 20,
        gap: 8,
    },
    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    featureText: {
        fontSize: 14,
    },
    planButton: {
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        borderWidth: 1,
    },
    planButtonText: {
        fontWeight: '600',
    }
});