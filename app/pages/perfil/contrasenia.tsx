import React, { useState } from "react";
import { Text, View, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, useColorScheme } from "react-native";
import { Colors } from '@/constants/theme'; // Ajusta la ruta a tu estructura
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Contrasenia() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    // Estados para los valores
    const [currentPass, setCurrentPass] = useState('');
    const [newPass, setNewPass] = useState('');
    const [confirmPass, setConfirmPass] = useState('');

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <KeyboardAvoidingView 
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    
                    {/* --- HEADER CON ICONO --- */}
                    <View style={styles.headerContainer}>
                        <View style={[styles.iconCircle, { backgroundColor: theme.inputBackground }]}>
                            <Ionicons name="shield-checkmark-outline" size={40} color={theme.colorSecundario} />
                        </View>
                        <Text style={[styles.title, { color: theme.text }]}>Seguridad</Text>
                        <Text style={[styles.subtitle, { color: theme.icon }]}>
                            Crea una contraseña fuerte que contenga números y letras.
                        </Text>
                    </View>

                    {/* --- FORMULARIO --- */}
                    <View style={styles.formContainer}>
                        
                        {/* 1. Contraseña Actual (Por seguridad suele ser requerida) */}
                        <PasswordInput 
                            label="Contraseña Actual"
                            placeholder="Ingresa tu clave actual"
                            theme={theme}
                            value={currentPass}
                            onChangeText={setCurrentPass}
                        />

                        <View style={styles.separator} />

                        {/* 2. Nueva Contraseña */}
                        <PasswordInput 
                            label="Nueva Contraseña"
                            placeholder="Mínimo 8 caracteres"
                            theme={theme}
                            value={newPass}
                            onChangeText={setNewPass}
                        />

                        {/* 3. Confirmar Contraseña */}
                        <PasswordInput 
                            label="Confirmar Nueva Contraseña"
                            placeholder="Repite la nueva clave"
                            theme={theme}
                            value={confirmPass}
                            onChangeText={setConfirmPass}
                            error={newPass !== confirmPass && confirmPass.length > 0} // Marca error si no coinciden
                        />
                        
                        {/* Mensaje de error si no coinciden */}
                        {newPass !== confirmPass && confirmPass.length > 0 && (
                            <Text style={styles.errorText}>Las contraseñas no coinciden</Text>
                        )}

                    </View>

                    {/* --- REQUISITOS (Opcional, visualmente útil) --- */}
                    <View style={[styles.infoBox, { backgroundColor: theme.tarjetaBackground }]}>
                        <Ionicons name="information-circle-outline" size={20} color={theme.text} />
                        <Text style={[styles.infoText, { color: theme.text }]}>
                            Recuerda usar al menos una mayúscula y un número para mayor seguridad.
                        </Text>
                    </View>

                </ScrollView>

                {/* --- BOTÓN GUARDAR --- */}
                <View style={[styles.footer, { backgroundColor: theme.background, borderTopColor: theme.tarjetaBackground }]}>
                    <Pressable 
                        style={({pressed}) => [
                            styles.saveButton, 
                            { 
                                backgroundColor: theme.colorSecundario, 
                                opacity: pressed ? 0.8 : (newPass !== confirmPass ? 0.5 : 1) // Opacidad visual si no es válido
                            }
                        ]}
                        disabled={newPass !== confirmPass} // Deshabilitar si no coinciden
                    >
                        <Text style={styles.saveButtonText}>Actualizar Contraseña</Text>
                    </Pressable>
                </View>

            </KeyboardAvoidingView>
        </View>
    );
}

// --- COMPONENTE REUTILIZABLE PARA INPUT DE PASSWORD ---
const PasswordInput = ({ label, placeholder, theme, value, onChangeText, error }: any) => {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
            <View style={[
                styles.inputContainer, 
                { 
                    backgroundColor: theme.inputBackground,
                    borderColor: error ? '#FF3B30' : 'transparent',
                    borderWidth: 1
                }
            ]}>
                <Ionicons name="lock-closed-outline" size={20} color={theme.inputIcon} style={styles.inputIcon} />
                
                <TextInput
                    style={[styles.input, { color: theme.text }]}
                    placeholder={placeholder}
                    placeholderTextColor={theme.inputIcon}
                    secureTextEntry={!isVisible} // Magia para ocultar/mostrar
                    value={value}
                    onChangeText={onChangeText}
                    autoCapitalize="none"
                />

                <Pressable onPress={() => setIsVisible(!isVisible)} hitSlop={10}>
                    <Ionicons 
                        name={isVisible ? "eye-off-outline" : "eye-outline"} 
                        size={22} 
                        color={theme.inputIcon} 
                    />
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    headerContainer: {
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    formContainer: {
        marginBottom: 20,
    },
    separator: {
        height: 20,
    },
    // Estilos del Input Component
    inputGroup: {
        marginBottom: 15,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        marginLeft: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        paddingHorizontal: 15,
        height: 52,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 16,
        height: '100%',
    },
    errorText: {
        color: '#FF3B30',
        fontSize: 12,
        marginTop: -10,
        marginBottom: 10,
        marginLeft: 5,
    },
    // Info Box
    infoBox: {
        flexDirection: 'row',
        padding: 15,
        borderRadius: 12,
        gap: 10,
        alignItems: 'center',
    },
    infoText: {
        fontSize: 13,
        flex: 1,
        lineHeight: 18,
        opacity: 0.8,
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