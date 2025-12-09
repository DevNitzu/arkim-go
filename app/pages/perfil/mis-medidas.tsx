import React from 'react';
import { Text, View, ScrollView, Pressable, TextInput, StyleSheet, KeyboardAvoidingView, Platform, useColorScheme } from "react-native";
import { Colors } from '@/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function MisMedidas() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <KeyboardAvoidingView 
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    
                    {/* Header Informativo */}
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: theme.text }]}>Registro Corporal</Text>
                        <Text style={[styles.subtitle, { color: theme.icon }]}>Actualiza tus medidas para ver tu progreso.</Text>
                    </View>

                    {/* --- SECCIÓN 1: MÉTRICAS GENERALES (Destacadas) --- */}
                    <View style={[styles.mainStatsContainer, { backgroundColor: theme.colorPrimario }]}>
                        <View style={styles.mainStatItem}>
                            <Ionicons name="scale-outline" size={24} color="#fff" />
                            <Text style={styles.mainStatLabel}>Peso</Text>
                            <View style={styles.mainInputWrapper}>
                                <TextInput 
                                    style={styles.mainInput} 
                                    placeholder="0.0" 
                                    placeholderTextColor="rgba(255,255,255,0.5)"
                                    keyboardType="numeric"
                                />
                                <Text style={styles.unitTextWhite}>kg</Text>
                            </View>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.mainStatItem}>
                            <Ionicons name="resize-outline" size={24} color="#fff" />
                            <Text style={styles.mainStatLabel}>Altura</Text>
                            <View style={styles.mainInputWrapper}>
                                <TextInput 
                                    style={styles.mainInput} 
                                    placeholder="0" 
                                    placeholderTextColor="rgba(255,255,255,0.5)"
                                    keyboardType="numeric"
                                />
                                <Text style={styles.unitTextWhite}>cm</Text>
                            </View>
                        </View>
                    </View>

                    {/* --- SECCIÓN 2: TORSO --- */}
                    <SectionTitle title="Torso" icon="body-outline" color={theme.colorSecundario} />
                    
                    <View style={styles.row}>
                        <MeasureInput label="Cuello" theme={theme} />
                        <MeasureInput label="Pecho" theme={theme} />
                    </View>
                    <View style={styles.row}>
                        <MeasureInput label="Cintura" theme={theme} />
                        <MeasureInput label="Cadera" theme={theme} />
                    </View>

                    {/* --- SECCIÓN 3: BRAZOS (Agrupados) --- */}
                    <SectionTitle title="Brazos" icon="barbell-outline" color={theme.colorSecundario} />

                    <View style={styles.groupContainer}>
                        <Text style={[styles.groupLabel, { color: theme.text }]}>Bíceps</Text>
                        <View style={styles.row}>
                            <MeasureInput label="Izquierdo" theme={theme} placeholder="L" />
                            <MeasureInput label="Derecho" theme={theme} placeholder="R" />
                        </View>
                    </View>

                    <View style={styles.groupContainer}>
                        <Text style={[styles.groupLabel, { color: theme.text }]}>Antebrazos</Text>
                        <View style={styles.row}>
                            <MeasureInput label="Izquierdo" theme={theme} placeholder="L" />
                            <MeasureInput label="Derecho" theme={theme} placeholder="R" />
                        </View>
                    </View>

                    {/* --- SECCIÓN 4: PIERNAS (Agrupados) --- */}
                    <SectionTitle title="Piernas" icon="walk-outline" color={theme.colorSecundario} />

                    <View style={styles.groupContainer}>
                        <Text style={[styles.groupLabel, { color: theme.text }]}>Femorales (Muslos)</Text>
                        <View style={styles.row}>
                            <MeasureInput label="Izquierdo" theme={theme} placeholder="L" />
                            <MeasureInput label="Derecho" theme={theme} placeholder="R" />
                        </View>
                    </View>

                    <View style={styles.groupContainer}>
                        <Text style={[styles.groupLabel, { color: theme.text }]}>Gemelos (Pantorrillas)</Text>
                        <View style={styles.row}>
                            <MeasureInput label="Izquierdo" theme={theme} placeholder="L" />
                            <MeasureInput label="Derecho" theme={theme} placeholder="R" />
                        </View>
                    </View>

                    <View style={{ height: 100 }} />
                </ScrollView>

                {/* Botón Flotante */}
                <View style={[styles.footer, { backgroundColor: theme.background, borderTopColor: theme.tarjetaBackground }]}>
                    <Pressable style={({pressed}) => [
                        styles.saveButton, 
                        { backgroundColor: theme.colorSecundario, opacity: pressed ? 0.8 : 1 }
                    ]}>
                        <Text style={styles.saveButtonText}>Guardar Medidas</Text>
                    </Pressable>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

// --- Componentes Auxiliares ---

const SectionTitle = ({ title, icon, color }: any) => (
    <View style={styles.sectionHeader}>
        <Ionicons name={icon} size={18} color={color} />
        <Text style={[styles.sectionTitleText, { color }]}>{title}</Text>
    </View>
);

const MeasureInput = ({ label, theme, placeholder = "0.0" }: any) => (
    <View style={[styles.inputContainer, { backgroundColor: theme.inputBackground }]}>
        <Text style={[styles.inputLabel, { color: theme.icon }]}>{label}</Text>
        <View style={styles.inputRow}>
            <TextInput 
                style={[styles.numericInput, { color: theme.text }]} 
                placeholder={placeholder}
                placeholderTextColor={theme.inputIcon}
                keyboardType="numeric"
            />
            <Text style={[styles.unitText, { color: theme.inputIcon }]}>cm</Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    header: {
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 14,
        marginTop: 4,
    },
    // Estilos Peso/Altura destacados
    mainStatsContainer: {
        flexDirection: 'row',
        borderRadius: 20,
        padding: 20,
        marginBottom: 25,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 6,
    },
    mainStatItem: {
        flex: 1,
        alignItems: 'center',
    },
    mainStatLabel: {
        color: '#fff',
        fontSize: 14,
        marginTop: 5,
        opacity: 0.9,
    },
    mainInputWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
    },
    mainInput: {
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
        minWidth: 50,
        textAlign: 'center',
    },
    unitTextWhite: {
        color: '#fff',
        marginBottom: 6,
        marginLeft: 2,
        fontWeight: '600',
    },
    divider: {
        width: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginHorizontal: 15,
    },
    // Estilos Secciones
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        gap: 8,
        marginTop: 10,
    },
    sectionTitleText: {
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    row: {
        flexDirection: 'row',
        gap: 15,
    },
    groupContainer: {
        marginBottom: 15,
    },
    groupLabel: {
        fontSize: 14,
        marginBottom: 8,
        fontWeight: '500',
        marginLeft: 4,
    },
    // Input Component Styles
    inputContainer: {
        flex: 1,
        borderRadius: 12,
        paddingVertical: 10,
        paddingHorizontal: 15,
        marginBottom: 10,
    },
    inputLabel: {
        fontSize: 12,
        marginBottom: 2,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    numericInput: {
        flex: 1,
        fontSize: 18,
        fontWeight: '600',
        padding: 0, // Reset padding
    },
    unitText: {
        fontSize: 12,
        fontWeight: '500',
    },
    // Footer
    footer: {
        padding: 20,
        borderTopWidth: 1,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    saveButton: {
        height: 55,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});