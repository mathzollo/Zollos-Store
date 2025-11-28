import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Image, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';

// -------------------------
// TELAS DO APP
// -------------------------
export default function App() {
  const [logged, setLogged] = useState(false);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [aba, setAba] = useState('masculino');
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [produtoDetalhe, setProdutoDetalhe] = useState(null);

  const categorias = {
    masculino: ['mens-shirts', 'mens-shoes', 'mens-watches'],
    feminino: ['womens-bags', 'womens-dresses', 'womens-jewellery', 'womens-shoes', 'womens-watches'],
  };

  const carregarProdutos = async () => {
    setLoading(true);
    try {
      const results = await Promise.all(
        categorias[aba].map((cat) => axios.get(`https://dummyjson.com/products/category/${cat}`))
      );

      const todosProdutos = results.flatMap((res) => res.data.products);
      setProdutos(todosProdutos);
    } catch (e) {
      console.log('Erro ao carregar produtos:', e);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (logged) carregarProdutos();
  }, [logged, aba]);

  const realizarLogin = () => {
    if (!email || !senha) return alert('Preencha todos os campos');
    setLogged(true);
  };

  const logout = () => {
    setLogged(false);
    setProdutoDetalhe(null);
    setEmail('');
    setSenha('');
  };

  if (!logged) {
    return (
      <View style={styles.container}>
        <View style={styles.header}> 
          <Text style={styles.headerTitle}>Zollos Store</Text>
        </View>

        <Text style={styles.title}>Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <TouchableOpacity style={styles.button} onPress={realizarLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (produtoDetalhe) {
    return (
      <View style={styles.container}>
        <View style={styles.header}> 
          <Text style={styles.headerTitle}>Zollos Store</Text>
        </View>

        <TouchableOpacity onPress={() => setProdutoDetalhe(null)} style={styles.voltar}>
          <Text style={styles.voltarText}>Voltar</Text>
        </TouchableOpacity>

        <Image source={{ uri: produtoDetalhe.thumbnail }} style={styles.image} />
        <Text style={styles.nome}>{produtoDetalhe.title}</Text>
        <Text style={styles.desc}>{produtoDetalhe.description}</Text>
        <Text style={styles.preco}>R$ {produtoDetalhe.price}</Text>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}> 
        <Text style={styles.headerTitle}>Zollos Store</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => setAba('masculino')} style={[styles.tab, aba === 'masculino' && styles.tabAtivo]}>
          <Text>Masculino</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setAba('feminino')} style={[styles.tab, aba === 'feminino' && styles.tabAtivo]}>
          <Text>Feminino</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={produtos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => setProdutoDetalhe(item)}>
              <Image source={{ uri: item.thumbnail }} style={styles.cardImg} />
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardPrice}>R$ {item.price}</Text>
            </TouchableOpacity>
          )}
        />
      )}

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

// -------------------------
// ESTILOS
// -------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#FDFBD4',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#333',
    padding: 12,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 10,
    justifyContent: 'center',
  },
  tab: {
    padding: 10,
    marginHorizontal: 10,
  },
  tabAtivo: {
    borderBottomWidth: 2,
    borderColor: '#000',
  },
  card: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
  },
  cardImg: {
    width: '100%',
    height: 120,
    borderRadius: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardPrice: {
    fontSize: 14,
    color: 'green',
  },
  voltar: {
    marginBottom: 10,
  },
  voltarText: {
    fontSize: 16,
    color: 'blue',
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 10,
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  desc: {
    fontSize: 14,
    marginVertical: 10,
  },
  preco: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'green',
  },
  logoutBtn: {
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 6,
    alignSelf: 'center',
    marginTop: 10,
  },
  logoutText: {
    color: '#fff',
  }
});