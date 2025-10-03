// Em App.js
import { Image, StyleSheet, Text, View } from 'react-native';
 
 const styles = StyleSheet.create({
  cardContainer: { flexDirection: 'row', padding: 10 },
  imagem: { width: 80, height: 80, marginRight: 10 },
  textoContainer: { flex: 1, justifyContent: 'flex-start' },
  titulo: { fontWeight: 'bold' },
  subtitulo: { color: 'gray' },
 });

export default function App() {
  return (
    <View style={styles.cardContainer}>
      <Image source={{ uri: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg' }} style={styles.imagem} />
      <View style={styles.textoContainer}>
        <Text style={styles.titulo}>Título da Notícia</Text>
        <Text style={styles.subtitulo}>Um breve subtítulo sobre a notícia.</Text>
      </View>
    </View>
  );
}
 
