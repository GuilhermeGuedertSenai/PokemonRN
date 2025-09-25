import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const pokemons = [
  { id: 1, name: 'Bulbasaur' },
  { id: 2, name: 'Charmander' },
  { id: 3, name: 'Squirtle' },
  { id: 4, name: 'Pikachu' },
  { id: 5, name: 'Eevee' },
];

const telas = ['Tela1', 'Tela2', 'Tela3', 'Tela4', 'Tela5'];

export default function PokemonList() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemons}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item, index }) => {
          const telaDestino = telas[index % telas.length];
          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate(telaDestino, { pokemon: item })}
            >
              <Text style={styles.cardText}>{item.name}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 16,
  },
  card: {
    backgroundColor: '#ddd',
    padding: 20,
    marginVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  cardText: {
    fontSize: 20,
    fontWeight: '600',
  },
});
