import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export function BotaoCustomizado2() {
  return (
    <View>
      <TouchableOpacity style={styles.botao} onPress={() => alert('Tocou!')}>
        <Text style={styles.textoBotao}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}
 
const styles = StyleSheet.create({
  botao: {
    backgroundColor: 'blue',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  textoBotao: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  }
});