import { Stack } from "expo-router";

const RootLayout = () => {
  return <Stack 
    screenOptions={{
      headerStyle : {
        backgroundColor: '#e1524fff'
      },
      headerTintColor: '#fff',
      headerTitleStyle : {
        fontSize: 20,
        fontWeight: 'bold'
      },
      contentStyle: {
        paddingHorizontal: 10,
        paddingTop:10,
        backgroundColor: '#FAFAFAFA'
      }
    }}
  >
    <Stack.Screen name='index' options={{ title: 'Página principal'}} />
    <Stack.Screen name='notes' options={{headerTitle: 'Notas'}} />
  </Stack>;
}

export default RootLayout