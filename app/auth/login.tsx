import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from '@expo/vector-icons'; // Importamos los iconos
import { useRouter } from 'expo-router'; // Asumiendo que usas expo-router para navegar
import { useThemeColor } from '@/hooks/use-theme-color';

export default function Login() {
    const router = useRouter();

    const inputBackground = useThemeColor({}, 'inputBackground');
    const inputIcon = useThemeColor({}, 'inputIcon');
    const colorSecundario = useThemeColor({}, 'colorSecundario');
    const textoBoton = useThemeColor({}, 'background');

    const [isPasswordVisible, setPasswordVisible] = useState(false);

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[styles.container]}
        >
            <View style={styles.content}>

                <Image
                    source={require("../../assets/images/LogoColorShort.png")}
                    style={styles.logoArkim}
                />
                <Text style={styles.title}>Bienvenido</Text>

                <View style={[styles.inputContainer, { backgroundColor: inputBackground }]}>
                    <Ionicons name="mail" size={20} color={inputIcon} style={styles.inputIcon} />
                    <TextInput
                        placeholder="Usuario"
                        placeholderTextColor={inputIcon}
                        style={styles.textInput}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                <View style={[styles.inputContainer, { backgroundColor: inputBackground }]}>
                    <Ionicons name="key" size={20} color={inputIcon} style={styles.inputIcon} />
                    <TextInput
                        placeholder="Contraseña"
                        placeholderTextColor={inputIcon}
                        style={styles.textInput}
                        secureTextEntry={!isPasswordVisible}
                    />

                    <TouchableOpacity onPress={() => setPasswordVisible(!isPasswordVisible)}>
                        <Ionicons
                            name={isPasswordVisible ? "eye-off" : "eye"}
                            size={20}
                            color={inputIcon}
                        />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={[styles.mainButton, { backgroundColor: colorSecundario }]}
                    onPress={() => router.replace('/(tabs)')} 
                >
                    <Text style={[styles.mainButtonText, {color: textoBoton}]}>Iniciar Sesión</Text>
                    <Ionicons name="arrow-forward" size={24} color={textoBoton} />
                </TouchableOpacity>

            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>¿No tienes una cuenta? </Text>
                <TouchableOpacity onPress={() => router.push('/auth/registro')}>
                    <Text style={[styles.linkText, { color: colorSecundario }]}>Registrate</Text>
                </TouchableOpacity>
            </View>

        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20, 
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoArkim: {
        width: 150,
        height: 150,
        marginBottom: 20,
        resizeMode: 'contain',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 40,
    },
    // Estilos de los Inputs
    inputContainer: {
        flexDirection: 'row', // Pone el icono al lado del input
        alignItems: 'center',
        width: '100%',
        height: 55,
        borderRadius: 16, // Bordes redondeados suaves
        paddingHorizontal: 15,
        marginBottom: 15,
    },
    inputIcon: {
        marginRight: 10,
    },
    textInput: {
        flex: 1, // Ocupa todo el espacio disponible
        color: 'white',
        fontSize: 16,
        height: '100%', // Importante para que el clic funcione bien en todo el input
    },
    // Estilo del Botón Verde
    mainButton: {
        flexDirection: 'row',
        width: '100%',
        height: 55,
        borderRadius: 30, // Píldora completa
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        gap: 10, // Espacio entre texto y flecha
    },
    mainButtonText: {
        color: 'black',
        fontSize: 18,
        fontWeight: 'bold',
    },
    // Estilo del Footer
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 40, // Espacio desde abajo
    },
    footerText: {
        color: '#666',
        fontSize: 14,
    },
    linkText: {
        fontWeight: 'bold',
        fontSize: 14,
    }
});