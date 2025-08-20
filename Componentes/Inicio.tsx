import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import React from 'react';
import { useBanco } from '../Providers/ProviderBanco';

export default function Inicio() {
  const { saldo, depositar, transacciones } = useBanco();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenido Ala Apliacion De Mi Banco</Text>
      <Text style={styles.saldo}>Saldo Actual: L.{saldo}</Text>

      <Button title="Depositar L.500" onPress={depositar} />

      <Text style={styles.subtitulo}>Transacciones:</Text>
      <FlatList
        data={transacciones}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text>{item.tipo} de L.{item.monto}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  saldo: { fontSize: 18, marginBottom: 10 },
  subtitulo: { marginTop: 15, fontSize: 16, fontWeight: 'bold' },
});
