import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';

export default function App(){
  
  return (
    <View style={Styles.container}>
      <View style={Styles.header}>
        <Text style={Styles.headerText}>Tic Tac Toe</Text>
      </View>
      <View style={Styles.box}>
        <View style={Styles.imageText}>
            <Image source={require('../../assets/images/ticTacToe.png')} style={{ width: 100, height: 100, alignSelf: 'center' }} />
            <Text style={Styles.textDescription}>
            O jogo da velha  é um jogo e de passatempo popular qeu possui regras extremamente simples, que não traz grandes dificuldades para seus jogadores.
            </Text>
        </View>
          <Text style={[Styles.textDescription, {fontSize: 20, padding: 0}]}>Pronto para um desafio?</Text>
      </View>

    <View style={Styles.imagesContainer}>
        <View style={Styles.image1}>
            <Image source={require('../../assets/images/jogo-da-velha1.webp')} style={{ width: 180, height: 120, borderRadius: 20 }}></Image>
        </View>
          <View style={Styles.image2}>
                <Image source={require('../../assets/images/jogo-da-velha.jpg')} style={{ width: 180, height: 120, borderRadius: 20 }}></Image>
          </View>
    </View>

    <TouchableOpacity style={Styles.resetBtn} onPress={() => {router.navigate("/jogo")}}>
        <Text style={Styles.textoReset}>Iniciar uma rodada</Text>
        </TouchableOpacity>
    </View>
  )
}

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center'
  },
  textDescription: {
    fontSize: 13,
    fontWeight: 'bold',
    paddingBottom: 10,
    textAlign: 'center',
    color: 'white'
  },
  header:{
    backgroundColor:"#13467F",
    width: "100%",
    height: "14%",
    marginBottom: 20,
    justifyContent: "center",
    alignItems: "center",
  },
    headerText:{
    color: "#FFF",
    fontSize: 30,
    fontWeight: "bold"
  },
  box:{
    backgroundColor: "#78A5EF",
    borderRadius: 20,
    margin: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: "center",
  },
  imageText: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagesContainer:{
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%', 
    paddingHorizontal: 10
  },
image1: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-start',
  },
  image2: {
    position: 'absolute',
    paddingTop: 35,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-end',
    marginBottom: 50
  },

resetBtn: {
    backgroundColor: '#13467F',
    padding: 10,
    marginTop: 60,
    borderRadius: 50,
    },
  textoReset: {
    color: '#FFF',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold'
  },
})