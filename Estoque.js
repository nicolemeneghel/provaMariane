import react from "react";
import {Text, View, Image, TextImput}from react
import './login./data'


<View>
function HomeScreen() {
  const navigation = useNavigation();
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button onPress={() => setCount((c) => c + 1)}>Update count</Button>
      ),
    });
  }, [navigation]);

  return <Text>Count: {count}</Text>;
}

</View>
</View>

<View>
<View>
    {Data.map(Data)=> 
    <card key={Data.Id}></card>
    <card>{Data.Nome</card>
    <card>{Data.Imagem}</card>
    <card>{Data.Preço}</card>
    }
</View>

<View></View>