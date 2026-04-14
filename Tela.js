import react from "react";
import {Text, View, Image, TextImput}from react
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

import { createStackNavigator } from '@react-navigation/stack';


export default function login() {
  return(
    <View style={style.contaier}>

        <Image>
            <Image
                source={require('./https://static.vecteezy.com/system/resources/thumbnails/019/879/198/small/user-icon-on-transparent-background-free-png.png')}
                style={{width: 40, height: 40,}}
/>
        </Image>
        <View>
        <TextImput style={styles.input}>  //colocando os imputs
          onChangeText={onChangeText}
          value={Text}
          placeholder="Email"
          keyboardType="Text"
        </TextImput>
        </View>

        <View>
        <TextImput style={styles.input}>
          onChangeText={onChangeText}
          value={Text}
          placeholder="Senha"
          keyboardType="Text"
        </TextImput>
        </View>

        <View>
            <Button onPress={() =>NavigationActivation.navigatr("Data")</Button>
        </View> // botao para troca de tela
    </View>

   
  );
}

//
  
  
 
