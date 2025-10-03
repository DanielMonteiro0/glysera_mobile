import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';


import { StyleSheet } from 'react-native';
export default function LoginForm({navigation}) {
  const handleLogin = () => {
    navigation.navigate('Home');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.innerContainer}>


        {/* TÍTULO */}
        <Text style={styles.title}>Bem-vindo ao sistema</Text>

        {/* FORMULÁRIO */}
        <View style={styles.loginForm}>
          <Text style={styles.textUser}>Usuário</Text>
          <TextInput style={styles.cardUser} placeholder="Digite seu usuário" />

          <Text style={styles.textAcess}>Senha</Text>
          <TextInput style={styles.cardAcess} placeholder="Digite sua senha" secureTextEntry />

          <TouchableOpacity style={styles.btnLogin} onPress={handleLogin}>
            <Text style={styles.btnLoginText}>Entrar</Text>
          </TouchableOpacity>
        </View>

        {/* LINK */}
        <TouchableOpacity>
          <Text style={styles.link}>Esqueci minha senha</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  innerContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  logo: {
    width: 200,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    color: '#344955',
    marginBottom: 25,
    textAlign: 'center',
  },
  loginForm: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  textUser: {
    fontSize: 14,
    fontWeight: '600',
    color: '#344955',
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  textAcess: {
    fontSize: 14,
    fontWeight: '600',
    color: '#344955',
    marginTop: 12,
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  cardUser: {
    width: 250,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#DCE5E3',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    fontSize: 15,
    color: '#1a1f36',
  },
  cardAcess: {
    width: 250,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#DCE5E3',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    fontSize: 15,
    color: '#1a1f36',
    marginBottom: 20,
  },
  btnLogin: {
    width: 150,
    height: 40,
    backgroundColor: '#3FBFAD',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  btnLoginText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  link: {
    marginTop: 20,
    color: '#3FBFAD',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});

