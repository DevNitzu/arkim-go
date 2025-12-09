import React from 'react';
import { Text, View, StyleSheet, ScrollView, Pressable, useColorScheme } from "react-native";
import { Image } from "expo-image";
import { Colors } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from "expo-router"; // <--- CAMBIO IMPORTANTE

export default function Perfil() {
    const router = useRouter(); // <--- Usamos el hook de router
    const colorScheme = useColorScheme() ?? 'light';
    const themeColors = Colors[colorScheme];

    const backgroundColor = useThemeColor({}, 'background');
    const textColor = useThemeColor({}, 'text');
    const cardColor = themeColors.tarjetaBackground;
    const accentColor = themeColors.colorSecundario;

    return (
        <ScrollView style={[styles.container, { backgroundColor }]} contentContainerStyle={styles.scrollContent}>
            
            {/* ... (Tu código de cabecera y estadísticas se mantiene igual) ... */}
            <View style={styles.headerContainer}>
                {/* ... (Mismo código del avatar) ... */}
                <View style={[styles.avatarContainer, { borderColor: accentColor }]}>
                     <Image
                        source={{ uri: 'https://picsum.photos/200/200' }}
                        style={styles.avatar}
                        contentFit="cover"
                        transition={1000}
                    />
                </View>
                <Text style={[styles.userName, { color: textColor }]}>Juan Perez</Text>
                <Text style={styles.userSubtitle}>Miembro Premium</Text>
                {/* ... (Resto de la cabecera) ... */}
            </View>

            {/* --- SECCIÓN MENÚ CON NAVEGACIÓN --- */}
            <View style={styles.menuContainer}>
                <MenuOption 
                    icon="person-outline" 
                    title="Información Personal" 
                    textColor={textColor} 
                    bgColor={cardColor}
                    // Usamos router.push con la ruta exacta del archivo
                    onPress={() => router.push('/pages/perfil/informacion-personal')} 
                />
                
                <MenuOption 
                    icon="resize-outline" 
                    title="Mis medidas" 
                    textColor={textColor} 
                    bgColor={cardColor}
                    onPress={() => router.push('/pages/perfil/mis-medidas')}
                />

                <MenuOption 
                    icon="lock-closed-outline" 
                    title="Contraseña" 
                    textColor={textColor} 
                    bgColor={cardColor}
                    onPress={() => router.push('/pages/perfil/contrasenia')}
                />
            </View>

            {/* --- BOTÓN CERRAR SESIÓN --- */}
            <Pressable style={({pressed}) => [
                styles.logoutButton, 
                { opacity: pressed ? 0.8 : 1 }
            ]}>
                <Text style={styles.logoutText}>Cerrar Sesión</Text>
            </Pressable>

        </ScrollView>
    );
}

// ... (El resto de componentes y estilos se mantiene igual)
// Asegúrate de incluir la definición de MenuOption y styles al final
const MenuOption = ({ icon, title, textColor, bgColor, onPress }: any) => (
    <Pressable 
        onPress={onPress} // <--- Asegúrate de recibir y usar esta prop
        style={({pressed}) => [
            styles.menuItem, 
            { backgroundColor: bgColor, opacity: pressed ? 0.7 : 1 }
        ]}
    >
        <View style={styles.menuItemLeft}>
            <Ionicons name={icon} size={22} color={textColor} style={{ opacity: 0.7 }} />
            <Text style={[styles.menuText, { color: textColor }]}>{title}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={textColor} style={{ opacity: 0.5 }} />
    </Pressable>
);

const styles = StyleSheet.create({
    // ... tus estilos anteriores
    container: { flex: 1 },
    scrollContent: { paddingBottom: 40 },
    headerContainer: { alignItems: 'center', paddingTop: 40, paddingBottom: 20 },
    avatarContainer: { width: 110, height: 110, borderRadius: 55, padding: 4, borderWidth: 3, marginBottom: 12, position: 'relative' },
    avatar: { width: '100%', height: '100%', borderRadius: 50, backgroundColor: '#ccc' },
    badge: { position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#fff' },
    userName: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
    userSubtitle: { fontSize: 14, color: '#888', marginBottom: 20 },
    statsCard: { flexDirection: 'row', borderRadius: 16, paddingVertical: 15, paddingHorizontal: 10, width: '90%', justifyContent: 'space-around', alignItems: 'center', shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3.84, elevation: 5 },
    statItem: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    statInfo: { justifyContent: 'center' },
    statNumber: { fontSize: 18, fontWeight: 'bold' },
    statLabel: { fontSize: 12, color: '#888' },
    divider: { width: 1, height: '80%', opacity: 0.2 },
    menuContainer: { paddingHorizontal: 20, marginTop: 10, gap: 12 },
    menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 12 },
    menuItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
    menuText: { fontSize: 16, fontWeight: '500' },
    logoutButton: { marginTop: 30, marginHorizontal: 20, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#FF3B30', alignItems: 'center' },
    logoutText: { color: '#FF3B30', fontSize: 16, fontWeight: '600' }
});