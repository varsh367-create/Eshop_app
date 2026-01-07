import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';




export default function LoginScreen({ navigation }) {
    return (
        <View style={styles.container}>
            {/* Background Image */}
            <ImageBackground 
                source={require('../assets/images/ecommerce-splash.jpg')} 
                style={styles.image}
            >
                {/* Linear Gradient Overlay */}
                <LinearGradient 
                    colors={["transparent","rgba(255,255,255,0.9)", "rgba(255,255,255,1)"]}
                    style={styles.gradient}
                >
                    {/* Content */}
                    <View style={styles.content}>
                        <Text style={styles.title}>Shop X</Text>
                        <Text style={styles.title}>One Stop Solution for All Your needs.</Text>

                        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SignIn')}>
                            <Text style={styles.buttonText}>Go to Sign In</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SignUp')}>
                            <Text style={styles.buttonText}>Go to Sign Up</Text>
                        </TouchableOpacity>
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
    image: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    gradient: {
        flex: 1,
        justifyContent: 'flex-end',  
        alignItems: 'center',
    },
    
    content: {
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 50, // Ensure it doesn't push off-screen
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 20,
        color: 'black',
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#ff6f61',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 10,
        marginTop: 15,
        shadowColor: 'black',
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.6,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
