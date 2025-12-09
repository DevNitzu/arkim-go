import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function Registro() {
    const router = useRouter();
    const [isPasswordVisible, setPasswordVisible] = useState(false);

    const inputBackground = useThemeColor({}, 'inputBackground');
    const inputIcon = useThemeColor({}, 'inputIcon');
    const colorSecundario = useThemeColor({}, 'colorSecundario');
    const textoBoton = useThemeColor({}, 'background');

    // Paleta de colores consistente
    const colors = {
        background: '#0D0D0D',
        inputBackground: '#1C1C1E',
        primary: '#D4F000', // Verde Limón
        text: '#FFFFFF',
        placeholder: '#666666'
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[styles.container]}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.content}>

                    <Image
                        source={require("../../assets/images/LogoColorShort.png")}
                        style={styles.logoArkim}
                    />
                    <Text style={styles.title}>Sign up</Text>

                    <View style={[styles.inputContainer, { backgroundColor: inputBackground }]}>
                        <Ionicons name="person" size={20} color={inputIcon} style={styles.inputIcon} />
                        <TextInput
                            placeholder="Nombre"
                            placeholderTextColor={inputIcon}
                            style={styles.textInput}
                        />
                    </View>

                    <View style={[styles.inputContainer, { backgroundColor: inputBackground }]}>
                        <Ionicons name="person" size={20} color={inputIcon} style={styles.inputIcon} />
                        <TextInput
                            placeholder="Apellido"
                            placeholderTextColor={inputIcon}
                            style={styles.textInput}
                        />
                    </View>

                    <View style={[styles.inputContainer, { backgroundColor: inputBackground }]}>
                        <Ionicons name="call" size={20} color={inputIcon} style={styles.inputIcon} />
                        <TextInput
                            placeholder="Teléfono"
                            placeholderTextColor={inputIcon}
                            style={styles.textInput}
                            keyboardType="phone-pad" 
                        />
                    </View>

                    <View style={[styles.inputContainer, { backgroundColor: inputBackground }]}>
                        <Ionicons name="mail" size={20} color={inputIcon} style={styles.inputIcon} />
                        <TextInput
                            placeholder="Correo electrónico"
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
                        onPress={() => {
                            router.replace('/(tabs)');
                        }}
                    >
                        <Text style={[styles.mainButtonText, {color: textoBoton}]}>Registrarse</Text>
                        <Ionicons name="arrow-forward" size={24} color={textoBoton} />
                    </TouchableOpacity>

                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Ya tienes una cuenta? </Text>
                    <TouchableOpacity onPress={() => router.replace('/auth/login')}>
                        <Text style={[styles.linkText, { color: colorSecundario }]}>Iniciar Sesión</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1, // Permite que el contenido se expanda
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingTop: 40,
        paddingBottom: 20,
    },
    content: {
        alignItems: 'center',
        width: '100%',
    },
    logoArkim: {
        width: 120, // Un poco más pequeño que en Login para dar espacio
        height: 60,
        marginBottom: 15,
        resizeMode: 'contain',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 30,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        height: 55,
        borderRadius: 16,
        paddingHorizontal: 15,
        marginBottom: 15,
    },
    inputIcon: {
        marginRight: 10,
    },
    textInput: {
        flex: 1,
        color: 'white',
        fontSize: 16,
        height: '100%',
    },
    mainButton: {
        flexDirection: 'row',
        width: '100%',
        height: 55,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 30, // Espacio extra antes del footer
        gap: 10,
    },
    mainButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingBottom: 10,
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