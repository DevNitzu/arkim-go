import { useThemeColor } from '@/hooks/use-theme-color';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from 'expo-router';

const imagen = require("./../../assets/images/loginFondo.jpg");

export default function Bienvenida() {
    const router = useRouter();

    const colorPrimario = useThemeColor({}, 'colorPrimario');
    const colorSecundario = useThemeColor({}, 'colorSecundario');
    return (
        <View style={styles.container}>
            <ImageBackground source={imagen} style={styles.imagenFondo} resizeMode="cover">

                {/* El Gradiente va ENCIMA de la imagen, pero DEBAJO del texto */}
                <LinearGradient
                    // Colores: Transparente arriba -> Negro sólido abajo
                    colors={['transparent', 'rgba(0,0,0,0.6)', colorPrimario]}
                    style={styles.gradient}
                >
                    {/* Contenido (Textos y Botón) */}
                    <View style={styles.contentContainer}>
                        <Text style={styles.titleStart}>Entrena con</Text>
                        <Text style={[styles.titleBrand, { color: colorSecundario }]}>Arkim</Text>

                        <Pressable style={[styles.button, { backgroundColor: colorSecundario }]} onPress={() => router.push('/auth/login')}>
                            <Text style={styles.buttonText}>Empecemos</Text>
                            <Ionicons name="arrow-forward" size={20} color="black" />
                        </Pressable>
                    </View>

                </LinearGradient>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    imagenFondo: {
        flex: 1,
        width: '100%',
        height: '100%',
        justifyContent: 'flex-end', // Empuja el contenido hacia abajo
    },
    gradient: {
        // Hacemos que el gradiente ocupe toda la pantalla para un fade suave
        // o puedes usar height: '50%' si solo quieres la mitad de abajo
        height: '100%',
        justifyContent: 'flex-end',
        paddingHorizontal: 20,
        paddingBottom: 50,
    },
    contentContainer: {
        marginBottom: 20,
    },
    titleStart: {
        color: 'white',
        fontSize: 32,
        fontWeight: 'bold',
    },
    titleBrand: {
        fontSize: 40,
        fontWeight: 'bold',
        marginBottom: 30,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 15,
        borderRadius: 30,
        gap: 10, // Separación entre texto y flecha
    },
    buttonText: {
        color: 'black',
        fontSize: 16,
        fontWeight: 'bold',
    }
});