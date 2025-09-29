import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreens from "./SplashScreens";
import Bulbassauro from "./Bulbassauro";
import Pokemons from "./Pokemons";
import Squirtle from "./Squirtle";
import Zubat from "./Zubat";
import Charmander from "./Charmander";
import Sandslash from "./Sandslash";
import Charmeleon from "./Charmeleon";

const Stack = createNativeStackNavigator();

export default function Rotas(){
    return (
        <Stack.Navigator initialRouteName="SplashScreens">
            <Stack.Screen name="SplashScreens" component={SplashScreens} options={{headerShown: false}}/>
            <Stack.Screen name="Pokemons" component={Pokemons} options={{headerShown: false}}/>
            <Stack.Screen name="Bulbassauro" component={Bulbassauro} options={{headerShown: false}}/>
            <Stack.Screen name="Squirtle" component={Squirtle} options={{headerShown: false}}/>
            <Stack.Screen name="Zubat" component={Zubat} options={{headerShown: false}}/>
            <Stack.Screen name="Charmander" component={Charmander} options={{headerShown: false}}/>
            <Stack.Screen name="Sandslash" component={Sandslash} options={{headerShown: false}}/>
            <Stack.Screen name="Charmeleon" component={Charmeleon} options={{headerShown: false}}/>
        </Stack.Navigator>
    );
}