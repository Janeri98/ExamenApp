import { View, Text, Button, TextInput, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { useBanco } from '../Providers/ProviderBanco';

export default function Transferencias() {
  const { transferir } = useBanco();
  const [cuenta, setCuenta] = useState("");
  const [destinatario, setDestinatario] = useState("");
  const [monto, setMonto] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Transferencia</Text>

      <TextInput
        style={styles.input}
        placeholder="Numero de cuenta"
        value={cuenta}
        onChangeText={setCuenta}
      />
      <TextInput
        style={styles.input}
        placeholder="Nombre del destinatario"
        value={destinatario}
        onChangeText={setDestinatario}
      />
      <TextInput
        style={styles.input}
        placeholder="Monto a transferir"
        keyboardType="numeric"
        value={monto}
        onChangeText={setMonto}
      />

      <Button title="Transferir Saldo" onPress={() => transferir(Number(monto))} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
});
