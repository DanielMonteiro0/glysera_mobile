import { StyleSheet, Text, TouchableOpacity } from 'react-native';
 
export function BotaoCustomizado({ titulo, onApertar }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onApertar}>
      <Text style={styles.textoBotao}>{titulo}</Text>
    </TouchableOpacity>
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
  }
});
