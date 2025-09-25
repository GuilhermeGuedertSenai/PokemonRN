import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Tela5({ route }) {
  const pokemon = route?.params?.pokemon;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{pokemon ? pokemon.name : 'Tela 5'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#b53030',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '700',
  },
});
