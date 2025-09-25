import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Tela2({ route }) {
  const pokemon = route?.params?.pokemon;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{pokemon ? pokemon.name : 'Tela 2'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6c436e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '700',
  },
});
