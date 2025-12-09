import React from "react";
import { Text, View, ScrollView, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform, useColorScheme } from "react-native";
import { Colors } from '@/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function InformacionPersonal() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <KeyboardAvoidingView 
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView 
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={[styles.screenTitle, { color: theme.text }]}>Completa tu Perfil</Text>
                    <Text style={[styles.screenSubtitle, { color: theme.icon }]}>Necesitamos estos datos para tu ficha de entrenamiento.</Text>

                    {/* --- SECCIÓN 1: DATOS BÁSICOS --- */}
                    <Text style={[styles.sectionHeader, { color: theme.colorSecundario }]}>Datos Personales</Text>
                    
                    <View style={styles.row}>
                        <InputCampo 
                            icon="person-outline" 
                            placeholder="Nombre" 
                            theme={theme} 
                            style={{ flex: 1 }} 
                        />
                        <View style={{ width: 10 }} /> 
                        <InputCampo 
                            icon="person-outline" 
                            placeholder="Apellido" 
                            theme={theme} 
                            style={{ flex: 1 }} 
                        />
                    </View>

                    <InputCampo 
                        icon="card-outline" 
                        placeholder="Cédula / DNI" 
                        theme={theme} 
                        keyboardType="numeric"
                    />

                    <View style={styles.row}>
                        <InputCampo 
                            icon="calendar-outline" 
                            placeholder="Fecha Nacimiento" 
                            theme={theme} 
                            style={{ flex: 1 }} 
                        />
                        <View style={{ width: 10 }} /> 
                        {/* Nota: En una app real, esto debería ser un Selector/Dropdown */}
                        <InputCampo 
                            icon="male-female-outline" 
                            placeholder="Género" 
                            theme={theme} 
                            style={{ flex: 1 }} 
                        />
                    </View>

                    {/* --- SECCIÓN 2: CONTACTO --- */}
                    <Text style={[styles.sectionHeader, { color: theme.colorSecundario }]}>Contacto</Text>

                    <InputCampo 
                        icon="mail-outline" 
                        placeholder="Correo Electrónico" 
                        theme={theme} 
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    <InputCampo 
                        icon="call-outline" 
                        placeholder="Teléfono" 
                        theme={theme} 
                        keyboardType="phone-pad"
                    />

                    {/* --- SECCIÓN 3: UBICACIÓN --- */}
                    <Text style={[styles.sectionHeader, { color: theme.colorSecundario }]}>Ubicación</Text>

                    <View style={styles.row}>
                        <InputCampo 
                            icon="map-outline" 
                            placeholder="Ciudad" 
                            theme={theme} 
                            style={{ flex: 1 }} 
                        />
                        <View style={{ width: 10 }} /> 
                        <InputCampo 
                            icon="navigate-outline" 
                            placeholder="Departamento" 
                            theme={theme} 
                            style={{ flex: 1 }} 
                        />
                    </View>

                    <InputCampo 
                        icon="location-outline" 
                        placeholder="Dirección exacta" 
                        theme={theme} 
                        multiline={true} // Permite que crezca si la dirección es larga
                        numberOfLines={2}
                    />

                    {/* Espacio extra al final para que el botón no tape nada */}
                    <View style={{ height: 100 }} />
                </ScrollView>

                {/* --- BOTÓN FLOTANTE O FIJO AL FONDO --- */}
                <View style={[styles.footer, { backgroundColor: theme.background, borderTopColor: theme.tarjetaBackground }]}>
                    <Pressable style={({pressed}) => [
                        styles.saveButton, 
                        { backgroundColor: theme.colorPrimario, opacity: pressed ? 0.8 : 1 }
                    ]}>
                        <Text style={styles.saveButtonText}>Guardar Cambios</Text>
                    </Pressable>
                </View>

            </KeyboardAvoidingView>
        </View>
    );
}

// --- COMPONENTE INPUT REUTILIZABLE ---
// Esto hace que el código de arriba sea mucho más limpio
const InputCampo = ({ icon, placeholder, theme, style, ...props }: any) => {
    return (
        <View style={[styles.inputContainer, { backgroundColor: theme.inputBackground }, style]}>
            <Ionicons name={icon} size={20} color={theme.inputIcon} style={styles.inputIcon} />
            <TextInput
                placeholder={placeholder}
                placeholderTextColor={theme.inputIcon} // O un color un poco más claro
                style={[styles.input, { color: theme.text }]}
                {...props}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    screenTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    screenSubtitle: {
        fontSize: 14,
        marginBottom: 25,
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: '600',
        marginTop: 10,
        marginBottom: 15,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    // Estilos del Input
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        marginBottom: 15,
        paddingHorizontal: 15,
        height: 50, // Altura fija para consistencia
        borderWidth: 1,
        borderColor: 'transparent', // Puedes poner un color si quieres borde
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 16,
        height: '100%',
    },
    // Footer del botón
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
        // Sombra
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