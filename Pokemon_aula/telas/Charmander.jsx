import { View, Text, StatusBar, Image, StyleSheet } from "react-native";

export default function Charmander(){
    return (
        <View style={styles.container}>
            <Image 
                source={require('../imagens/charmander.png')} 
                style={styles.pokemonImage} 
                resizeMode='contain'/>
            
            <View style={styles.infoContainer}>
                <Text style={styles.pokemonName}>Charmander</Text>
                <Text style={styles.pokemonInfo}>
                    Altura: 0,6 m{"\n"}
                    Peso: 8,5 kg{"\n"}
                    Tipo: Fogo{"\n"}
                    Fraquezas: Água, Terra, Pedra{"\n"}
                </Text>
            </View>
            <StatusBar hidden={true} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e67e22', // Cor laranja
        alignItems: 'center',
        paddingTop: 50,
    },
    pokemonImage: {
        width: 200,
        height: 200,
        marginBottom: 30,
    },
    infoContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        padding: 20,
        borderRadius: 15,
        margin: 20,
        width: '90%',
    },
    pokemonName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 15,
    },
    pokemonInfo: {
        fontSize: 16,
        color: '#333',
        lineHeight: 24,
    },
});
