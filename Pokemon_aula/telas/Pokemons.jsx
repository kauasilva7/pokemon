import { Image, StyleSheet, StatusBar, Text, View } from "react-native";
import Cartoes from "./Cartoes";

export default function Pokemons({navigation}){
    return (
        <View style={styles.container}>
            <Image
                source={require('../imagens/logomarca_pokemon.png')}
                style={styles.logo}
            />
           <View style={styles.cartoesContainer}>
                <Cartoes 
                    imagem={require('../imagens/bulbassauro.png')}
                    titulo={"Bulbasauro"} 
                    onPress={()=>{navigation.navigate("Bulbassauro")}}   
                />
                <Cartoes 
                    imagem={require('../imagens/charmander.png')}
                    titulo={"Charmander"} 
                    onPress={()=>{navigation.navigate("Charmander")}}   
                />
                <Cartoes 
                    imagem={require('../imagens/Squirtle.png')}
                    titulo={"Squirtle"} 
                    onPress={()=>{navigation.navigate("Squirtle")}}   
                />
                <Cartoes 
                    imagem={require('../imagens/zubat.png')}
                    titulo={"Zubat"} 
                    onPress={()=>{navigation.navigate("Zubat")}}   
                />
                <Cartoes 
                    imagem={require('../imagens/Sandslash.png')}
                    titulo={"Sandslash"} 
                    onPress={()=>{navigation.navigate("Sandslash")}}   
                />
                <Cartoes 
                    imagem={require('../imagens/Charmeleon.png')}
                    titulo={"Charmeleon"} 
                    onPress={()=>{navigation.navigate("Charmeleon")}}   
                />
           </View>
            <StatusBar hidden={true}/>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        paddingTop: 30,
    },
    logo: {
        alignSelf: 'center',
        marginBottom: 20,
    },
    cartoesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 20,
        paddingHorizontal: 20,
    },
});
