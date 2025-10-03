import { Image, StyleSheet, View } from 'react-native';
 
export default function Cabecalho() {
  return (
     <View style={styles.container}>
      <Image
        source={require('../../assets/images/logoG.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
};
 
const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f0f0f0',
  },
  logo: { fontSize: 20, fontWeight: 'bold', width: 100, height: 100 },
  avatar: { width: 40, height: 40, borderRadius: 20 },
});

