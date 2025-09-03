import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image } from 'react-native';

const series = [
  {
    id: '1',
    nome: 'Breaking Bad',
    ano: 2008,
    modalidade: 'Suspense',
    img: require('./assets/BreakingBad.png'),
  },
  {
    id: '2',
    nome: 'Stranger Things',
    ano: 2016,
    modalidade: 'Mistério / Terror',
    img: require('./assets/StrangerThings.png'),
  },
  {
    id: '3',
    nome: 'Game of Thrones',
    ano: 2011,
    modalidade: 'Fantasia / Drama',
    img: require('./assets/GameofThrones.png'),
  },
  {
    id: '4',
    nome: 'The Witcher',
    ano: 2019,
    modalidade: 'Fantasia / Ação',
    img: require('./assets/TheWitcher.png'),
  },
];

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Séries</Text>

      <FlatList
        data={series}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Image source={item.img} style={styles.imagem} />
            <Text style={styles.nome}>* {item.nome}</Text>
            <Text style={styles.info}>Ano: {item.ano}</Text>
            <Text style={styles.info}>Modalidade: {item.modalidade}</Text>
          </View>
        )}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#636364ff',
    paddingTop: 40,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  itemContainer: {
    marginBottom: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
imagem: {
  width: '100%',
  height: 800,
  resizeMode: 'cover',
  marginBottom: 10,
},
  nome: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  info: {
    fontSize: 14,
    color: '#0e0479ff',
  },
});
