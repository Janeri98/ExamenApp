import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { useBanco } from '../Providers/ProviderBanco';

export default function Historico() {
  const { transacciones } = useBanco();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Historico</Text>
      <Text>Total de transacciones: {transacciones.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
});
