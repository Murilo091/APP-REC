import { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function Divisao() {
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);

  function calcular() {
    const n1 = Number(numero1);
    const n2 = Number(numero2);

    if (n2 === 0) {
      setResultado(null);
      return;
    }

    setResultado(n1 / n2);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>➗ DIVISÃO</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o primeiro número"
        placeholderTextColor="#999"
        keyboardType="numeric"
        value={numero1}
        onChangeText={setNumero1}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite o segundo número"
        placeholderTextColor="#999"
        keyboardType="numeric"
        value={numero2}
        onChangeText={setNumero2}
      />

      <TouchableOpacity style={styles.button} onPress={calcular}>
        <Text style={styles.buttonText}>CALCULAR</Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>
        Resultado: {resultado !== null ? resultado : '—'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
  },

  input: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
  },

  button: {
    width: '90%',
    backgroundColor: '#5a8a11',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },

  resultado: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 30,
  },
});