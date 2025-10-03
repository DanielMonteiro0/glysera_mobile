import { createNativeStackNavigator } from '@react-navigation/native-stack';
 
// Importe suas telas aqui
import HomeScreen from '../src/components/HomeScreen'; // Crie esta tela simples
import LoginForm from '../src/components/forms/LoginForm';
 
const Stack = createNativeStackNavigator();
 
function App() {
  return (
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginForm} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
  );
}
 
export default App;

