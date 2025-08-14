import { router } from 'expo-router';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App(){
  const [tabuleiro, setTabuleiro] = useState(Array(9).fill(null));
  const[jogadorAtual, setJogadorAtual] = useState('X');
  const [mensagem, setMensagem] = useState('')
  const [corMensagem, setCorMensagem] = useState('black');
  const vermelho = '#EF7878';
  const verde = '#78EF7C';
  const [pontuacaoX, setPontuacaoX] = useState(0);
  const [pontuacaoO, setPontuacaoO] = useState(0);
  
  useEffect(() => {
    setPontuacaoX(0);
    setPontuacaoO(0);
  }, []);

  const resetarJogo = () => {
    setTabuleiro(Array(9).fill(null));
    setJogadorAtual('X');
    setMensagem('');
    setCorMensagem('black');
  }

  const verificaVencedor = () => {
    const combinacoesVitoria = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];

    for (let i=0; i < combinacoesVitoria.length; i++){
      const [a,b,c] = combinacoesVitoria[i];
      if(tabuleiro[a] && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c]){
        return tabuleiro[a];
      }
    } 
    return null;
  }
  const trocarBotao = (indice) => {
    if(tabuleiro[indice] !== null || mensagem !== ''){
      return;
    }

    const novoTabuleiro = [...tabuleiro];
    novoTabuleiro[indice] = jogadorAtual;
    setTabuleiro(novoTabuleiro);

    setJogadorAtual(jogadorAtual === 'X' ? 'O' : 'X');

    if(novoTabuleiro.every(celula => celula !== null)){
      setMensagem('Empate');
      setCorMensagem('black');
      return;
    }

    const vencedor = verificaVencedor(novoTabuleiro);
    if(vencedor) {
      setMensagem(`Jogador ${vencedor} venceu!`);
      if(vencedor === 'X'){
        setPontuacaoX(pontuacaoX + 1);
        setCorMensagem(vermelho);
      } else{
        setPontuacaoO(pontuacaoO + 1);
        setCorMensagem(verde);
      }
      return;
    }
  }

  return (
    <View style={Styles.container}>
      <View style={Styles.header}>
        <Text style={Styles.headerText}>Tic Tac Toe</Text>
      </View>
      <Text style={Styles.titulo}>Vamos Jogar!</Text>
      <View style={Styles.placar}>
        <View style={Styles.placarO}>
            <Text style={Styles.textPlacar}>O : {pontuacaoO}</Text>
        </View>
        <View style={Styles.placarX}>
            <Text style={Styles.textPlacar}>X : {pontuacaoX}</Text>
        </View>
      </View>
      
        <Text style={[Styles.mensagem, { color:corMensagem }]}>
            {mensagem}  
        </Text> 
      <View style={Styles.linha}> 
        <TouchableOpacity style={Styles.botao} onPress={() => trocarBotao(0)}>
          <Text style={[Styles.texto, {color:tabuleiro[0] === 'X' ? vermelho : verde }]}>{tabuleiro[0]}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={Styles.botao} onPress={() => trocarBotao(1)}>
          <Text style={[Styles.texto, {color:tabuleiro[1] === 'X' ? vermelho : verde }]}>{tabuleiro[1]}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={Styles.botao} onPress={() => trocarBotao(2)}>
          <Text style={[Styles.texto, {color:tabuleiro[2] === 'X' ? vermelho : verde }]}>{tabuleiro[2]}</Text>
        </TouchableOpacity>
      </View>

      <View style={Styles.linha}> 
        <TouchableOpacity style={Styles.botao} onPress={() => trocarBotao(3)}>
          <Text style={[Styles.texto, {color:tabuleiro[3] === 'X' ? vermelho : verde }]}>{tabuleiro[3]}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={Styles.botao} onPress={() => trocarBotao(4)}>
          <Text style={[Styles.texto, {color:tabuleiro[4] === 'X' ? vermelho : verde }]}>{tabuleiro[4]}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={Styles.botao} onPress={() => trocarBotao(5)}>
          <Text style={[Styles.texto, {color:tabuleiro[5] === 'X' ? vermelho : verde }]}>{tabuleiro[5]}</Text>
        </TouchableOpacity>
      </View>

      <View style={Styles.linha}> 
        <TouchableOpacity style={Styles.botao} onPress={() => trocarBotao(6)}>
          <Text style={[Styles.texto, {color:tabuleiro[6] === 'X' ? vermelho : verde }]}>{tabuleiro[6]}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={Styles.botao} onPress={() => trocarBotao(7)}>
          <Text style={[Styles.texto, {color:tabuleiro[7] === 'X' ? vermelho : verde }]}>{tabuleiro[7]}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={Styles.botao} onPress={() => trocarBotao(8)}>
          <Text style={[Styles.texto, {color:tabuleiro[8] === 'X' ? vermelho : verde }]}>{tabuleiro[8]}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={Styles.resetBtn} onPress={() => {router.navigate("/");}}>
        <Text style={Styles.textoReset}>Encerrar</Text>
      </TouchableOpacity>
    <TouchableOpacity style={Styles.resetBtn} onPress={resetarJogo}>
        <Text style={Styles.textoReset}>Recomeçar</Text>
      </TouchableOpacity>

    </View>
  )
}

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center'
  },
  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  linha: {
    flexDirection: 'row',
  },
  botao: {
    width: 80,
    height: 80,
    borderWidth: 1,
    borderColor: '#CCC',
    justifyContent: 'center',
    alignItems: 'center'
  },
  texto: {
    fontSize: 50,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: {width:-1, height: 1},
    textShadowRadius: 10
  },
  mensagem: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20
  },
  resetBtn: {
    backgroundColor: '#13467F',
    padding: 8,
    marginTop: 10,
    borderRadius: 50,
    width: 150,
  },
  textoReset: {
    color: '#FFF',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold'
  },
  header:{
    backgroundColor:"#13467F",
    width: "100%",
    height: "14%",
    marginBottom: 10,
    justifyContent: "center",
    alignItems: "center",
  },
    headerText:{
        color: "#FFF",
        fontSize: 30,
        fontWeight: "bold"
},
    placar:{
        flexDirection: "row",
        justifyContent: "space-between",
        width: "80%",
        marginBottom: 20,
        margin:10
    },
    placarO:{
        backgroundColor: "#78EF7C",
        padding: 10,
        borderRadius: 50,
        width: 90,
        alignItems: "center"
    },
    placarX:{
        backgroundColor: "#EF7878",
        padding: 10,
        borderRadius: 50,
        width: 90,
        alignItems: "center"
    },
    textPlacar:{
        fontSize: 23,
        fontWeight: "bold",
    }
})